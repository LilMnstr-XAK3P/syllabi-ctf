import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PilotProvider, usePilot } from "../src/app/pilot-context";
import type {
  PilotRepository,
  RepositoryEvent,
  SaveResult,
} from "../src/data/pilot-repository";
import type { PilotEnvelope } from "../src/domain/types";

class MemoryRepository implements PilotRepository {
  current?: PilotEnvelope;
  failNext = false;
  expectedRevisions: number[] = [];
  listeners = new Set<(event: RepositoryEvent) => void>();

  load = async () => (this.current ? structuredClone(this.current) : undefined);

  save = async (
    envelope: PilotEnvelope,
    expectedRevision: number,
  ): Promise<SaveResult> => {
    this.expectedRevisions.push(expectedRevision);
    await new Promise((resolve) => setTimeout(resolve, 5));
    if (this.failNext) {
      this.failNext = false;
      return {
        ok: false,
        kind: "unavailable",
        message: "Browser storage is unavailable. Changes were not saved.",
      };
    }
    if ((this.current?.revision ?? 0) !== expectedRevision) {
      return {
        ok: false,
        kind: "stale",
        message: "A newer tab saved changes. Reload before editing.",
      };
    }
    this.current = {
      ...structuredClone(envelope),
      revision: expectedRevision + 1,
    };
    return { ok: true, envelope: structuredClone(this.current) };
  };

  clear = async () => {
    this.current = undefined;
  };

  subscribe = (listener: (event: RepositoryEvent) => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  close = () => undefined;
}

function Harness() {
  const {
    envelope,
    storageStatus,
    storageMessage,
    startFixture,
    updateWorkspace,
  } = usePilot();
  return (
    <div>
      <p>{storageStatus}</p>
      {storageMessage && <p>{storageMessage}</p>}
      <output aria-label="course values">
        {envelope
          ? `${envelope.workspace.course.code}|${envelope.workspace.course.section}`
          : "empty"}
      </output>
      <button onClick={() => void startFixture("digital-research-101-v1")}>
        Start
      </button>
      <button
        onClick={() => {
          void updateWorkspace((workspace) => {
            workspace.course.code = "FIRST";
          }).catch(() => undefined);
          void updateWorkspace((workspace) => {
            workspace.course.section = "SECOND";
          }).catch(() => undefined);
        }}
      >
        Save two changes
      </button>
      <button
        onClick={() =>
          void updateWorkspace((workspace) => {
            workspace.course.code = "UNSAVED";
          }).catch(() => undefined)
        }
      >
        Fail change
      </button>
    </div>
  );
}

describe("PilotProvider persistence", () => {
  it("serializes rapid mutations over the latest confirmed revision", async () => {
    const repository = new MemoryRepository();
    render(
      <PilotProvider repository={repository}>
        <Harness />
      </PilotProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    await screen.findByText("Saved in this browser");
    fireEvent.click(screen.getByRole("button", { name: "Save two changes" }));
    await waitFor(() =>
      expect(screen.getByLabelText("course values")).toHaveTextContent(
        "FIRST|SECOND",
      ),
    );
    expect(repository.expectedRevisions).toEqual([0, 1, 2]);
  });

  it("keeps the last confirmed state and reports a rejected save", async () => {
    const repository = new MemoryRepository();
    render(
      <PilotProvider repository={repository}>
        <Harness />
      </PilotProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    await screen.findByText("Saved in this browser");
    const before = screen.getByLabelText("course values").textContent;
    repository.failNext = true;
    fireEvent.click(screen.getByRole("button", { name: "Fail change" }));
    await screen.findByText("Could not save");
    expect(screen.getByLabelText("course values")).toHaveTextContent(before!);
    expect(screen.getByLabelText("course values")).not.toHaveTextContent(
      "UNSAVED",
    );
  });

  it("blocks stale local writes after another tab announces a newer revision", async () => {
    const repository = new MemoryRepository();
    render(
      <PilotProvider repository={repository}>
        <Harness />
      </PilotProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    await screen.findByText("Saved in this browser");
    const visibleBeforeConflict =
      screen.getByLabelText("course values").textContent;
    repository.current = {
      ...structuredClone(repository.current!),
      revision: repository.current!.revision + 1,
      workspace: {
        ...structuredClone(repository.current!.workspace),
        course: {
          ...repository.current!.workspace.course,
          code: "OTHER-TAB",
        },
      },
    };
    repository.listeners.forEach((listener) =>
      listener({ type: "saved", revision: repository.current!.revision }),
    );
    expect(
      await screen.findByText(/another tab saved a newer revision/i),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("course values")).toHaveTextContent(
      visibleBeforeConflict!,
    );
    expect(screen.getByLabelText("course values")).not.toHaveTextContent(
      "OTHER-TAB",
    );

    fireEvent.click(screen.getByRole("button", { name: "Fail change" }));
    await waitFor(() => expect(repository.expectedRevisions).toEqual([0, 1]));
    expect(
      await screen.findByText(
        /newer tab saved changes. reload before editing/i,
      ),
    ).toBeInTheDocument();
    expect(repository.current!.workspace.course.code).toBe("OTHER-TAB");
    expect(screen.getByLabelText("course values")).not.toHaveTextContent(
      "UNSAVED",
    );
  });
});
