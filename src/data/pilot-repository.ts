import type { PilotEnvelope } from "../domain/types";
import { clone } from "../domain/utils";

const DB_NAME = "syllabus-hunt-pilot";
const STORE_NAME = "state";
const ROOT_KEY = "pilot:v1";

export type SaveResult =
  | { ok: true; envelope: PilotEnvelope }
  | { ok: false; kind: "stale" | "unavailable" | "quota"; message: string };

export type RepositoryEvent =
  | { type: "saved"; revision: number }
  | { type: "cleared" };

export interface PilotRepository {
  load(): Promise<PilotEnvelope | undefined>;
  save(envelope: PilotEnvelope, expectedRevision: number): Promise<SaveResult>;
  clear(): Promise<void>;
  subscribe(listener: (event: RepositoryEvent) => void): () => void;
  close(): void;
}

type UnknownRecord = Record<string, unknown>;

const MAX = {
  id: 120,
  shortText: 240,
  longText: 1600,
  sources: 40,
  challenges: 80,
  choices: 12,
  answers: 20,
  hints: 5,
  responses: 20,
} as const;

const challengeTypes = new Set([
  "flag-code",
  "short-answer",
  "multiple-choice",
  "multiple-response",
  "policy-scenario",
]);
const categories = new Set([
  "course-identity",
  "modality",
  "communication",
  "grading",
  "schedule",
  "class-rules",
  "institutional-support",
]);

const isRecord = (value: unknown): value is UnknownRecord =>
  Boolean(value) &&
  typeof value === "object" &&
  !Array.isArray(value) &&
  (Object.getPrototypeOf(value) === Object.prototype ||
    Object.getPrototypeOf(value) === null);

const hasOnlyKeys = (value: UnknownRecord, keys: readonly string[]): boolean =>
  Object.keys(value).every((key) => keys.includes(key));

const isString = (
  value: unknown,
  max: number = MAX.longText,
): value is string => typeof value === "string" && value.length <= max;

const isStringArray = (
  value: unknown,
  maxItems: number,
  maxLength: number = MAX.longText,
): value is string[] =>
  Array.isArray(value) &&
  value.length <= maxItems &&
  value.every((item) => isString(item, maxLength));

const isInteger = (
  value: unknown,
  minimum: number,
  maximum: number,
): value is number =>
  typeof value === "number" &&
  Number.isInteger(value) &&
  value >= minimum &&
  value <= maximum;

function isCourse(value: unknown): boolean {
  if (!isRecord(value)) return false;
  return (
    hasOnlyKeys(value, [
      "title",
      "code",
      "section",
      "term",
      "modality",
      "activityTitle",
      "missionLabel",
    ]) &&
    ["title", "code", "section", "term", "activityTitle", "missionLabel"].every(
      (key) => isString(value[key], MAX.shortText),
    ) &&
    ["online-asynchronous", "in-person", "hybrid"].includes(
      String(value.modality),
    )
  );
}

function isSource(value: unknown): boolean {
  if (!isRecord(value)) return false;
  return (
    hasOnlyKeys(value, [
      "id",
      "label",
      "category",
      "excerpt",
      "reviewed",
      "conflict",
      "origin",
    ]) &&
    isString(value.id, MAX.id) &&
    isString(value.label, MAX.shortText) &&
    categories.has(String(value.category)) &&
    isString(value.excerpt, MAX.longText) &&
    typeof value.reviewed === "boolean" &&
    typeof value.conflict === "boolean" &&
    ["fictional_fixture", "owner_authorized_syllabus"].includes(
      String(value.origin),
    )
  );
}

function isHint(value: unknown): boolean {
  if (!isRecord(value)) return false;
  return (
    hasOnlyKeys(value, ["id", "text", "cost"]) &&
    isString(value.id, MAX.id) &&
    isString(value.text, MAX.longText) &&
    isInteger(value.cost, 0, 1000)
  );
}

