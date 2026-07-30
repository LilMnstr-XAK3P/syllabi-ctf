import { type FormEvent, useMemo, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { featureConfig } from "../app/feature-config";
import { usePilot } from "../app/pilot-context";
import {
  ErrorSummary,
  EvaluatorNav,
  Field,
  Notice,
  PILOT_NOTICE,
  RouteHeading,
} from "../components";
import type { Challenge, ChallengeType, PilotWorkspace } from "../domain/types";
import {
  checkReadiness,
  normalizeChallengeForType,
} from "../domain/validation";
import { localId, normalizeText } from "../domain/utils";

export function EvaluatorFrame({ children }: { children: React.ReactNode }) {
  return (
    <main id="main" className="page wide">
      <p className="eyebrow">
        Faculty evaluator view · browser-local demonstration
      </p>
      <EvaluatorNav />
      {children}
    </main>
  );
}

export function WorkspaceRoute() {
  const { envelope, updateWorkspace } = usePilot();
  if (!envelope) return <Navigate to="/examples" replace />;
  return (
    <WorkspaceEditor
      key={envelope.fixtureId}
      initialCourse={envelope.workspace.course}
      marker={envelope.workspace.marker}
      updateWorkspace={updateWorkspace}
    />
  );
}

function WorkspaceEditor({
  initialCourse,
  marker,
  updateWorkspace,
}: {
  initialCourse: PilotWorkspace["course"];
  marker: PilotWorkspace["marker"];
  updateWorkspace: (
    change: (workspace: PilotWorkspace) => void,
  ) => Promise<void>;
}) {
  const [course, setCourse] = useState(() => structuredClone(initialCourse));
  const update = (field: keyof typeof course, value: string) => {
    const limited = value.slice(0, 120);
    setCourse((current) => ({ ...current, [field]: limited }));
    void updateWorkspace((workspace) => {
      (workspace.course as unknown as Record<string, string>)[field] = limited;
    }).catch(() => undefined);
  };
  return (
    <EvaluatorFrame>
      <RouteHeading>Course and activity setup</RouteHeading>
      <Notice tone="warning">{PILOT_NOTICE}</Notice>
      <p className="fixture-marker">{marker}</p>
      <form className="form-grid" onSubmit={(event) => event.preventDefault()}>
        {(
          [
            ["title", "Course title"],
            ["code", "Course code"],
            ["section", "Section"],
            ["term", "Term"],
            ["activityTitle", "Activity title"],
            ["missionLabel", "Mission label"],
          ] as const
        ).map(([field, label]) => (
          <Field key={field} id={field} label={label}>
            <input
              id={field}
              value={course[field]}
              maxLength={120}
              onChange={(event) => update(field, event.target.value)}
            />
          </Field>
        ))}
        <Field id="modality" label="Modality">
          <select
            id="modality"
            value={course.modality}
            onChange={(event) => update("modality", event.target.value)}
          >
            <option value="online-asynchronous">Online asynchronous</option>
            <option value="in-person">In person</option>
            <option value="hybrid">Hybrid</option>
          </select>
        </Field>
      </form>
      <div className="actions">
        <Link className="button" to="/workspace/sources">
          Review sources
        </Link>
      </div>
    </EvaluatorFrame>
  );
}

export function SourcesRoute() {
  const { envelope, updateWorkspace } = usePilot();
  if (!envelope) return <Navigate to="/examples" replace />;
  return (
    <SourcesEditor
      key={envelope.fixtureId}
      workspace={envelope.workspace}
      updateWorkspace={updateWorkspace}
    />
  );
}

function SourcesEditor({
  workspace,
  updateWorkspace,
}: {
  workspace: PilotWorkspace;
  updateWorkspace: (
    change: (workspace: PilotWorkspace) => void,
  ) => Promise<void>;
}) {
  const [excerpts, setExcerpts] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      workspace.sources.map((source) => [source.id, source.excerpt]),
    ),
  );
  return (
    <EvaluatorFrame>
      <RouteHeading>Review source excerpts</RouteHeading>
      <p>
        Edit only the supplied demonstration excerpts. Changes stay in this
        browser profile.
      </p>
      {!featureConfig.allowLocalSyllabusPaste && (
        <Notice>Local syllabus paste is not included in this release.</Notice>
      )}
      <div className="stack">
        {workspace.sources.map((source) => (
          <section className="card" key={source.id}>
            <h2>{source.label}</h2>
            <p className="meta">
              {source.category.replace("-", " ")} ·{" "}
              {source.origin === "fictional_fixture"
                ? "fictional fixture"
                : "owner-authorized syllabus"}
            </p>
            <Field
              id={`source-${source.id}`}
              label={`Excerpt: ${source.label}`}
            >
              <textarea
                id={`source-${source.id}`}
                maxLength={1200}
                rows={4}
                value={excerpts[source.id] ?? ""}
                onChange={(event) => {
                  const excerpt = event.currentTarget.value.slice(0, 1200);
                  setExcerpts((current) => ({
                    ...current,
                    [source.id]: excerpt,
                  }));
                  void updateWorkspace((workspace) => {
                    workspace.sources.find(
                      (item) => item.id === source.id,
                    )!.excerpt = excerpt;
                  }).catch(() => undefined);
                }}
              />
            </Field>
            <label className="check">
              <input
                type="checkbox"
                checked={source.reviewed}
                onChange={(event) => {
                  const reviewed = event.currentTarget.checked;
                  void updateWorkspace((workspace) => {
                    workspace.sources.find(
                      (item) => item.id === source.id,
                    )!.reviewed = reviewed;
                  }).catch(() => undefined);
                }}
              />
              I reviewed this source excerpt
            </label>
          </section>
        ))}
      </div>
      <div className="actions">
        <Link className="button" to="/workspace/challenges">
          Review challenges
        </Link>
      </div>
    </EvaluatorFrame>
  );
}

