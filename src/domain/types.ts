export type ChallengeType =
  | "flag-code"
  | "short-answer"
  | "multiple-choice"
  | "multiple-response"
  | "policy-scenario";

export type Category =
  | "course-identity"
  | "modality"
  | "communication"
  | "grading"
  | "schedule"
  | "class-rules"
  | "institutional-support";

export type Source = {
  id: string;
  label: string;
  category: Category;
  excerpt: string;
  reviewed: boolean;
  conflict: boolean;
  origin: "fictional_fixture" | "owner_authorized_syllabus";
};

export type Hint = { id: string; text: string; cost: number };

export type Challenge = {
  id: string;
  type: ChallengeType;
  active: boolean;
  required: boolean;
  title: string;
  prompt: string;
  accessibleInstructions: string;
  objective: string;
  category: Category;
  sourceId: string;
  citationLabel: string;
  choices: string[];
  acceptedAnswers: string[];
  caseSensitive: boolean;
  explanation: string;
  feedback: string;
  hints: Hint[];
  maxAttempts: number;
  points: number;
  wrongAttemptCost: number;
};

export type Course = {
  title: string;
  code: string;
  section: string;
  term: string;
  modality: "online-asynchronous" | "in-person" | "hybrid";
  activityTitle: string;
  missionLabel: string;
};

export type PilotWorkspace = {
  marker: "FICTIONAL DEMONSTRATION DATA" | "OWNER-AUTHORIZED SYLLABUS EXCERPTS";
  fixtureSchemaVersion: 1;
  course: Course;
  sources: Source[];
  challenges: Challenge[];
  acknowledgedLocalLimitations: boolean;
};

export type PilotSnapshot = {
  id: string;
  version: number;
  createdAt: string;
  fixtureId: string;
  fixtureSchemaVersion: 1;
  course: Course;
  sources: Source[];
  challenges: Challenge[];
};

export type ResponseValue = string | string[];

export type ChallengeOutcome = {
  challengeId: string;
  responses: ResponseValue[];
  correct: boolean;
  correctAttempt?: number;
  chargedHintIds: string[];
  submissionKeys: string[];
};

export type PilotAttempt = {
  schemaVersion: 1;
  id: string;
  previewId: string;
  handle: string;
  privacyConfirmed: boolean;
  tutorialState: "not-started" | "complete" | "skipped";
  challengeOrder: string[];
  outcomes: Record<string, ChallengeOutcome>;
  currentChallengeId?: string;
  startedAt: string;
  updatedAt: string;
  completedAt?: string;
};

export type SafeThemeId = "academic" | "night";

export type PilotEnvelope = {
  schemaVersion: 1;
  appBuildVersion: string;
  fixtureId: string;
  revision: number;
  createdAt: string;
  updatedAt: string;
  workspace: PilotWorkspace;
  frozenPreview?: PilotSnapshot;
  attempt?: PilotAttempt;
  preferences: { reducedMotion: boolean; themeId: SafeThemeId };
};

export type PilotResult = {
  authority: "pilot-local-not-server-verified";
  gamePoints: number;
  gamePointsPossible: number;
  percentage: number;
  firstAttemptAccuracy: number | null;
  completionStatus: "incomplete" | "complete";
  passingStatus: "not-configured";
  calculatedAt: string;
};

export type PilotIssue = {
  code: string;
  message: string;
  path: string;
  href: string;
};