function isChallenge(value: unknown): boolean {
  if (!isRecord(value)) return false;
  return (
    hasOnlyKeys(value, [
      "id",
      "type",
      "active",
      "required",
      "title",
      "prompt",
      "accessibleInstructions",
      "objective",
      "category",
      "sourceId",
      "citationLabel",
      "choices",
      "acceptedAnswers",
      "caseSensitive",
      "explanation",
      "feedback",
      "hints",
      "maxAttempts",
      "points",
      "wrongAttemptCost",
    ]) &&
    isString(value.id, MAX.id) &&
    challengeTypes.has(String(value.type)) &&
    typeof value.active === "boolean" &&
    typeof value.required === "boolean" &&
    [
      "title",
      "prompt",
      "accessibleInstructions",
      "objective",
      "citationLabel",
      "explanation",
      "feedback",
    ].every((key) => isString(value[key], MAX.longText)) &&
    categories.has(String(value.category)) &&
    isString(value.sourceId, MAX.id) &&
    isStringArray(value.choices, MAX.choices, MAX.shortText) &&
    isStringArray(value.acceptedAnswers, MAX.answers, MAX.shortText) &&
    typeof value.caseSensitive === "boolean" &&
    Array.isArray(value.hints) &&
    value.hints.length <= MAX.hints &&
    value.hints.every(isHint) &&
    isInteger(value.maxAttempts, 1, 10) &&
    isInteger(value.points, 1, 1000) &&
    isInteger(value.wrongAttemptCost, 0, 1000)
  );
}

function isWorkspace(value: unknown): boolean {
  if (!isRecord(value)) return false;
  return (
    hasOnlyKeys(value, [
      "marker",
      "fixtureSchemaVersion",
      "course",
      "sources",
      "challenges",
      "acknowledgedLocalLimitations",
    ]) &&
    [
      "FICTIONAL DEMONSTRATION DATA",
      "OWNER-AUTHORIZED SYLLABUS EXCERPTS",
    ].includes(String(value.marker)) &&
    value.fixtureSchemaVersion === 1 &&
    isCourse(value.course) &&
    Array.isArray(value.sources) &&
    value.sources.length > 0 &&
    value.sources.length <= MAX.sources &&
    value.sources.every(isSource) &&
    Array.isArray(value.challenges) &&
    value.challenges.length <= MAX.challenges &&
    value.challenges.every(isChallenge) &&
    typeof value.acknowledgedLocalLimitations === "boolean"
  );
}

function isSnapshot(value: unknown): boolean {
  if (!isRecord(value)) return false;
  return (
    hasOnlyKeys(value, [
      "id",
      "version",
      "createdAt",
      "fixtureId",
      "fixtureSchemaVersion",
      "course",
      "sources",
      "challenges",
    ]) &&
    isString(value.id, MAX.id) &&
    isInteger(value.version, 1, 100000) &&
    isString(value.createdAt, MAX.shortText) &&
    isString(value.fixtureId, MAX.id) &&
    value.fixtureSchemaVersion === 1 &&
    isCourse(value.course) &&
    Array.isArray(value.sources) &&
    value.sources.length <= MAX.sources &&
    value.sources.every(isSource) &&
    Array.isArray(value.challenges) &&
    value.challenges.length <= MAX.challenges &&
    value.challenges.every(isChallenge)
  );
}

function isResponse(value: unknown): boolean {
  return (
    isString(value, MAX.shortText) ||
    isStringArray(value, MAX.choices, MAX.shortText)
  );
}

function isOutcome(value: unknown): boolean {
  if (!isRecord(value)) return false;
  return (
    hasOnlyKeys(value, [
      "challengeId",
      "responses",
      "correct",
      "correctAttempt",
      "chargedHintIds",
      "submissionKeys",
    ]) &&
    isString(value.challengeId, MAX.id) &&
    Array.isArray(value.responses) &&
    value.responses.length <= MAX.responses &&
    value.responses.every(isResponse) &&
    typeof value.correct === "boolean" &&
    (value.correctAttempt === undefined ||
      isInteger(value.correctAttempt, 1, MAX.responses)) &&
    isStringArray(value.chargedHintIds, MAX.hints, MAX.id) &&
    isStringArray(value.submissionKeys, MAX.responses, MAX.id)
  );
}

