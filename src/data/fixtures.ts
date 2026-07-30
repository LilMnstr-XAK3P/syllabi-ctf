import type {
  Challenge,
  ChallengeType,
  PilotWorkspace,
  Source,
} from "../domain/types";
import { clone } from "../domain/utils";

export type Fixture = {
  id: string;
  name: string;
  summary: string;
  workspace: PilotWorkspace;
};

const source = (
  id: string,
  label: string,
  category: Source["category"],
  excerpt: string,
): Source => ({
  id,
  label,
  category,
  excerpt,
  reviewed: true,
  conflict: false,
  origin: "fictional_fixture",
});

const challenge = (
  id: string,
  type: ChallengeType,
  title: string,
  prompt: string,
  sourceId: string,
  category: Challenge["category"],
  acceptedAnswers: string[],
  choices: string[] = [],
): Challenge => ({
  id,
  type,
  active: true,
  required: true,
  title,
  prompt,
  accessibleInstructions:
    type === "multiple-response"
      ? "Select every supported answer, then submit."
      : "Enter or select one answer, then submit.",
  objective: `Locate and apply the fictional ${category.replace("-", " ")} information.`,
  category,
  sourceId,
  citationLabel: `Fictional syllabus — ${title}`,
  choices,
  acceptedAnswers,
  caseSensitive: false,
  explanation: "The source excerpt states this rule directly.",
  feedback: "Not yet. Review the named source and try again.",
  hints: [
    {
      id: `${id}-h1`,
      text: "Open the cited source and look for the key noun.",
      cost: 5,
    },
    {
      id: `${id}-h2`,
      text: "Check the timing or location qualifier.",
      cost: 10,
    },
  ],
  maxAttempts: 3,
  points:
    type === "policy-scenario" ? 200 : type === "multiple-response" ? 150 : 100,
  wrongAttemptCost:
    type === "policy-scenario" ? 20 : type === "multiple-response" ? 15 : 10,
});

const digitalSources = [
  source(
    "dr-id",
    "Course identity",
    "course-identity",
    "Digital Research 101, Section 04, Fall 2030.",
  ),
  source(
    "dr-modality",
    "Learning format",
    "modality",
    "This fictional course is online asynchronous. There is no recurring live meeting.",
  ),
  source(
    "dr-contact",
    "Communication",
    "communication",
    "Use the course message tool for private questions. Replies normally arrive within two business days.",
  ),
  source(
    "dr-progress",
    "Progress",
    "grading",
    "Five research checkpoints contribute equally to the fictional progress total.",
  ),
  source(
    "dr-schedule",
    "Schedule",
    "schedule",
    "Project 1 is listed for September 20 at 8:00 p.m. Pacific. Changes appear in the course site.",
  ),
  source(
    "dr-late",
    "Late work",
    "class-rules",
    "If a deadline may be missed, send a request through the course message tool before the deadline.",
  ),
  source(
    "dr-support",
    "Technology support",
    "institutional-support",
    "Find the Fictional College technology help page in the Start Here module.",
  ),
];

const digitalChallenges = [
  challenge(
    "dr-flag",
    "flag-code",
    "Launch code",
    "Enter the two-word module name containing technology help.",
    "dr-support",
    "institutional-support",
    ["Start Here"],
  ),
  challenge(
    "dr-short",
    "short-answer",
    "Private questions",
    "Which tool should you use for a private course question?",
    "dr-contact",
    "communication",
    ["course message tool", "the course message tool"],
  ),
  challenge(
    "dr-choice",
    "multiple-choice",
    "Course format",
    "Which recurring schedule applies?",
    "dr-modality",
    "modality",
    ["No recurring live meeting"],
    ["Monday and Wednesday", "No recurring live meeting", "Friday only"],
  ),
  challenge(
    "dr-response",
    "multiple-response",
    "Deadline details",
    "Which details are supported by the current Project 1 listing?",
    "dr-schedule",
    "schedule",
    ["September 20", "8:00 p.m. Pacific", "Changes appear in the course site"],
    [
      "September 20",
      "8:00 p.m. Pacific",
      "Changes appear in the course site",
      "The date can never change",
    ],
  ),
  challenge(
    "dr-policy",
    "policy-scenario",
    "Plan before a deadline",
    "A learner expects to miss Friday’s deadline. What is the supported next step?",
    "dr-late",
    "class-rules",
    ["Send a request through the course message tool before the deadline"],
    [
      "Wait until after the deadline",
      "Send a request through the course message tool before the deadline",
      "Assume an automatic extension",
    ],
  ),
];

