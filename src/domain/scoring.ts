import type {
  Challenge,
  ChallengeOutcome,
  PilotAttempt,
  PilotResult,
  PilotSnapshot,
  ResponseValue,
} from "./types";

export const roundHalfUp = (value: number): number => Math.floor(value + 0.5);

export type SubmissionPhase =
  | "normal"
  | "mastery-retry"
  | "exhausted"
  | "mastered";

export function submissionPhase(
  outcome: ChallengeOutcome,
  maxAttempts: number,
): SubmissionPhase {
  if (outcome.correct) return "mastered";
  if (outcome.responses.length < maxAttempts) return "normal";
  if (outcome.responses.length === maxAttempts) return "mastery-retry";
  return "exhausted";
}

export const canOpenHint = (outcome: ChallengeOutcome): boolean =>
  !outcome.correct;

const normalized = (value: string, caseSensitive: boolean): string => {
  const tidy = value.normalize("NFC").trim().replace(/\s+/g, " ");
  return caseSensitive ? tidy : tidy.toLocaleLowerCase();
};

export function normalizeChallengeResponse(
  challenge: Challenge,
  response: ResponseValue,
): ResponseValue | undefined {
  if (challenge.type === "multiple-response") {
    if (!Array.isArray(response) || response.length === 0) return undefined;
    const unique = [...new Set(response)];
    if (
      unique.length !== response.length ||
      unique.some((item) => !challenge.choices.includes(item))
    )
      return undefined;
    return unique;
  }
  if (Array.isArray(response)) return undefined;
  const tidy = response.normalize("NFC").trim().replace(/\s+/g, " ");
  if (!tidy || tidy.length > 160) return undefined;
  if (
    (challenge.type === "multiple-choice" ||
      challenge.type === "policy-scenario") &&
    !challenge.choices.includes(tidy)
  )
    return undefined;
  return tidy;
}

export function isCorrect(
  challenge: Challenge,
  response: ResponseValue,
): boolean {
  const validResponse = normalizeChallengeResponse(challenge, response);
  if (validResponse === undefined) return false;
  const expected = challenge.acceptedAnswers.map((item) =>
    normalized(item, challenge.caseSensitive),
  );
  if (challenge.type === "multiple-response") {
    if (!Array.isArray(validResponse)) return false;
    const actual = validResponse
      .map((item) => normalized(item, challenge.caseSensitive))
      .sort();
    return (
      actual.length === expected.length &&
      actual.every((item, index) => item === [...expected].sort()[index])
    );
  }
  if (Array.isArray(validResponse)) return false;
  return expected.includes(normalized(validResponse, challenge.caseSensitive));
}

export function challengePoints(
  challenge: Challenge,
  outcome?: ChallengeOutcome,
): number {
  if (!outcome?.correct || !outcome.correctAttempt) return 0;
  const minimum = Math.ceil(challenge.points * 0.5);
  const hintCost = challenge.hints
    .filter((hint) => outcome.chargedHintIds.includes(hint.id))
    .reduce((sum, hint) => sum + hint.cost, 0);
  const penalty = Math.min(
    challenge.points - minimum,
    challenge.wrongAttemptCost * (outcome.correctAttempt - 1) + hintCost,
  );
  return challenge.points - penalty;
}

export function calculateResult(
  snapshot: PilotSnapshot,
  attempt: PilotAttempt,
): PilotResult {
  const active = snapshot.challenges.filter((challenge) => challenge.active);
  const required = active.filter((challenge) => challenge.required);
  const attempted = active.filter(
    (challenge) => (attempt.outcomes[challenge.id]?.responses.length ?? 0) > 0,
  );
  const requiredPossible = required.reduce(
    (sum, challenge) => sum + challenge.points,
    0,
  );
  const masteredWeight = required.reduce(
    (sum, challenge) =>
      sum + (attempt.outcomes[challenge.id]?.correct ? challenge.points : 0),
    0,
  );
  const firstCorrect = attempted.filter(
    (challenge) => attempt.outcomes[challenge.id]?.correctAttempt === 1,
  ).length;
  return {
    authority: "pilot-local-not-server-verified",
    gamePoints: active.reduce(
      (sum, challenge) =>
        sum + challengePoints(challenge, attempt.outcomes[challenge.id]),
      0,
    ),
    gamePointsPossible: active.reduce(
      (sum, challenge) => sum + challenge.points,
      0,
    ),
    percentage:
      requiredPossible === 0
        ? 0
        : roundHalfUp((10000 * masteredWeight) / requiredPossible) / 100,
    firstAttemptAccuracy:
      attempted.length === 0
        ? null
        : roundHalfUp((10000 * firstCorrect) / attempted.length) / 100,
    completionStatus:
      required.length > 0 &&
      required.every((challenge) => attempt.outcomes[challenge.id]?.correct)
        ? "complete"
        : "incomplete",
    passingStatus: "not-configured",
    calculatedAt: new Date().toISOString(),
  };
}
