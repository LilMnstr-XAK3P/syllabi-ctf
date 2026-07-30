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
  kind: "fictional" | "owner-authorized";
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

const authorizedSource = (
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
  origin: "owner_authorized_syllabus",
});

const authorizedChallenge = ({
  id,
  type,
  title,
  prompt,
  sourceId,
  category,
  citationLabel,
  acceptedAnswers,
  choices = [],
  explanation,
  feedback,
  hints,
}: {
  id: string;
  type: ChallengeType;
  title: string;
  prompt: string;
  sourceId: string;
  category: Challenge["category"];
  citationLabel: string;
  acceptedAnswers: string[];
  choices?: string[];
  explanation: string;
  feedback: string;
  hints: string[];
}): Challenge => ({
  id,
  type,
  active: true,
  required: true,
  title,
  prompt,
  accessibleInstructions:
    type === "multiple-response"
      ? "Select every answer supported by the cited syllabus excerpt, then submit."
      : type === "multiple-choice" || type === "policy-scenario"
        ? "Select one answer supported by the cited syllabus excerpt, then submit."
        : "Enter one answer supported by the cited syllabus excerpt, then submit.",
  objective: `Locate and apply the cited ${category.replace("-", " ")} information.`,
  category,
  sourceId,
  citationLabel,
  choices,
  acceptedAnswers,
  caseSensitive: false,
  explanation,
  feedback,
  hints: hints.map((text, index) => ({
    id: `${id}-h${index + 1}`,
    text,
    cost: index === 0 ? 5 : 10,
  })),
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

const csec281Sources = [
  authorizedSource(
    "csec281-identity",
    "Course identity and meeting pattern",
    "course-identity",
    "CSEC 281 Ethical Hacking Essentials, Section 2201, Spring 2026 is a hybrid course. The section is scheduled Wednesdays from 9:30 a.m. to 12:20 p.m. in Room A2762. In-person attendance is required only on the specific dates listed in the syllabus schedule; other weeks may be completed online.",
  ),
  authorizedSource(
    "csec281-hardware",
    "Lab computer requirements",
    "class-rules",
    "A laptop or desktop computer is required; Chromebooks and tablets will not work. Minimum hardware includes a 64-bit quad-core processor, 16 GB RAM, and 150 GB free storage. The system must support virtualization, and the learner must be able to install software.",
  ),
  authorizedSource(
    "csec281-grading",
    "Formative and summative work",
    "grading",
    "Formative assignments are practice-focused and do not directly count toward the final grade, but may be required to unlock resubmissions, retakes, or second attempts on summative assessments. A summative retake or resubmission is not guaranteed and remains at the instructor's discretion.",
  ),
  authorizedSource(
    "csec281-support",
    "Canvas technical support",
    "institutional-support",
    "Distance learners who have trouble logging into a course, using course-site tools, or resolving another technical problem can contact the CSN Technology Help Desk. The syllabus lists this service as available 24 hours a day, 7 days a week.",
  ),
];

const csec281Challenges = [
  authorizedChallenge({
    id: "csec281-flag",
    type: "flag-code",
    title: "Launch coordinates",
    prompt: "Enter the scheduled classroom code for Section 2201.",
    sourceId: "csec281-identity",
    category: "course-identity",
    citationLabel:
      "CSEC 281 Spring 2026 syllabus, PDF page 3, Spring 2026 Schedule",
    acceptedAnswers: ["A2762", "Room A2762"],
    explanation: "The section schedule identifies Room A2762 as the classroom.",
    feedback:
      "Not yet. Recheck the room at the end of the Section 2201 schedule line.",
    hints: [
      "Find the Section 2201 line.",
      "Look for the room code after the building name.",
    ],
  }),
  authorizedChallenge({
    id: "csec281-short",
    type: "short-answer",
    title: "Restore Canvas access",
    prompt:
      "Which syllabus-named service handles Canvas login or course-tool problems?",
    sourceId: "csec281-support",
    category: "institutional-support",
    citationLabel:
      "CSEC 281 Spring 2026 syllabus, PDF page 16, Academic Resources - Canvas LMS",
    acceptedAnswers: [
      "CSN Technology Help Desk",
      "Technology Help Desk",
      "CSN Help Desk",
    ],
    explanation:
      "The Canvas LMS resource directs technical access problems to the CSN Technology Help Desk.",
    feedback:
      "Not yet. Use the name of the service listed for Canvas technical problems.",
    hints: ["Open Academic Resources.", "Find the Canvas LMS subsection."],
  }),
  authorizedChallenge({
    id: "csec281-choice",
    type: "multiple-choice",
    title: "Verify the section",
    prompt: "Which description matches this syllabus section?",
    sourceId: "csec281-identity",
    category: "course-identity",
    citationLabel: "CSEC 281 Spring 2026 syllabus, PDF pages 1, 3, and 11",
    choices: [
      "CSEC 281, Section 2201, hybrid, Spring 2026",
      "CSEC 281, Section 1002, asynchronous, Spring 2026",
      "CIT 217, Section 2201, hybrid, Spring 2026",
      "CSEC 281, Section 2201, fully in person every week",
    ],
    acceptedAnswers: ["CSEC 281, Section 2201, hybrid, Spring 2026"],
    explanation:
      "The cover and section schedule identify CSEC 281 Section 2201 as hybrid.",
    feedback:
      "Not yet. Compare the cover with the section-specific schedule line.",
    hints: [
      "Start with the course cover.",
      "Use the section-specific modality, not the general course options.",
    ],
  }),
  authorizedChallenge({
    id: "csec281-response",
    type: "multiple-response",
    title: "Build the lab station",
    prompt: "Select every stated minimum for the course computer.",
    sourceId: "csec281-hardware",
    category: "class-rules",
    citationLabel:
      "CSEC 281 Spring 2026 syllabus, PDF pages 6-7, Hardware/Software Requirements",
    choices: [
      "16 GB RAM",
      "150 GB free storage",
      "Virtualization support",
      "Laptop or desktop computer",
      "A Chromebook is sufficient",
      "8 GB RAM",
    ],
    acceptedAnswers: [
      "16 GB RAM",
      "150 GB free storage",
      "Virtualization support",
      "Laptop or desktop computer",
    ],
    explanation:
      "The syllabus lists all four selected requirements and explicitly excludes Chromebooks and tablets.",
    feedback:
      "Not yet. Combine the Hardware Minimums with the Important Notes.",
    hints: [
      "Find Hardware Minimums.",
      "Also read the virtualization note immediately below.",
    ],
  }),
  authorizedChallenge({
    id: "csec281-policy",
    type: "policy-scenario",
    title: "Unlock another attempt",
    prompt:
      "A learner wants a second attempt on a summative assessment but skipped the related formative work. What does the syllabus support?",
    sourceId: "csec281-grading",
    category: "grading",
    citationLabel:
      "CSEC 281 Spring 2026 syllabus, PDF page 7, Grade Determination",
    choices: [
      "Complete the related formative work and ask; another attempt is not guaranteed",
      "The second attempt unlocks automatically",
      "Skip ahead to the next summative assessment",
      "The formative work automatically replaces the summative grade",
    ],
    acceptedAnswers: [
      "Complete the related formative work and ask; another attempt is not guaranteed",
    ],
    explanation:
      "Formative completion may be required for another attempt, but the syllabus does not promise one.",
    feedback:
      "Not yet. Separate the prerequisite for consideration from a guaranteed outcome.",
    hints: [
      "Find the formative-versus-summative paragraph.",
      "Look for both 'required' and 'not guaranteed'.",
    ],
  }),
];

const cit173Sources = [
  authorizedSource(
    "cit173-identity",
    "Section delivery patterns",
    "modality",
    "CIT 173 Introduction to Linux has two Spring 2026 sections. Section 1002 is Web/Online, delivered asynchronously through Canvas with no required meetings. Section 2001 meets in person on Tuesdays from 9:30 a.m. to 12:20 p.m.",
  ),
  authorizedSource(
    "cit173-resources",
    "Linux learning resources",
    "institutional-support",
    "Linux Journey is a free online learning platform. Red Hat Academy courses RH104 and RH124 are provided by the instructor at no cost. Linux Basics for Hackers is listed as an additional recommended resource.",
  ),
  authorizedSource(
    "cit173-grading",
    "Starting grade interpretation",
    "grading",
    "All learners begin with a 0% overall score, which may initially appear as an F in Canvas. This is expected and does not by itself reflect performance. Scores increase as assignments, labs, and assessments are completed and graded in the proficiency-based model.",
  ),
  authorizedSource(
    "cit173-communication",
    "Routine message timing",
    "communication",
    "Routine messages are normally answered within two business days. The stated business days are Tuesday through Saturday. Messages received on Sunday or Monday are not monitored and are addressed in the next available business window.",
  ),
  authorizedSource(
    "cit173-support",
    "Brainfuse tutoring",
    "institutional-support",
    "Brainfuse offers free online tutoring, writing services, and homework assistance 24 hours a day, 7 days a week. Learners access it through GoCSN, Canvas, and the Brainfuse Online Tutoring link in a listed course.",
  ),
];

const cit173Challenges = [
  authorizedChallenge({
    id: "cit173-flag",
    type: "flag-code",
    title: "Always-available tutoring",
    prompt:
      "Enter the name of the free service offering online tutoring and homework assistance 24/7.",
    sourceId: "cit173-support",
    category: "institutional-support",
    citationLabel:
      "CIT 173 Spring 2026 syllabus, PDF page 13, Academic Resources - Brainfuse",
    acceptedAnswers: ["Brainfuse", "Brainfuse Online Tutoring"],
    explanation:
      "Brainfuse is the syllabus-listed 24/7 tutoring and homework-help option.",
    feedback:
      "Not yet. Find the resource described as free and available 24/7.",
    hints: ["Open Academic Resources.", "Look immediately after TutorChat."],
  }),
  authorizedChallenge({
    id: "cit173-short",
    type: "short-answer",
    title: "Free Linux platform",
    prompt: "Which free online learning platform is listed for this course?",
    sourceId: "cit173-resources",
    category: "institutional-support",
    citationLabel:
      "CIT 173 Spring 2026 syllabus, PDF page 4, Required Learning Resources",
    acceptedAnswers: ["Linux Journey"],
    explanation:
      "Linux Journey is identified as a free online learning platform.",
    feedback:
      "Not yet. Use the platform name at the top of Required Learning Resources.",
    hints: [
      "Find Textbooks & Technologies.",
      "Look for the words 'available for free'.",
    ],
  }),
  authorizedChallenge({
    id: "cit173-choice",
    type: "multiple-choice",
    title: "Interpret the starting grade",
    prompt:
      "Canvas initially shows 0% or F before much work is graded. What does this syllabus say that means?",
    sourceId: "cit173-grading",
    category: "grading",
    citationLabel:
      "CIT 173 Spring 2026 syllabus, PDF page 5, Grade Determination",
    choices: [
      "It is expected initially and the score rises as mastery is demonstrated",
      "The learner has already failed the course",
      "The score is a late-work penalty",
      "The score cannot improve",
    ],
    acceptedAnswers: [
      "It is expected initially and the score rises as mastery is demonstrated",
    ],
    explanation:
      "The proficiency-based model starts at zero and builds as required work is completed.",
    feedback:
      "Not yet. Read how the syllabus explains the initial Canvas display.",
    hints: [
      "Find Grade Determination.",
      "Look for the paragraph beginning 'All students begin'.",
    ],
  }),
  authorizedChallenge({
    id: "cit173-response",
    type: "multiple-response",
    title: "Compare the two sections",
    prompt: "Select every statement supported by the section schedule.",
    sourceId: "cit173-identity",
    category: "modality",
    citationLabel:
      "CIT 173 Spring 2026 syllabus, PDF page 3, Spring 2026 Schedule",
    choices: [
      "Section 1002 is asynchronous through Canvas",
      "Section 1002 has no required meetings",
      "Section 2001 meets Tuesdays from 9:30 a.m. to 12:20 p.m.",
      "Both sections meet on campus every Tuesday",
      "Section 2001 is asynchronous",
    ],
    acceptedAnswers: [
      "Section 1002 is asynchronous through Canvas",
      "Section 1002 has no required meetings",
      "Section 2001 meets Tuesdays from 9:30 a.m. to 12:20 p.m.",
    ],
    explanation:
      "The syllabus assigns distinct delivery patterns to Sections 1002 and 2001.",
    feedback:
      "Not yet. Read both section lines and avoid applying one section's format to the other.",
    hints: [
      "Find Spring 2026 Schedule.",
      "Compare the 1002 and 2001 lines separately.",
    ],
  }),
  authorizedChallenge({
    id: "cit173-policy",
    type: "policy-scenario",
    title: "Time a routine message",
    prompt:
      "A learner sends a routine course question on Sunday. Which expectation is supported?",
    sourceId: "cit173-communication",
    category: "communication",
    citationLabel:
      "CIT 173 Spring 2026 syllabus, PDF page 7, Mutual Responsibilities",
    choices: [
      "It will be addressed in the next available business window",
      "Expect an immediate Sunday reply",
      "Send repeated messages after hours",
      "Wait until the assignment deadline has passed before asking",
    ],
    acceptedAnswers: [
      "It will be addressed in the next available business window",
    ],
    explanation:
      "Sunday and Monday messages are not monitored and wait for the next stated business window.",
    feedback:
      "Not yet. Identify the stated business days and the two excluded days.",
    hints: [
      "Find Instructor Responsibilities.",
      "Search for 'Sunday' and 'Monday'.",
    ],
  }),
];

const csco230bSources = [
  authorizedSource(
    "csco230b-hardware",
    "Course computer requirements",
    "class-rules",
    "A laptop or desktop computer is required; Chromebooks and tablets will not work. Minimum hardware includes a 64-bit quad-core processor, 16 GB RAM, and 150 GB free storage. The system must support virtualization, and the learner must be able to install software.",
  ),
  authorizedSource(
    "csco230b-resources",
    "Course platforms",
    "institutional-support",
    "The Cisco Networking Academy CyberSecOps course is free and its access link is supplied in the course shell. A National Cyber League game access code is a required purchase. MeasureUp is an additional resource supplied after week 8.",
  ),
  authorizedSource(
    "csco230b-grading",
    "Formative recovery path",
    "grading",
    "Formative work may be required to unlock a resubmission, retake, or second attempt on a summative assessment. Another attempt is not guaranteed and is considered at the instructor's discretion.",
  ),
  authorizedSource(
    "csco230b-schedule",
    "Week 14 analysis work",
    "schedule",
    "Week 14 covers Module 27, Working with Network Security Data. Activities include data conversion, regular expressions, PCAP analysis, malware analysis, and host investigation.",
  ),
  authorizedSource(
    "csco230b-support",
    "Canvas technical support",
    "institutional-support",
    "Distance learners who have trouble logging into a course, using course-site tools, or resolving another technical problem can contact the CSN Technology Help Desk. The syllabus lists this service as available 24 hours a day, 7 days a week.",
  ),
];

const csco230bChallenges = [
  authorizedChallenge({
    id: "csco230b-flag",
    type: "flag-code",
    title: "Restore Canvas access",
    prompt:
      "Enter the name of the service for Canvas login or course-tool problems.",
    sourceId: "csco230b-support",
    category: "institutional-support",
    citationLabel:
      "CSCO 230B Spring 2026 syllabus, PDF page 17, Academic Resources - Canvas LMS",
    acceptedAnswers: [
      "CSN Technology Help Desk",
      "Technology Help Desk",
      "CSN Help Desk",
    ],
    explanation:
      "The Canvas LMS resource directs technical problems to the CSN Technology Help Desk.",
    feedback:
      "Not yet. Use the service named in the Canvas LMS support paragraph.",
    hints: ["Open Academic Resources.", "Find the Canvas LMS subsection."],
  }),
  authorizedChallenge({
    id: "csco230b-short",
    type: "short-answer",
    title: "Free course platform",
    prompt:
      "Which free course platform is accessed through a link in the course shell?",
    sourceId: "csco230b-resources",
    category: "institutional-support",
    citationLabel:
      "CSCO 230B Spring 2026 syllabus, PDF page 5, Required Learning Resources",
    acceptedAnswers: [
      "Cisco Networking Academy CyberSecOps",
      "Cisco Networking Academy",
      "NetAcad",
      "CyberSecOps",
    ],
    explanation:
      "The syllabus identifies the Cisco Networking Academy CyberSecOps course as free.",
    feedback:
      "Not yet. Distinguish the free course platform from the required NCL purchase.",
    hints: ["Find Textbooks & Technologies.", "Look for the item marked FREE."],
  }),
  authorizedChallenge({
    id: "csco230b-choice",
    type: "multiple-choice",
    title: "Locate the analysis week",
    prompt:
      "Which week includes data conversion, regex, PCAP analysis, malware, and host investigation?",
    sourceId: "csco230b-schedule",
    category: "schedule",
    citationLabel:
      "CSCO 230B Spring 2026 syllabus, PDF page 9, Tentative Schedule",
    choices: ["Week 3", "Week 9", "Week 14", "Week 16"],
    acceptedAnswers: ["Week 14"],
    explanation:
      "Those Module 27 activities appear in the Week 14 schedule row.",
    feedback: "Not yet. Search the schedule for PCAP Analysis.",
    hints: [
      "Find Module 27.",
      "Read the week number at the start of that row.",
    ],
  }),
  authorizedChallenge({
    id: "csco230b-response",
    type: "multiple-response",
    title: "Build the SOC workstation",
    prompt: "Select every stated minimum for the course computer.",
    sourceId: "csco230b-hardware",
    category: "class-rules",
    citationLabel:
      "CSCO 230B Spring 2026 syllabus, PDF pages 6-7, Hardware/Software Requirements",
    choices: [
      "16 GB RAM",
      "150 GB free storage",
      "Virtualization support",
      "Ability to install software",
      "A Chromebook is sufficient",
      "8 GB RAM",
    ],
    acceptedAnswers: [
      "16 GB RAM",
      "150 GB free storage",
      "Virtualization support",
      "Ability to install software",
    ],
    explanation:
      "The listed minimums support virtual machines and the required course tools.",
    feedback: "Not yet. Combine Hardware Minimums with the Important Notes.",
    hints: [
      "Find Hardware Minimums.",
      "Also read the virtualization and software-installation notes.",
    ],
  }),
  authorizedChallenge({
    id: "csco230b-policy",
    type: "policy-scenario",
    title: "Recover an assessment attempt",
    prompt:
      "A learner wants a retake but has not completed the related formative practice. What is the supported next step?",
    sourceId: "csco230b-grading",
    category: "grading",
    citationLabel:
      "CSCO 230B Spring 2026 syllabus, PDF page 7, Grade Determination",
    choices: [
      "Complete the formative work and ask; a retake is not guaranteed",
      "The retake unlocks automatically",
      "Skip the locked work",
      "Create a new course-platform account",
    ],
    acceptedAnswers: [
      "Complete the formative work and ask; a retake is not guaranteed",
    ],
    explanation:
      "Formative completion may be required before another attempt is considered, but it remains discretionary.",
    feedback:
      "Not yet. Separate eligibility for consideration from a guaranteed retake.",
    hints: [
      "Find Grade Determination.",
      "Look for both 'formative' and 'not guaranteed'.",
    ],
  }),
];

const cit217Sources = [
  authorizedSource(
    "cit217-identity",
    "Course identity and meeting pattern",
    "course-identity",
    "CIT 217 Security+, Section 2201, Spring 2026 is a hybrid course scheduled Thursdays from 9:30 a.m. to 12:20 p.m. In-person attendance is required only on the specific dates listed in the syllabus schedule; other weeks may be completed online.",
  ),
  authorizedSource(
    "cit217-resources",
    "Required learning resources",
    "institutional-support",
    "To begin the required zyBooks subscription for the zyLabs Security+ course, open a zyBooks assignment link from the learning management system, then subscribe. Do not begin by creating a new account directly on the zyBooks website. A National Cyber League game access code is also required.",
  ),
  authorizedSource(
    "cit217-hardware",
    "Course computer requirements",
    "class-rules",
    "A laptop or desktop computer is required; Chromebooks and tablets will not work. Minimum hardware includes a 64-bit quad-core processor, 16 GB RAM, and 150 GB free storage. The system must support virtualization, and the learner must be able to install software.",
  ),
  authorizedSource(
    "cit217-grading",
    "Passing threshold",
    "grading",
    "The passing grade is C. A final course percentage of 70% or more is required to pass.",
  ),
  authorizedSource(
    "cit217-late",
    "Deadline problem response",
    "class-rules",
    "If an extenuating circumstance may affect a deadline, communicate with the instructor in advance or as soon as possible. Makeup exams and late submissions are not guaranteed, approval remains at the instructor's discretion, and no extension continues beyond the final course week.",
  ),
  authorizedSource(
    "cit217-support",
    "Canvas technical support",
    "institutional-support",
    "Distance learners who have trouble logging into a course, using course-site tools, or resolving another technical problem can contact the CSN Technology Help Desk. The syllabus lists this service as available 24 hours a day, 7 days a week.",
  ),
];

const cit217Challenges = [
  authorizedChallenge({
    id: "cit217-flag",
    type: "flag-code",
    title: "Restore Canvas access",
    prompt:
      "Enter the name of the service for Canvas login or course-tool problems.",
    sourceId: "cit217-support",
    category: "institutional-support",
    citationLabel:
      "CIT 217 Spring 2026 syllabus, PDF page 18, Academic Resources - Canvas LMS",
    acceptedAnswers: [
      "CSN Technology Help Desk",
      "Technology Help Desk",
      "CSN Help Desk",
    ],
    explanation:
      "The Canvas LMS resource directs technical problems to the CSN Technology Help Desk.",
    feedback:
      "Not yet. Use the service named in the Canvas LMS support paragraph.",
    hints: ["Open Academic Resources.", "Find the Canvas LMS subsection."],
  }),
  authorizedChallenge({
    id: "cit217-short",
    type: "short-answer",
    title: "Passing threshold",
    prompt: "What minimum percentage is required to pass the course?",
    sourceId: "cit217-grading",
    category: "grading",
    citationLabel:
      "CIT 217 Spring 2026 syllabus, PDF page 7, Grade Determination",
    acceptedAnswers: ["70%", "70 percent", "70"],
    explanation:
      "The syllabus states that 70% or more is required for the passing grade of C.",
    feedback: "Not yet. Find the sentence defining the passing grade.",
    hints: [
      "Open Grade Determination.",
      "Look immediately before the grading scale.",
    ],
  }),
  authorizedChallenge({
    id: "cit217-choice",
    type: "multiple-choice",
    title: "Open zyBooks correctly",
    prompt:
      "What is the syllabus-supported way to start the required zyBooks subscription?",
    sourceId: "cit217-resources",
    category: "institutional-support",
    citationLabel:
      "CIT 217 Spring 2026 syllabus, PDF page 5, Required Learning Resources",
    choices: [
      "Open a zyBooks assignment link from the learning management system, then subscribe",
      "Create a new account directly on the zyBooks website first",
      "Use the NCL access code as the zyBooks code",
      "Wait for the optional MeasureUp resource",
    ],
    acceptedAnswers: [
      "Open a zyBooks assignment link from the learning management system, then subscribe",
    ],
    explanation:
      "The syllabus explicitly directs learners to begin from the LMS assignment link.",
    feedback:
      "Not yet. Follow the numbered access steps under the required Security+ resource.",
    hints: [
      "Find Required Learning Resources.",
      "Read step 1 before the word Subscribe.",
    ],
  }),
  authorizedChallenge({
    id: "cit217-response",
    type: "multiple-response",
    title: "Check the lab machine",
    prompt: "Select every stated minimum for the course computer.",
    sourceId: "cit217-hardware",
    category: "class-rules",
    citationLabel:
      "CIT 217 Spring 2026 syllabus, PDF pages 6-7, Hardware/Software Requirements",
    choices: [
      "16 GB RAM",
      "150 GB free storage",
      "Virtualization support",
      "Ability to install software",
      "A Chromebook is sufficient",
      "8 GB RAM",
    ],
    acceptedAnswers: [
      "16 GB RAM",
      "150 GB free storage",
      "Virtualization support",
      "Ability to install software",
    ],
    explanation:
      "The listed minimums support virtual machines and the required course tools.",
    feedback: "Not yet. Combine Hardware Minimums with the Important Notes.",
    hints: [
      "Find Hardware Minimums.",
      "Also read the virtualization and software-installation notes.",
    ],
  }),
  authorizedChallenge({
    id: "cit217-policy",
    type: "policy-scenario",
    title: "Respond before a deadline problem grows",
    prompt:
      "A learner learns that an extenuating circumstance may affect a deadline. What action best follows the syllabus?",
    sourceId: "cit217-late",
    category: "class-rules",
    citationLabel:
      "CIT 217 Spring 2026 syllabus, PDF pages 12-13, Late Work Policy",
    choices: [
      "Communicate in advance or as soon as possible; approval is not guaranteed",
      "Assume a makeup exam is automatic",
      "Wait until after the final course week",
      "Ask another learner to complete the work",
    ],
    acceptedAnswers: [
      "Communicate in advance or as soon as possible; approval is not guaranteed",
    ],
    explanation:
      "The policy emphasizes prompt communication while keeping exceptions discretionary.",
    feedback:
      "Not yet. Find the action required before the policy describes possible exceptions.",
    hints: [
      "Read the final part of Late Work Policy.",
      "Look for 'in advance or as soon as possible'.",
    ],
  }),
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

const makeAuthorizedWorkspace = (
  course: PilotWorkspace["course"],
  sources: Source[],
  challenges: Challenge[],
): PilotWorkspace => ({
  marker: "OWNER-AUTHORIZED SYLLABUS EXCERPTS",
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
    kind: "fictional",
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
    kind: "fictional",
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
  {
    id: "csec-281-spring-2026-v1",
    name: "CSEC 281 - Ethical Hacking Essentials",
    summary:
      "Owner-authorized Spring 2026 syllabus excerpts covering course identity, lab readiness, grading, and support.",
    kind: "owner-authorized",
    workspace: makeAuthorizedWorkspace(
      {
        title: "Ethical Hacking Essentials",
        code: "CSEC 281",
        section: "2201",
        term: "Spring 2026",
        modality: "hybrid",
        activityTitle: "Ethical Hacking Launch Quest",
        missionLabel: "Launch missions",
      },
      csec281Sources,
      csec281Challenges,
    ),
  },
  {
    id: "cit-173-spring-2026-v1",
    name: "CIT 173 - Introduction to Linux",
    summary:
      "Owner-authorized Spring 2026 syllabus excerpts covering section formats, resources, grading, and communication.",
    kind: "owner-authorized",
    workspace: makeAuthorizedWorkspace(
      {
        title: "Introduction to Linux",
        code: "CIT 173",
        section: "1002",
        term: "Spring 2026",
        modality: "online-asynchronous",
        activityTitle: "Linux Readiness Quest",
        missionLabel: "Linux missions",
      },
      cit173Sources,
      cit173Challenges,
    ),
  },
  {
    id: "csco-230b-spring-2026-v1",
    name: "CSCO 230B - Security Operations Center Fundamentals",
    summary:
      "Owner-authorized Spring 2026 syllabus excerpts covering asynchronous delivery, course platforms, analysis work, and support.",
    kind: "owner-authorized",
    workspace: makeAuthorizedWorkspace(
      {
        title: "Security Operations Center Fundamentals",
        code: "CSCO 230B",
        section: "1002",
        term: "Spring 2026",
        modality: "online-asynchronous",
        activityTitle: "SOC Analyst Orientation Quest",
        missionLabel: "SOC missions",
      },
      csco230bSources,
      csco230bChallenges,
    ),
  },
  {
    id: "cit-217-spring-2026-v1",
    name: "CIT 217 - Security+",
    summary:
      "Owner-authorized Spring 2026 syllabus excerpts covering required resources, computer readiness, grading, deadlines, and support.",
    kind: "owner-authorized",
    workspace: makeAuthorizedWorkspace(
      {
        title: "Security+",
        code: "CIT 217",
        section: "2201",
        term: "Spring 2026",
        modality: "hybrid",
        activityTitle: "Security+ Readiness Quest",
        missionLabel: "Security missions",
      },
      cit217Sources,
      cit217Challenges,
    ),
  },
];

export function workspaceFromFixture(id: string): PilotWorkspace {
  const fixture = fixtures.find((item) => item.id === id);
  if (!fixture) throw new Error("Unknown example.");
  return clone(fixture.workspace);
}
