import { beforeEach, describe, expect, it } from "vitest";
import { featureConfig } from "../src/app/feature-config";
import { fixtures, workspaceFromFixture } from "../src/data/fixtures";
import {
  IndexedDbPilotRepository,
  parseEnvelope,
} from "../src/data/pilot-repository";
import type { PilotEnvelope } from "../src/domain/types";

const envelope = (): PilotEnvelope => {
  const now = "2030-01-01T00:00:00.000Z";
  return {
    schemaVersion: 1,
    appBuildVersion: featureConfig.appBuildVersion,
    fixtureId: fixtures[0]!.id,
    revision: 0,
    createdAt: now,
    updatedAt: now,
    workspace: workspaceFromFixture(fixtures[0]!.id),
    preferences: { reducedMotion: false, themeId: "academic" },
  };
};

describe("IndexedDB pilot repository", () => {
  beforeEach(async () => {
    const repository = new IndexedDbPilotRepository();
    await repository.clear();
    repository.close();
  });

  it("round-trips only a valid versioned envelope", async () => {
    const repository = new IndexedDbPilotRepository();
    const saved = await repository.save(envelope(), 0);
    expect(saved.ok).toBe(true);
    expect((await repository.load())?.revision).toBe(1);
    repository.close();
  });

  it("accepts owner-authorized source provenance and marker values", () => {
    const actual = fixtures.find(
      (fixture) => fixture.kind === "owner-authorized",
    )!;
    const value = envelope();
    value.fixtureId = actual.id;
    value.workspace = workspaceFromFixture(actual.id);
    expect(parseEnvelope(value)).toEqual(value);
  });

  it("refuses stale writes and clears the canonical record", async () => {
    const repository = new IndexedDbPilotRepository();
    await repository.save(envelope(), 0);
    const stale = await repository.save(envelope(), 0);
    expect(stale).toMatchObject({ ok: false, kind: "stale" });
    await repository.clear();
    expect(await repository.load()).toBeUndefined();
    repository.close();
  });

  it("rejects malformed and unknown future schemas", () => {
    expect(parseEnvelope({ schemaVersion: 2 })).toBeUndefined();
    expect(parseEnvelope({ __proto__: { polluted: true } })).toBeUndefined();
    expect(
      parseEnvelope({
        ...envelope(),
        workspace: {
          ...envelope().workspace,
          challenges: [
            { ...envelope().workspace.challenges[0], type: "essay" },
          ],
        },
      }),
    ).toBeUndefined();
    expect(
      parseEnvelope({
        ...envelope(),
        workspace: {
          ...envelope().workspace,
          sources: Array.from(
            { length: 41 },
            () => envelope().workspace.sources[0],
          ),
        },
      }),
    ).toBeUndefined();
    expect(
      parseEnvelope({
        ...envelope(),
        preferences: { reducedMotion: false, themeId: "academic", admin: true },
      }),
    ).toBeUndefined();
    expect(
      parseEnvelope({
        ...envelope(),
        workspace: {
          ...envelope().workspace,
          challenges: [
            {
              ...envelope().workspace.challenges[0],
              sourceId: "missing-source",
            },
          ],
        },
      }),
    ).toBeUndefined();
  });

  it("confirms deletion before clear resolves", async () => {
    const repository = new IndexedDbPilotRepository();
    await repository.save(envelope(), 0);
    await repository.clear();
    expect(await repository.load()).toBeUndefined();
    repository.close();
  });

  it("notifies another repository instance of saved and cleared revisions", async () => {
    if (typeof BroadcastChannel === "undefined") return;
    const first = new IndexedDbPilotRepository();
    const second = new IndexedDbPilotRepository();
    const events: string[] = [];
    const notified = new Promise<void>((resolve) => {
      second.subscribe((event) => {
        events.push(event.type);
        if (events.length === 2) resolve();
      });
    });
    await first.save(envelope(), 0);
    await first.clear();
    await Promise.race([
      notified,
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Broadcast timed out.")), 1000),
      ),
    ]);
    expect(events).toEqual(["saved", "cleared"]);
    first.close();
    second.close();
  });
});