function isAttempt(value: unknown): boolean {
  if (!isRecord(value) || !isRecord(value.outcomes)) return false;
  return (
    hasOnlyKeys(value, [
      "schemaVersion",
      "id",
      "previewId",
      "handle",
      "privacyConfirmed",
      "tutorialState",
      "challengeOrder",
      "outcomes",
      "currentChallengeId",
      "startedAt",
      "updatedAt",
      "completedAt",
    ]) &&
    value.schemaVersion === 1 &&
    isString(value.id, MAX.id) &&
    isString(value.previewId, MAX.id) &&
    isString(value.handle, 24) &&
    typeof value.privacyConfirmed === "boolean" &&
    ["not-started", "complete", "skipped"].includes(
      String(value.tutorialState),
    ) &&
    isStringArray(value.challengeOrder, MAX.challenges, MAX.id) &&
    Object.keys(value.outcomes).length <= MAX.challenges &&
    Object.values(value.outcomes).every(isOutcome) &&
    (value.currentChallengeId === undefined ||
      isString(value.currentChallengeId, MAX.id)) &&
    isString(value.startedAt, MAX.shortText) &&
    isString(value.updatedAt, MAX.shortText) &&
    (value.completedAt === undefined ||
      isString(value.completedAt, MAX.shortText))
  );
}

function hasValidRelationships(value: UnknownRecord): boolean {
  const workspace = value.workspace as PilotEnvelope["workspace"];
  const workspaceSourceIds = workspace.sources.map((source) => source.id);
  const workspaceChallengeIds = workspace.challenges.map(
    (challenge) => challenge.id,
  );
  if (
    new Set(workspaceSourceIds).size !== workspaceSourceIds.length ||
    new Set(workspaceChallengeIds).size !== workspaceChallengeIds.length ||
    workspace.challenges.some(
      (challenge) => !workspaceSourceIds.includes(challenge.sourceId),
    )
  )
    return false;

  const snapshot = value.frozenPreview as
    | PilotEnvelope["frozenPreview"]
    | undefined;
  const attempt = value.attempt as PilotEnvelope["attempt"] | undefined;
  if (!snapshot) return attempt === undefined;
  const snapshotSourceIds = snapshot.sources.map((source) => source.id);
  const snapshotChallengeIds = snapshot.challenges.map(
    (challenge) => challenge.id,
  );
  if (
    new Set(snapshotSourceIds).size !== snapshotSourceIds.length ||
    new Set(snapshotChallengeIds).size !== snapshotChallengeIds.length ||
    snapshot.challenges.some(
      (challenge) => !snapshotSourceIds.includes(challenge.sourceId),
    )
  )
    return false;
  if (!attempt) return true;
  const outcomeEntries = Object.entries(attempt.outcomes);
  return (
    attempt.previewId === snapshot.id &&
    new Set(attempt.challengeOrder).size === attempt.challengeOrder.length &&
    attempt.challengeOrder.every((id) => snapshotChallengeIds.includes(id)) &&
    outcomeEntries.every(
      ([id, outcome]) =>
        snapshotChallengeIds.includes(id) && outcome.challengeId === id,
    )
  );
}

export function parseEnvelope(value: unknown): PilotEnvelope | undefined {
  if (!isRecord(value) || !isRecord(value.preferences)) return undefined;
  const valid =
    hasOnlyKeys(value, [
      "schemaVersion",
      "appBuildVersion",
      "fixtureId",
      "revision",
      "createdAt",
      "updatedAt",
      "workspace",
      "frozenPreview",
      "attempt",
      "preferences",
    ]) &&
    value.schemaVersion === 1 &&
    isString(value.appBuildVersion, MAX.shortText) &&
    isString(value.fixtureId, MAX.id) &&
    isInteger(value.revision, 0, Number.MAX_SAFE_INTEGER) &&
    isString(value.createdAt, MAX.shortText) &&
    isString(value.updatedAt, MAX.shortText) &&
    isWorkspace(value.workspace) &&
    (value.frozenPreview === undefined || isSnapshot(value.frozenPreview)) &&
    (value.attempt === undefined || isAttempt(value.attempt)) &&
    hasOnlyKeys(value.preferences, ["reducedMotion", "themeId"]) &&
    typeof value.preferences.reducedMotion === "boolean" &&
    ["academic", "night"].includes(String(value.preferences.themeId));
  return valid && hasValidRelationships(value)
    ? clone(value as PilotEnvelope)
    : undefined;
}