const labSources = [
  source(
    "lab-id",
    "Course identity",
    "course-identity",
    "Community Technology Lab, Section B, Spring 2031.",
  ),
  source(
    "lab-modality",
    "Learning format",
    "modality",
    "This fictional hybrid lab meets in Studio 2 on Tuesdays. A course-site notice announces any remote contingency.",
  ),
  source(
    "lab-contact",
    "Communication",
    "communication",
    "Ask general questions in the help forum; use the private message tool for individual matters.",
  ),
  source(
    "lab-progress",
    "Progress",
    "grading",
    "Four completed lab reflections form the fictional progress measure.",
  ),
  source(
    "lab-schedule",
    "Schedule",
    "schedule",
    "The prototype showcase is listed for April 12 during the regular lab period.",
  ),
  source(
    "lab-rules",
    "Lab safety",
    "class-rules",
    "Pause equipment use and consult the facilitator when an unfamiliar warning appears.",
  ),
  source(
    "lab-support",
    "Access support",
    "institutional-support",
    "The fictional access desk is listed in the Resources module.",
  ),
];

const labChallenges = [
  challenge(
    "lab-code",
    "flag-code",
    "Room code",
    "Enter the studio number as two words.",
    "lab-modality",
    "modality",
    ["Studio 2", "Studio Two"],
  ),
  challenge(
    "lab-short",
    "short-answer",
    "Individual matters",
    "Which tool is used for an individual matter?",
    "lab-contact",
    "communication",
    ["private message tool", "the private message tool"],
  ),
  challenge(
    "lab-choice",
    "multiple-choice",
    "Access desk",
    "Where is the access desk listed?",
    "lab-support",
    "institutional-support",
    ["Resources module"],
    ["Resources module", "Help forum", "Equipment label"],
  ),
  challenge(
    "lab-response",
    "multiple-response",
    "Meeting plan",
    "Select every supported meeting statement.",
    "lab-modality",
    "modality",
    [
      "Studio 2",
      "Tuesdays",
      "A course-site notice announces remote contingency",
    ],
    [
      "Studio 2",
      "Tuesdays",
      "A course-site notice announces remote contingency",
      "Remote every week",
    ],
  ),
  challenge(
    "lab-policy",
    "policy-scenario",
    "Unexpected warning",
    "What should a learner do when an unfamiliar equipment warning appears?",
    "lab-rules",
    "class-rules",
    ["Pause equipment use and consult the facilitator"],
    [
      "Continue experimenting",
      "Pause equipment use and consult the facilitator",
      "Post personal details publicly",
    ],
  ),
];

const makeWorkspace = (
  course: PilotWorkspace["course"],
  sources: Source[],
  challenges: Challenge[],
): PilotWorkspace => ({
  marker: "FICTIONAL DEMONSTRATION DATA",
  fixtureSchemaVersion: 1,
  course,
  sources,
  challenges,
  acknowledgedLocalLimitations: false,
});

export const fixtures: Fixture[] = [
  {
    id: "digital-research-101-v1",
    name: "Digital Research 101",
    summary:
      "Online asynchronous example focused on research logistics and support.",
    workspace: makeWorkspace(
      {
        title: "Digital Research 101",
        code: "DR 101",
        section: "04",
        term: "Fall 2030",
        modality: "online-asynchronous",
        activityTitle: "Research Readiness Quest",
        missionLabel: "Source missions",
      },
      digitalSources,
      digitalChallenges,
    ),
  },
  {
    id: "community-technology-lab-v1",
    name: "Community Technology Lab",
    summary: "Hybrid example with sourced meeting and contingency information.",
    workspace: makeWorkspace(
      {
        title: "Community Technology Lab",
        code: "CTL 110",
        section: "B",
        term: "Spring 2031",
        modality: "hybrid",
        activityTitle: "Lab Launch Mission",
        missionLabel: "Lab missions",
      },
      labSources,
      labChallenges,
    ),
  },
];

export function workspaceFromFixture(id: string): PilotWorkspace {
  const fixture = fixtures.find((item) => item.id === id);
  if (!fixture) throw new Error("Unknown fictional example.");
  return clone(fixture.workspace);
}