const typeLabels: Record<ChallengeType, string> = {
  "flag-code": "Flag / code",
  "short-answer": "Short answer",
  "multiple-choice": "Multiple choice",
  "multiple-response": "Multiple response",
  "policy-scenario": "Policy scenario",
};

const blankChallenge = (
  type: ChallengeType,
  workspace: PilotWorkspace,
): Challenge => ({
  id: localId("challenge"),
  type,
  active: true,
  required: true,
  title: `New ${typeLabels[type]}`,
  prompt: "",
  accessibleInstructions:
    type === "multiple-response"
      ? "Select every supported answer, then submit."
      : "Enter or select one answer, then submit.",
  objective: "",
  category: "course-identity",
  sourceId: workspace.sources[0]?.id ?? "",
  citationLabel: "",
  choices:
    type === "multiple-choice" ||
    type === "multiple-response" ||
    type === "policy-scenario"
      ? ["Option one", "Option two"]
      : [],
  acceptedAnswers: [],
  caseSensitive: false,
  explanation: "",
  feedback: "",
  hints: [],
  maxAttempts: 3,
  points: 100,
  wrongAttemptCost: 10,
});

export function ChallengesRoute() {
  const { envelope, updateWorkspace } = usePilot();
  const [newType, setNewType] = useState<ChallengeType>("flag-code");
  const navigate = useNavigate();
  if (!envelope) return <Navigate to="/examples" replace />;
  const move = (id: string, delta: number) =>
    void updateWorkspace((workspace) => {
      const index = workspace.challenges.findIndex((item) => item.id === id);
      const destination = index + delta;
      if (
        index < 0 ||
        destination < 0 ||
        destination >= workspace.challenges.length
      )
        return;
      const [item] = workspace.challenges.splice(index, 1);
      workspace.challenges.splice(destination, 0, item!);
    }).catch(() => undefined);
  return (
    <EvaluatorFrame>
      <RouteHeading>Challenge authoring</RouteHeading>
      <p>All challenge controls below update the browser-local draft.</p>
      <div className="add-row">
        <Field id="new-type" label="Challenge type">
          <select
            id="new-type"
            value={newType}
            onChange={(event) =>
              setNewType(event.target.value as ChallengeType)
            }
          >
            {Object.entries(typeLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>
        <button
          onClick={() => {
            const created = blankChallenge(newType, envelope.workspace);
            void updateWorkspace((workspace) =>
              workspace.challenges.push(created),
            )
              .then(() => navigate(`/workspace/challenges/${created.id}`))
              .catch(() => undefined);
          }}
        >
          Add challenge
        </button>
      </div>
      <ol className="challenge-list">
        {envelope.workspace.challenges.map((challenge, index) => (
          <li className="card" key={challenge.id}>
            <div>
              <h2>
                <Link to={`/workspace/challenges/${challenge.id}`}>
                  {challenge.title}
                </Link>
              </h2>
              <p>
                {typeLabels[challenge.type]} ·{" "}
                {challenge.required ? "Required" : "Optional"} ·{" "}
                {challenge.active ? "Active" : "Inactive"}
              </p>
            </div>
            <div className="row-actions">
              <button
                aria-label={`Move ${challenge.title} up`}
                disabled={index === 0}
                onClick={() => move(challenge.id, -1)}
              >
                Move up
              </button>
              <button
                aria-label={`Move ${challenge.title} down`}
                disabled={index === envelope.workspace.challenges.length - 1}
                onClick={() => move(challenge.id, 1)}
              >
                Move down
              </button>
              <button
                onClick={() =>
                  void updateWorkspace((workspace) => {
                    const original = workspace.challenges.find(
                      (item) => item.id === challenge.id,
                    )!;
                    workspace.challenges.splice(index + 1, 0, {
                      ...structuredClone(original),
                      id: localId("challenge"),
                      title: `${original.title} copy`,
                    });
                  }).catch(() => undefined)
                }
              >
                Duplicate
              </button>
              <button
                onClick={() =>
                  void updateWorkspace((workspace) => {
                    workspace.challenges.find(
                      (item) => item.id === challenge.id,
                    )!.active = !challenge.active;
                  }).catch(() => undefined)
                }
              >
                {challenge.active ? "Deactivate" : "Activate"}
              </button>
              <button
                className="danger"
                onClick={() => {
                  if (
                    window.confirm(
                      `Delete “${challenge.title}”? This cannot be undone.`,
                    )
                  ) {
                    void updateWorkspace((workspace) => {
                      workspace.challenges = workspace.challenges.filter(
                        (item) => item.id !== challenge.id,
                      );
                    }).catch(() => undefined);
                  }
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ol>
      <div className="actions">
        <Link className="button" to="/workspace/readiness">
          Check readiness
        </Link>
      </div>
    </EvaluatorFrame>
  );
}

export function ChallengeEditorRoute() {
  const { challengeId } = useParams();
  const { envelope, updateWorkspace } = usePilot();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState<string>();
  const challenge = envelope?.workspace.challenges.find(
    (item) => item.id === challengeId,
  );
  const [draft, setDraft] = useState<Challenge | undefined>(
    challenge ? structuredClone(challenge) : undefined,
  );
  if (!envelope) return <Navigate to="/examples" replace />;
  if (!challenge || !draft)
    return <Navigate to="/workspace/challenges" replace />;
  const isChoice = [
    "multiple-choice",
    "multiple-response",
    "policy-scenario",
  ].includes(draft.type);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const safe = structuredClone(draft);
    safe.title = normalizeText(safe.title, 120);
    safe.prompt = safe.prompt.slice(0, 600);
    setSaveError(undefined);
    void updateWorkspace((workspace) => {
      const index = workspace.challenges.findIndex(
        (item) => item.id === safe.id,
      );
      workspace.challenges[index] = safe;
    })
      .then(() => {
        setSaved(true);
        window.setTimeout(() => setSaved(false), 2000);
      })
      .catch((error: unknown) => {
        setSaved(false);
        setSaveError(
          error instanceof Error
            ? error.message
            : "The challenge could not be saved.",
        );
      });
  };
  const text = (field: keyof Challenge, value: string) =>
    setDraft({ ...draft, [field]: value });
  return (
    <EvaluatorFrame>
      <RouteHeading>Edit {draft.title}</RouteHeading>
      <p>
        <Link to="/workspace/challenges">← Back to challenge list</Link>
      </p>
      {saved && (
        <Notice tone="success">Challenge saved in this browser.</Notice>
      )}
      {saveError && (
        <ErrorSummary title="Challenge was not saved">
          <p>{saveError}</p>
          <p>
            Your edits remain in this form. Resolve the storage issue and try
            again.
          </p>
        </ErrorSummary>
      )}
      <form onSubmit={submit}>
        <div className="form-grid">
          <Field id="edit-title" label="Title">
            <input
              id="edit-title"
              required
              maxLength={120}
              value={draft.title}
              onChange={(event) => text("title", event.target.value)}
            />
          </Field>
          <Field id="edit-type" label="Response type">
            <select
              id="edit-type"
              value={draft.type}
              onChange={(event) =>
                setDraft(
                  normalizeChallengeForType(
                    draft,
                    event.target.value as ChallengeType,
                  ),
                )
              }
            >
              {Object.entries(typeLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </Field>
          <Field id="edit-prompt" label="Prompt">
            <textarea
              id="edit-prompt"
              required
              rows={4}
              maxLength={600}
              value={draft.prompt}
              onChange={(event) => text("prompt", event.target.value)}
            />
          </Field>
          <Field id="edit-instructions" label="Accessible instructions">
            <textarea
              id="edit-instructions"
              required
              rows={3}
              value={draft.accessibleInstructions}
              onChange={(event) =>
                text("accessibleInstructions", event.target.value)
              }
            />
          </Field>
          <Field id="edit-objective" label="Learning objective">
            <input
              id="edit-objective"
              required
              value={draft.objective}
              onChange={(event) => text("objective", event.target.value)}
            />
          </Field>
          <Field id="edit-category" label="Taxonomy category">
            <select
              id="edit-category"
              value={draft.category}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  category: event.target.value as Challenge["category"],
                })
              }
            >
              {envelope.workspace.sources.map((item) => (
                <option key={item.category} value={item.category}>
                  {item.category.replace("-", " ")}
                </option>
              ))}
            </select>
          </Field>
          <Field id="edit-source" label="Source excerpt">
            <select
              id="edit-source"
              value={draft.sourceId}
              onChange={(event) => text("sourceId", event.target.value)}
            >
              {envelope.workspace.sources.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </Field>
          <Field id="edit-citation" label="Citation label">
            <input
              id="edit-citation"
              required
              value={draft.citationLabel}
              onChange={(event) => text("citationLabel", event.target.value)}
            />
          </Field>
          {isChoice && (
            <Field
              id="edit-choices"
              label="Choices"
              hint="One choice per line."
            >
              <textarea
                id="edit-choices"
                aria-describedby="edit-choices-hint"
                rows={5}
                value={draft.choices.join("\n")}
                onChange={(event) =>
                  setDraft({
                    ...draft,
                    choices: event.target.value.split("\n").slice(0, 8),
                  })
                }
              />
            </Field>
          )}
          <Field
            id="edit-answers"
            label="Accepted answers"
            hint="One accepted answer per line. For multiple response, list every required selection."
          >
            <textarea
              id="edit-answers"
              aria-describedby="edit-answers-hint"
              required
              rows={5}
              value={draft.acceptedAnswers.join("\n")}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  acceptedAnswers: event.target.value.split("\n").slice(0, 12),
                })
              }
            />
          </Field>
          <Field id="edit-feedback" label="Supportive retry feedback">
            <textarea
              id="edit-feedback"
              required
              rows={3}
              value={draft.feedback}
              onChange={(event) => text("feedback", event.target.value)}
            />
          </Field>
          <Field id="edit-explanation" label="Correct-answer explanation">
            <textarea
              id="edit-explanation"
              required
              rows={3}
              value={draft.explanation}
              onChange={(event) => text("explanation", event.target.value)}
            />
          </Field>
          <Field
            id="edit-hints"
            label="Hints"
            hint="One source-grounded hint per line; each costs 5 points."
          >
            <textarea
              id="edit-hints"
              aria-describedby="edit-hints-hint"
              rows={4}
              value={draft.hints.map((hint) => hint.text).join("\n")}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  hints: event.target.value
                    .split("\n")
                    .filter(Boolean)
                    .slice(0, 3)
                    .map((hint, index) => ({
                      id: `${draft.id}-hint-${index}`,
                      text: hint,
                      cost: 5,
                    })),
                })
              }
            />
          </Field>
          <Field id="edit-points" label="Base points">
            <input
              id="edit-points"
              type="number"
              min="1"
              max="1000"
              value={draft.points}
              onChange={(event) =>
                setDraft({ ...draft, points: Number(event.target.value) })
              }
            />
          </Field>
          <Field id="edit-attempts" label="Attempts before mastery retry">
            <input
              id="edit-attempts"
              type="number"
              min="1"
              max="10"
              value={draft.maxAttempts}
              onChange={(event) =>
                setDraft({ ...draft, maxAttempts: Number(event.target.value) })
              }
            />
          </Field>
          <Field id="edit-wrong-cost" label="Wrong-attempt cost">
            <input
              id="edit-wrong-cost"
              type="number"
              min="0"
              max={draft.points}
              value={draft.wrongAttemptCost}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  wrongAttemptCost: Number(event.target.value),
                })
              }
            />
          </Field>
        </div>
        <div className="checks">
          <label className="check">
            <input
              type="checkbox"
              checked={draft.active}
              onChange={(event) =>
                setDraft({ ...draft, active: event.target.checked })
              }
            />{" "}
            Active
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={draft.required}
              onChange={(event) =>
                setDraft({ ...draft, required: event.target.checked })
              }
            />{" "}
            Required for completion
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={draft.caseSensitive}
              onChange={(event) =>
                setDraft({ ...draft, caseSensitive: event.target.checked })
              }
            />{" "}
            Answers are case-sensitive
          </label>
        </div>
        <div className="actions">
          <button type="submit">Save challenge</button>
          <button
            type="button"
            className="secondary"
            onClick={() => navigate("/workspace/challenges")}
          >
            Cancel
          </button>
        </div>
      </form>
    </EvaluatorFrame>
  );
}