const requestValue = <T>(request: IDBRequest<T>): Promise<T> =>
  new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error("Browser storage failed."));
  });

export class IndexedDbPilotRepository implements PilotRepository {
  private database?: IDBDatabase;
  private readonly listeners = new Set<(event: RepositoryEvent) => void>();
  private readonly channel =
    typeof BroadcastChannel === "undefined"
      ? undefined
      : new BroadcastChannel("syllabus-hunt-pilot");

  constructor() {
    if (this.channel) {
      this.channel.onmessage = (message: MessageEvent<RepositoryEvent>) => {
        if (
          message.data?.type === "cleared" ||
          (message.data?.type === "saved" &&
            Number.isInteger(message.data.revision))
        ) {
          this.listeners.forEach((listener) => listener(message.data));
        }
      };
    }
  }

  private async open(): Promise<IDBDatabase> {
    if (this.database) return this.database;
    if (!globalThis.indexedDB) throw new Error("IndexedDB is unavailable.");
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME))
        database.createObjectStore(STORE_NAME);
    };
    this.database = await requestValue(request);
    return this.database;
  }

  async load(): Promise<PilotEnvelope | undefined> {
    const database = await this.open();
    const value = await requestValue(
      database
        .transaction(STORE_NAME, "readonly")
        .objectStore(STORE_NAME)
        .get(ROOT_KEY),
    );
    if (value === undefined) return undefined;
    const parsed = parseEnvelope(value);
    if (!parsed)
      throw new Error(
        "Saved pilot data is unreadable or from an unsupported version.",
      );
    return parsed;
  }

  async save(
    envelope: PilotEnvelope,
    expectedRevision: number,
  ): Promise<SaveResult> {
    try {
      const database = await this.open();
      const transaction = database.transaction(STORE_NAME, "readwrite");
      const store = transaction.objectStore(STORE_NAME);
      const current = parseEnvelope(await requestValue(store.get(ROOT_KEY)));
      if ((current?.revision ?? 0) !== expectedRevision) {
        transaction.abort();
        return {
          ok: false,
          kind: "stale",
          message: "A newer tab saved changes. Reload before editing.",
        };
      }
      const next = {
        ...clone(envelope),
        revision: expectedRevision + 1,
        updatedAt: new Date().toISOString(),
      };
      await requestValue(store.put(next, ROOT_KEY));
      await new Promise<void>((resolve, reject) => {
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () =>
          reject(transaction.error ?? new Error("Save aborted."));
      });
      this.channel?.postMessage({ type: "saved", revision: next.revision });
      return { ok: true, envelope: next };
    } catch (error) {
      const quota =
        error instanceof DOMException && error.name === "QuotaExceededError";
      return {
        ok: false,
        kind: quota ? "quota" : "unavailable",
        message: quota
          ? "Browser storage is full. Changes were not saved."
          : "Browser storage is unavailable. Changes were not saved.",
      };
    }
  }

  async clear(): Promise<void> {
    const database = await this.open();
    const transaction = database.transaction(STORE_NAME, "readwrite");
    await requestValue(transaction.objectStore(STORE_NAME).delete(ROOT_KEY));
    await new Promise<void>((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = () =>
        reject(transaction.error ?? new Error("Clear failed."));
      transaction.onabort = () =>
        reject(transaction.error ?? new Error("Clear was aborted."));
    });
    this.channel?.postMessage({ type: "cleared" });
  }

  subscribe(listener: (event: RepositoryEvent) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  close(): void {
    this.listeners.clear();
    this.channel?.close();
    this.database?.close();
  }
}
