import type { Challenge, PilotIssue, PilotWorkspace } from "./types";
import { hasDangerousContent } from "./utils";

const personalInfoPatterns = [
  /\b(real name|legal name|full name|student id|student number|email address|phone number|date of birth|home address)\b/i,
  /\b(?:what is|enter|provide|type|share|submit)\s+(?:your\s+)?(?:real\s+|full\s+|legal\s+)?name\b/i,
  /\b(?:social security(?: number)?|ssn)\b/i,
  /\b(?:passport(?: number)?|driver['’]?s licen[cs]e(?: number)?|state (?:id|identification)(?: number)?)\b/i,
  /\b\d{3}-\d{2}-\d{4}\b/,
  /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,
  /\b(?:\+?1[-.\s]?)?(?:\(\d{3}\)|\d{3})[-.\s]\d{3}[-.\s]\d{4}\b/,
  /\b\d{7,12}\b/,
];

const cleanList = (items: string[]): string[] =>
  items.map((item) => item.trim()).filter(Boolean);

const comparableAnswer = (value: string, caseSensitive: boolean): string => {
  const normalized = value.normalize("NFC").trim().replace(/\s+/g, " ");
  return caseSensitive ? normalized : normalized.toLocaleLowerCase();
};

export function normalizeChallengeForType(
  challenge: Challenge,
  type: Challenge["type"],
): Challenge {
  const next = structuredClone(challenge);
  next.type = type;
  const usesChoices =
    type === "multiple-choice" ||
    type === "multiple-response" ||
    type === "policy-scenario";
  if (!usesChoices) next.choices = [];
  if (usesChoices && next.choices.length < 2) {
    next.choices = ["Option one", "Option two"];
  }
  next.acceptedAnswers = cleanList(next.acceptedAnswers).filter((answer) =>
    usesChoices ? next.choices.includes(answer) : true,
  );
  next.accessibleInstructions =
    type === "multiple-response"
      ? "Select every supported answer, then submit."
      : usesChoices
        ? "Select one answer, then submit."
        : "Enter one answer, then submit.";
  return next;
}

function challengeIssues(
  challenge: Challenge,
  workspace: PilotWorkspace,
): PilotIssue[] {
  if (!challenge.active) return [];
  const href = `#/workspace/challenges/${challenge.id}`;
  const issues: PilotIssue[] = [];
  const requiredText: [keyof Challenge, string][] = [
    ["title", "title"],
    ["prompt", "prompt"],
    ["accessibleInstructions", "accessible instructions"],
    ["objective", "learning objective"],
    ["citationLabel", "citation label"],
    ["explanation", "explanation"],
    ["feedback", "supportive feedback"],
  ];
  for (const [field, label] of requiredText) {
    if (!String(challenge[field]).trim()) {
      issues.push({
        code: `challenge.${field}`,
        message: `Add a ${label}.`,
        path: `${challenge.id}.${field}`,
        href,
      });
    }
  }
  const selectedSource = workspace.sources.find(
    (source) => source.id === challenge.sourceId,
  );
  if (!selectedSource) {
    issues.push({
      code: "challenge.source",
      message: "Choose a reviewed source excerpt.",
      path: `${challenge.id}.sourceId`,
      href,
    });
  } else {
    if (
      !selectedSource.reviewed ||
      selectedSource.conflict ||
      !selectedSource.excerpt.trim()
    ) {
      issues.push({
        code: "challenge.sourceReview",
        message: "Review and resolve the selected source excerpt.",
        path: `${challenge.id}.sourceId`,
        href: "#/workspace/sources",
      });
    }
    if (selectedSource.category !== challenge.category) {
      issues.push({
        code: "challenge.sourceCategory",
        message: "Match the challenge category to its selected source.",
        path: `${challenge.id}.category`,
        href,
      });
    }
  }
  if (
    challenge.acceptedAnswers.length === 0 ||
    challenge.acceptedAnswers.some((item) => !item.trim())
  ) {
    issues.push({
      code: "challenge.answers",
      message: "Add at least one complete accepted answer.",
      path: `${challenge.id}.acceptedAnswers`,
      href,
    });
  }
  const choices = cleanList(challenge.choices);
  const answers = cleanList(challenge.acceptedAnswers);
  const normalizedChoices = choices.map((choice) =>
    comparableAnswer(choice, challenge.caseSensitive),
  );
  const normalizedAnswers = answers.map((answer) =>
    comparableAnswer(answer, challenge.caseSensitive),
  );
  const usesChoices =
    challenge.type === "multiple-choice" ||
    challenge.type === "multiple-response" ||
    challenge.type === "policy-scenario";
  if (
    usesChoices &&
    (choices.length < 2 ||
      new Set(normalizedChoices).size !== normalizedChoices.length)
  ) {
    issues.push({
      code: "challenge.choices",
      message: "Add at least two distinct, complete choices.",
      path: `${challenge.id}.choices`,
      href,
    });
  }
  if (!usesChoices && choices.length > 0) {
    issues.push({
      code: "challenge.responseType",
      message: "Text-response challenges cannot contain selection choices.",
      path: `${challenge.id}.type`,
      href,
    });
  }
  if (
    new Set(normalizedAnswers).size !== normalizedAnswers.length ||
    (usesChoices &&
      normalizedAnswers.some(
        (answer) => !normalizedChoices.includes(answer),
      )) ||
    ((challenge.type === "multiple-choice" ||
      challenge.type === "policy-scenario") &&
      answers.length !== 1)
  ) {
    issues.push({
      code: "challenge.answerType",
      message:
        challenge.type === "multiple-response"
          ? "Every distinct accepted answer must exactly match a listed choice."
          : usesChoices
            ? "Choose exactly one accepted answer that matches a listed choice."
            : "Accepted text answers must be distinct.",
      path: `${challenge.id}.acceptedAnswers`,
      href,
    });
  }
  if (challenge.points < 1 || !Number.isInteger(challenge.points)) {
    issues.push({
      code: "challenge.points",
      message: "Points must be a positive whole number.",
      path: `${challenge.id}.points`,
      href,
    });
  }
  if (challenge.maxAttempts < 1 || challenge.maxAttempts > 10) {
    issues.push({
      code: "challenge.attempts",
      message: "Attempts must be between 1 and 10.",
      path: `${challenge.id}.maxAttempts`,
      href,
    });
  }
  const combined = [
    challenge.title,
    challenge.prompt,
    challenge.accessibleInstructions,
    challenge.objective,
    challenge.citationLabel,
    challenge.explanation,
    challenge.feedback,
    ...challenge.choices,
    ...challenge.acceptedAnswers,
    ...challenge.hints.map((hint) => hint.text),
  ].join(" ");
  if (hasDangerousContent(combined)) {
    issues.push({
      code: "challenge.unsafe",
      message: "Remove executable markup or unsafe URL text.",
      path: `${challenge.id}.prompt`,
      href,
    });
  }
  if (personalInfoPatterns.some((pattern) => pattern.test(combined))) {
    issues.push({
      code: "challenge.personal",
      message:
        "Remove personal-information requests or identifying contact details.",
      path: `${challenge.id}.prompt`,
      href,
    });
  }
  return issues;
}

export function checkReadiness(workspace: PilotWorkspace): PilotIssue[] {
  const issues = workspace.challenges.flatMap((challenge) =>
    challengeIssues(challenge, workspace),
  );
  if (
    !workspace.challenges.some(
      (challenge) => challenge.active && challenge.required,
    )
  ) {
    issues.push({
      code: "workspace.required",
      message: "Activate at least one required challenge.",
      path: "challenges",
      href: "#/workspace/challenges",
    });
  }
  for (const source of workspace.sources.filter(
    (item) =>
      item.category === "class-rules" ||
      item.category === "institutional-support",
  )) {
    if (!source.reviewed || source.conflict) {
      issues.push({
        code: "source.review",
        message: `Review and resolve “${source.label}.”`,
        path: `sources.${source.id}`,
        href: "#/workspace/sources",
      });
    }
  }
  for (const source of workspace.sources) {
    const unsafe = hasDangerousContent(`${source.label} ${source.excerpt}`);
    const identifying = personalInfoPatterns.some((pattern) =>
      pattern.test(`${source.label} ${source.excerpt}`),
    );
    if (unsafe || identifying) {
      issues.push({
        code: unsafe ? "source.unsafe" : "source.personal",
        message: unsafe
          ? `Remove executable markup or unsafe URL text from “${source.label}.”`
          : `Remove identifying contact details from “${source.label}.”`,
        path: `sources.${source.id}`,
        href: "#/workspace/sources",
      });
    }
  }
  if (!workspace.acknowledgedLocalLimitations) {
    issues.push({
      code: "workspace.acknowledgement",
      message: "Acknowledge the local, non-authoritative pilot limits.",
      path: "acknowledgedLocalLimitations",
      href: "#/workspace/readiness",
    });
  }
  return issues;
}
