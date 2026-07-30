import { describe, expect, it } from "vitest";
import {
  canOpenHint,
  challengePoints,
  calculateResult,
  isCorrect,
  submissionPhase,
} from "../src/domain/scoring";
import type {
  Challenge,
  PilotAttempt,
  PilotSnapshot,
} from "../src/domain/types";
import { fixtures } from "../src/data/fixtures";

const base = fixtures[0]!.workspace.challenges[0]!;

describe("deterministic scoring", () => {
  it("reproduces first-try, recovery, and penalty-floor examples", () => {
    const applied: Challenge = {
      ...base,
      points: 200,
      wrongAttemptCost: 20,
      hints: [
        { id: "a", text: "A", cost: 10 },
        { id: "b", text: "B", cost: 20 },
      ],
    };
    expect(
      challengePoints(applied, {
        challengeId: "x",
        responses: ["ok"],
        correct: true,
        correctAttempt: 1,
        chargedHintIds: [],
        submissionKeys: [],
      }),
    ).toBe(200);
    expect(
      challengePoints(applied, {
        challengeId: "x",
        responses: ["no", "no", "ok"],
        correct: true,
        correctAttempt: 3,
        chargedHintIds: ["a", "b"],
        submissionKeys: [],
      }),
    ).toBe(130);
    const odd = { ...applied, points: 101, wrongAttemptCost: 10 };
    expect(
      challengePoints(odd, {
        challengeId: "x",
        responses: ["1", "2", "3", "4"],
        correct: true,
        correctAttempt: 4,
        chargedHintIds: ["a", "b"],
        submissionKeys: [],
      }),
    ).toBe(51);
  });

  it("normalizes short answers and compares multiple response sets", () => {
    expect(
      isCorrect(
        { ...base, acceptedAnswers: ["Start Here"], caseSensitive: false },
        "  start   HERE ",
      ),
    ).toBe(true);
    const multi: Challenge = {
      ...base,
      type: "multiple-response",
      choices: ["A", "B", "C"],
      acceptedAnswers: ["A", "B"],
    };
    expect(isCorrect(multi, ["B", "A"])).toBe(true);
    expect(isCorrect(multi, ["A"])).toBe(false);
    expect(isCorrect(multi, ["A", "A", "B"])).toBe(false);
    expect(isCorrect(multi, ["A", "B", "not-a-choice"])).toBe(false);
    expect(
      isCorrect(
        {
          ...base,
          type: "multiple-choice",
          choices: ["A", "B"],
          acceptedAnswers: ["A"],
        },
        "not-a-choice",
      ),
    ).toBe(false);
    expect(
      isCorrect({ ...base, type: "short-answer", acceptedAnswers: ["A"] }, [
        "A",
      ]),
    ).toBe(false);
  });

  it("separates points, percentage, accuracy, and completion", () => {
    const challenges = [
      { ...base, id: "a", points: 100, required: true },
      { ...base, id: "b", points: 150, required: true },
      { ...base, id: "c", points: 200, required: true },
    ];
    const snapshot: PilotSnapshot = {
      id: "p",
      version: 1,
      createdAt: "2030-01-01",
      fixtureId: "f",
      fixtureSchemaVersion: 1,
      course: fixtures[0]!.workspace.course,
      sources: fixtures[0]!.workspace.sources,
      challenges,
    };
    const attempt: PilotAttempt = {
      schemaVersion: 1,
      id: "a",
      previewId: "p",
      handle: "Blue-Otter",
      privacyConfirmed: true,
      tutorialState: "complete",
      challengeOrder: ["a", "b", "c"],
      startedAt: "2030-01-01",
      updatedAt: "2030-01-01",
      outcomes: {
        a: {
          challengeId: "a",
          responses: ["ok"],
          correct: true,
          correctAttempt: 1,
          chargedHintIds: [],
          submissionKeys: ["1"],
        },
        b: {
          challengeId: "b",
          responses: ["no", "ok"],
          correct: true,
          correctAttempt: 2,
          chargedHintIds: [],
          submissionKeys: ["2", "3"],
        },
        c: {
          challengeId: "c",
          responses: ["no"],
          correct: false,
          chargedHintIds: [],
          submissionKeys: ["4"],
        },
      },
    };
    const result = calculateResult(snapshot, attempt);
    expect(result.percentage).toBe(55.56);
    expect(result.firstAttemptAccuracy).toBe(33.33);
    expect(result.completionStatus).toBe("incomplete");
    expect(result.gamePoints).toBe(240);
  });

  it("does not treat an empty required set as complete or divide by zero", () => {
    const snapshot: PilotSnapshot = {
      id: "empty",
      version: 1,
      createdAt: "2030-01-01",
      fixtureId: "f",
      fixtureSchemaVersion: 1,
      course: fixtures[0]!.workspace.course,
      sources: fixtures[0]!.workspace.sources,
      challenges: [],
    };
    const attempt: PilotAttempt = {
      schemaVersion: 1,
      id: "attempt",
      previewId: "empty",
      handle: "Blue-Otter",
      privacyConfirmed: true,
      tutorialState: "skipped",
      challengeOrder: [],
      outcomes: {},
      startedAt: "2030-01-01",
      updatedAt: "2030-01-01",
    };
    expect(calculateResult(snapshot, attempt)).toMatchObject({
      percentage: 0,
      completionStatus: "incomplete",
    });
  });

  it("allows one mastery retry and prevents hints after mastery", () => {
    const outcome = {
      challengeId: "x",
      responses: ["no", "no", "no"],
      correct: false,
      chargedHintIds: [],
      submissionKeys: ["1", "2", "3"],
    };
    expect(submissionPhase(outcome, 3)).toBe("mastery-retry");
    expect(
      submissionPhase(
        {
          ...outcome,
          responses: [...outcome.responses, "still no"],
          submissionKeys: [...outcome.submissionKeys, "4"],
        },
        3,
      ),
    ).toBe("exhausted");
    expect(canOpenHint(outcome)).toBe(true);
    expect(canOpenHint({ ...outcome, correct: true, correctAttempt: 3 })).toBe(
      false,
    );
  });
});
