import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { featureConfig } from "./feature-config";
import { workspaceFromFixture } from "../data/fixtures";
import {
  IndexedDbPilotRepository,
  type PilotRepository,
} from "../data/pilot-repository";
import type {
  Challenge,
  PilotAttempt,
  PilotEnvelope,
  PilotSnapshot,
  PilotWorkspace,
} from "../domain/types";
import { clone, localId } from "../domain/utils";

type StorageStatus =
  | "Loading"
  | "Saved in this browser"
  | "Saving"
  | "Could not save"
  | "Not saved";

type PilotContextValue = {
  envelope?: PilotEnvelope;
  storageStatus: StorageStatus;
  storageMessage?: string;
  startFixture: (id: string) => Promise<void>;
  updateWorkspace: (
    change: (workspace: PilotWorkspace) => void,
  ) => Promise<void>;
  updatePreferences: (
    change: (preferences: PilotEnvelope["preferences"]) => void,
  ) => Promise<void>;
  freeze: () => Promise<PilotSnapshot>;
  setAttempt: (attempt?: PilotAttempt) => Promise<void>;
  clear: () => Promise<void>;
};

const PilotContext = createContext<PilotContextValue | undefined>(undefined);

const newEnvelope = (fixtureId: string): PilotEnvelope => {
  const now = new Date().toISOString();
  return {
    schemaVersion: 1,
    appBuildVersion: featureConfig.appBuildVersion,
    fixtureId,
    revision: 0,
    createdAt: now,
    updatedAt: now,
    workspace: workspaceFromFixture(fixtureId),
    preferences: { reducedMotion: false, themeId: "academic" },
  };
};