export function ReadinessRoute() {
  const { envelope, updateWorkspace, freeze } = usePilot();
  const navigate = useNavigate();
  const [working, setWorking] = useState(false);
  const issues = useMemo(
    () => (envelope ? checkReadiness(envelope.workspace) : []),
    [envelope],
  );
  if (!envelope) return <Navigate to="/examples" replace />;
  return (
    <EvaluatorFrame>
      <RouteHeading>Readiness and frozen student preview</RouteHeading>
      <p>
        Readiness checks grounding, source review, answer rules, feedback,
        accessibility instructions, and pilot scope.
      </p>
      <label className="check acknowledgement">
        <input
          type="checkbox"
          checked={envelope.workspace.acknowledgedLocalLimitations}
          onChange={(event) => {
            const acknowledged = event.currentTarget.checked;
            void updateWorkspace((workspace) => {
              workspace.acknowledgedLocalLimitations = acknowledged;
            }).catch(() => undefined);
          }}
        />
        I understand this snapshot and its browser-calculated results are local,
        editable with browser tools, and not authoritative.
      </label>
      {issues.length > 0 ? (
        <ErrorSummary
          title={`${issues.length} readiness blocker${issues.length === 1 ? "" : "s"}`}
        >
          <ul>
            {issues.map((issue, index) => (
              <li key={`${issue.code}-${index}`}>
                <a href={issue.href}>{issue.message}</a>
              </li>
            ))}
          </ul>
        </ErrorSummary>
      ) : (
        <Notice tone="success">
          Ready to freeze a browser-local student preview.
        </Notice>
      )}
      {envelope.frozenPreview && (
        <section className="card">
          <h2>Current frozen preview</h2>
          <p>
            Version {envelope.frozenPreview.version}, created{" "}
            {new Date(envelope.frozenPreview.createdAt).toLocaleString()}.
          </p>
          <p>
            Draft edits do not alter this snapshot until you freeze a new
            version.
          </p>
          <Link className="button secondary" to="/preview/welcome">
            {envelope.attempt
              ? "Resume local preview (same browser)"
              : "Open student preview"}
          </Link>
        </section>
      )}
      <div className="actions">
        <button
          disabled={issues.length > 0 || working}
          onClick={() => {
            if (
              envelope.attempt &&
              !window.confirm(
                "Freezing a new version discards the existing local preview attempt. Continue?",
              )
            )
              return;
            setWorking(true);
            void freeze()
              .then(() => navigate("/preview/welcome"))
              .catch(() => undefined)
              .finally(() => setWorking(false));
          }}
        >
          {working
            ? "Freezing…"
            : envelope.frozenPreview
              ? "Freeze new student preview"
              : "Freeze student preview"}
        </button>
      </div>
    </EvaluatorFrame>
  );
}