export function PilotProvider({
  children,
  repository,
}: {
  children: ReactNode;
  repository?: PilotRepository;
}) {
  const repositoryRef = useRef<PilotRepository>(
    repository ?? new IndexedDbPilotRepository(),
  );
  const envelopeRef = useRef<PilotEnvelope | undefined>(undefined);
  const saveQueueRef = useRef<Promise<void>>(Promise.resolve());
  const [envelope, setEnvelope] = useState<PilotEnvelope>();
  const [storageStatus, setStorageStatus] = useState<StorageStatus>("Loading");
  const [storageMessage, setStorageMessage] = useState<string>();

  useEffect(() => {
    let active = true;
    const activeRepository = repositoryRef.current;
    const applySaved = (saved: PilotEnvelope | undefined) => {
      if (!active) return;
      envelopeRef.current = saved;
      setEnvelope(saved);
      setStorageStatus(saved ? "Saved in this browser" : "Not saved");
    };
    activeRepository
      .load()
      .then((saved) => {
        applySaved(saved);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setStorageStatus("Could not save");
        setStorageMessage(
          error instanceof Error
            ? error.message
            : "Saved data could not be read.",
        );
      });
    const unsubscribe = activeRepository.subscribe((event) => {
      if (event.type === "cleared") {
        applySaved(undefined);
        setStorageMessage(
          "Pilot data was cleared in another open tab or window.",
        );
        return;
      }
      if (event.revision > (envelopeRef.current?.revision ?? -1)) {
        setStorageStatus("Could not save");
        setStorageMessage(
          "Another tab saved a newer revision. Your current view was not merged or overwritten. Reload this page before saving more changes.",
        );
      }
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const commit = useCallback(
    (
      change: (current: PilotEnvelope | undefined) => PilotEnvelope,
    ): Promise<PilotEnvelope> => {
      let resolveOperation!: (value: PilotEnvelope) => void;
      let rejectOperation!: (reason: Error) => void;
      const operation = new Promise<PilotEnvelope>((resolve, reject) => {
        resolveOperation = resolve;
        rejectOperation = reject;
      });
      saveQueueRef.current = saveQueueRef.current
        .catch(() => undefined)
        .then(async () => {
          const confirmed = envelopeRef.current;
          const next = change(confirmed ? clone(confirmed) : undefined);
          const expectedRevision = confirmed?.revision ?? 0;
          next.revision = expectedRevision;
          setStorageStatus("Saving");
          const result = await repositoryRef.current.save(
            next,
            expectedRevision,
          );
          if (!result.ok) {
            setStorageStatus("Could not save");
            setStorageMessage(result.message);
            rejectOperation(new Error(result.message));
            return;
          }
          envelopeRef.current = result.envelope;
          setEnvelope(result.envelope);
          setStorageStatus("Saved in this browser");
          setStorageMessage(undefined);
          resolveOperation(result.envelope);
        })
        .catch((error: unknown) => {
          const problem =
            error instanceof Error
              ? error
              : new Error("Browser storage failed.");
          setStorageStatus("Could not save");
          setStorageMessage(problem.message);
          rejectOperation(problem);
        });
      return operation;
    },
    [],
  );

  const requireEnvelope = (
    current: PilotEnvelope | undefined,
  ): PilotEnvelope => {
    if (!current) throw new Error("Choose a fictional example first.");
    return current;
  };

  const startFixture = useCallback(
    async (id: string) => {
      await commit((current) => {
        const next = newEnvelope(id);
        next.revision = current?.revision ?? 0;
        return next;
      });
    },
    [commit],
  );

  const updateWorkspace = useCallback(
    async (change: (workspace: PilotWorkspace) => void) => {
      await commit((current) => {
        const next = requireEnvelope(current);
        change(next.workspace);
        return next;
      });
    },
    [commit],
  );

  const freeze = useCallback(async () => {
    const saved = await commit((current) => {
      const next = requireEnvelope(current);
      const snapshot: PilotSnapshot = {
        id: localId("preview"),
        version: (next.frozenPreview?.version ?? 0) + 1,
        createdAt: new Date().toISOString(),
        fixtureId: next.fixtureId,
        fixtureSchemaVersion: 1,
        course: clone(next.workspace.course),
        sources: clone(next.workspace.sources),
        challenges: clone(
          next.workspace.challenges.filter(
            (challenge: Challenge) => challenge.active,
          ),
        ),
      };
      next.frozenPreview = snapshot;
      next.attempt = undefined;
      return next;
    });
    return saved.frozenPreview!;
  }, [commit]);

  const updatePreferences = useCallback(
    async (change: (preferences: PilotEnvelope["preferences"]) => void) => {
      await commit((current) => {
        const next = requireEnvelope(current);
        change(next.preferences);
        return next;
      });
    },
    [commit],
  );

  const setAttempt = useCallback(
    async (attempt?: PilotAttempt) => {
      await commit((current) => {
        const next = requireEnvelope(current);
        next.attempt = attempt ? clone(attempt) : undefined;
        return next;
      });
    },
    [commit],
  );

  const clear = useCallback(async () => {
    await saveQueueRef.current.catch(() => undefined);
    try {
      await repositoryRef.current.clear();
      envelopeRef.current = undefined;
      setEnvelope(undefined);
      setStorageStatus("Not saved");
      setStorageMessage(
        "Pilot customization, snapshot, attempt, handle, and preferences were cleared.",
      );
    } catch {
      const message =
        "Pilot data could not be cleared. Browser storage may be unavailable; try again or clear this site's data in browser settings.";
      setStorageStatus("Could not save");
      setStorageMessage(message);
      throw new Error(message);
    }
  }, []);

  const value = useMemo(
    () => ({
      envelope,
      storageStatus,
      storageMessage,
      startFixture,
      updateWorkspace,
      updatePreferences,
      freeze,
      setAttempt,
      clear,
    }),
    [
      envelope,
      storageStatus,
      storageMessage,
      startFixture,
      updateWorkspace,
      updatePreferences,
      freeze,
      setAttempt,
      clear,
    ],
  );
  return (
    <PilotContext.Provider value={value}>{children}</PilotContext.Provider>
  );
}

// The provider and its dedicated hook intentionally share this module.
// eslint-disable-next-line react-refresh/only-export-components
export function usePilot(): PilotContextValue {
  const context = useContext(PilotContext);
  if (!context) throw new Error("usePilot must be used within PilotProvider.");
  return context;
}
