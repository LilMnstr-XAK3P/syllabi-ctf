import { type FormEvent, useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { usePilot } from "../app/pilot-context";
import {
  ConfirmDialog,
  ErrorSummary,
  Field,
  Notice,
  PILOT_NOTICE,
  RouteHeading,
  StudentMarker,
} from "../components";
import {
  canOpenHint,
  calculateResult,
  isCorrect,
  normalizeChallengeResponse,
  submissionPhase,
} from "../domain/scoring";
import type {
  Challenge,
  ChallengeOutcome,
  PilotAttempt,
  ResponseValue,
} from "../domain/types";
import { localId, normalizeText } from "../domain/utils";

const RESULT_WARNING =
  "NON-AUTHORITATIVE PILOT RESULT — NOT SERVER VERIFIED — NOT PROOF OF IDENTITY OR COMPLETION";

function PreviewFrame({ children }: { children: React.ReactNode }) {
  return (
    <main id="main" className="page student-page">
      <StudentMarker />
      {children}
    </main>
  );
}

function handleError(handle: string): string | undefined {
  const value = handle.trim();
  if (value.length < 3 || value.length > 24) return "Use 3 to 24 characters.";
  if (!/^[A-Za-z0-9 -]+$/.test(value))
    return "Use letters, numbers, spaces, or hyphens only.";
  if (/@|\.edu\b|student\s*id/i.test(value) || /^\d{7,}$/.test(value)) {
    return "Choose a non-identifying handle, not an email address or student ID.";
  }
  return undefined;
}

const generatedHandles = [
  "Curious-Otter",
  "Bright-Comet",
  "Calm-Falcon",
  "Kind-Cedar",
];

export function PreviewWelcomeRoute() {
  const { envelope, setAttempt } = usePilot();
  const navigate = useNavigate();
  const [handle, setHandle] = useState(envelope?.attempt?.handle ?? "");
  const [confirmed, setConfirmed] = useState(
    envelope?.attempt?.privacyConfirmed ?? false,
  );
  const [error, setError] = useState<string>();
  const [saveError, setSaveError] = useState<string>();
  if (!envelope?.frozenPreview)
    return <Navigate to="/workspace/readiness" replace />;
  const resume = envelope.attempt?.previewId === envelope.frozenPreview.id;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const problem = handleError(handle);
    if (problem || !confirmed) {
      setError(problem ?? "Confirm that your handle is non-identifying.");
      return;
    }
    setSaveError(undefined);
    const now = new Date().toISOString();
    const attempt: PilotAttempt = resume
      ? {
          ...envelope.attempt!,
          handle: normalizeText(handle, 24),
          privacyConfirmed: true,
          updatedAt: now,
        }
      : {
          schemaVersion: 1,
          id: localId("attempt"),
          previewId: envelope.frozenPreview!.id,
          handle: normalizeText(handle, 24),
          privacyConfirmed: true,
          tutorialState: "not-started",
          challengeOrder: envelope.frozenPreview!.challenges.map(
            (item) => item.id,
          ),
          outcomes: {},
          startedAt: now,
          updatedAt: now,
        };
    void setAttempt(attempt)
      .then(() => navigate(resume ? "/preview/missions" : "/preview/tutorial"))
      .catch((saveProblem: unknown) =>
        setSaveError(
          saveProblem instanceof Error
            ? saveProblem.message
            : "The local attempt could not be saved.",
        ),
      );
  };
  return (
    <PreviewFrame>
      <RouteHeading>{envelope.frozenPreview.course.activityTitle}</RouteHeading>
      <Notice tone="warning">{PILOT_NOTICE}</Notice>
      <p>
        This is an evaluator’s local student preview. A handle does not verify
        identity, and this result is not suitable as LMS evidence.
      </p>
      {error && (
        <ErrorSummary title="Check your entry">
          <p>{error}</p>
        </ErrorSummary>
      )}
      {saveError && (
        <ErrorSummary title="Preview was not started">
          <p>{saveError}</p>
          <p>
            Your handle remains in this form. Try again after resolving the
            storage issue.
          </p>
        </ErrorSummary>
      )}
      <form onSubmit={submit}>
        <Field
          id="handle"
          label="Choose a non-identifying player handle"
          hint="Do not use your real name, email address, student ID, or other identifying information."
        >
          <input
            id="handle"
            value={handle}
            maxLength={24}
            autoComplete="off"
            aria-describedby="handle-hint"
            onChange={(event) => setHandle(event.target.value)}
          />
        </Field>
        <button
          type="button"
          className="secondary"
          onClick={() =>
            setHandle(
              generatedHandles[
                Math.floor(Math.random() * generatedHandles.length)
              ]!,
            )
          }
        >
          Generate a handle
        </button>
        <label className="check acknowledgement">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(event) => setConfirmed(event.target.checked)}
          />
          I confirm this handle does not contain identifying information.
        </label>
        <div className="actions">
          <button type="submit">
            {resume ? "Resume local preview (same browser)" : "Start tutorial"}
          </button>
          <Link className="button secondary" to="/workspace/readiness">
            Return to evaluator view
          </Link>
        </div>
      </form>
    </PreviewFrame>
  );
}

export function TutorialRoute() {
  const { envelope, setAttempt } = usePilot();
  const navigate = useNavigate();
  const [choice, setChoice] = useState("");
  const [feedback, setFeedback] = useState("");
  if (!envelope?.frozenPreview || !envelope.attempt)
    return <Navigate to="/preview/welcome" replace />;
  const finish = (state: PilotAttempt["tutorialState"]) => {
    const attempt = {
      ...envelope.attempt!,
      tutorialState: state,
      updatedAt: new Date().toISOString(),
    };
    void setAttempt(attempt)
      .then(() => navigate("/preview/missions"))
      .catch(() => undefined);
  };
  return (
    <PreviewFrame>
      <RouteHeading>Practice the game loop</RouteHeading>
      <p>
        This unscored tutorial shows how to use a source. It does not affect
        points, accuracy, percentage, or completion.
      </p>
      <section className="source-panel" aria-labelledby="practice-source">
        <h2 id="practice-source">Practice source: Launch note</h2>
        <p>“The practice mission begins in the Start Here area.”</p>
      </section>
      <fieldset>
        <legend>Where does the practice mission begin?</legend>
        {["Start Here area", "Results page"].map((item) => (
          <label className="choice" key={item}>
            <input
              type="radio"
              name="practice"
              value={item}
              checked={choice === item}
              onChange={(event) => setChoice(event.target.value)}
            />
            {item}
          </label>
        ))}
      </fieldset>
      {feedback && (
        <Notice tone={choice === "Start Here area" ? "success" : "warning"}>
          <strong>{feedback}</strong>
        </Notice>
      )}
      <div className="actions">
        <button
          onClick={() =>
            setFeedback(
              choice === "Start Here area"
                ? "Correct. The source named the location."
                : "Not yet. Recheck the source’s final words.",
            )
          }
          disabled={!choice}
        >
          Check practice answer
        </button>
        <button className="secondary" onClick={() => finish("complete")}>
          Continue to missions
        </button>
        <button className="link-button" onClick={() => finish("skipped")}>
          Skip tutorial
        </button>
      </div>
      <p className="hint">
        During play, hints and wrong attempts can reduce game points. Eventual
        mastery determines percentage; every required item must be correct for
        completion. Progress resumes only in this browser.
      </p>
    </PreviewFrame>
  );
}

export function MissionsRoute() {
  const { envelope } = usePilot();
  if (!envelope?.frozenPreview || !envelope.attempt)
    return <Navigate to="/preview/welcome" replace />;
  const snapshot = envelope.frozenPreview;
  const result = calculateResult(snapshot, envelope.attempt);
  const active = envelope.attempt.challengeOrder
    .map((id) => snapshot.challenges.find((challenge) => challenge.id === id))
    .filter((challenge): challenge is Challenge => Boolean(challenge));
  const correctCount = active.filter(
    (challenge) => envelope.attempt!.outcomes[challenge.id]?.correct,
  ).length;
  return (
    <PreviewFrame>
      <RouteHeading>{snapshot.course.missionLabel}</RouteHeading>
      <p>
        <strong>Progress:</strong> {correctCount} of {active.length} challenges
        mastered.
      </p>
      <progress value={correctCount} max={active.length}>
        {correctCount} of {active.length}
      </progress>
      <ol className="mission-list">
        {active.map((challenge, index) => {
          const outcome = envelope.attempt!.outcomes[challenge.id];
          return (
            <li className="card" key={challenge.id}>
              <span className={`status ${outcome?.correct ? "done" : ""}`}>
                {outcome?.correct
                  ? "Mastered"
                  : outcome?.responses.length
                    ? "Recovery needed"
                    : "Available"}
              </span>
              <h2>
                {index + 1}. {challenge.title}
              </h2>
              <p>{challenge.objective}</p>
              <Link
                className="button"
                to={`/preview/challenges/${challenge.id}`}
              >
                {outcome?.correct ? "Review challenge" : "Open challenge"}
              </Link>
            </li>
          );
        })}
      </ol>
      <Notice>
        Pilot result — calculated in this browser, not server verified. Current
        completion: {result.completionStatus}.
      </Notice>
      <div className="actions">
        <Link className="button secondary" to="/preview/tutorial">
          Replay tutorial
        </Link>
        <Link className="button" to="/preview/results">
          View current result
        </Link>
      </div>
    </PreviewFrame>
  );
}

function ResponseControl({
  challenge,
  value,
  onChange,
}: {
  challenge: Challenge;
  value: ResponseValue;
  onChange: (value: ResponseValue) => void;
}) {
  if (challenge.type === "multiple-response") {
    const selected = Array.isArray(value) ? value : [];
    return (
      <fieldset>
        <legend>Your response</legend>
        {challenge.choices.map((choice) => (
          <label className="choice" key={choice}>
            <input
              type="checkbox"
              checked={selected.includes(choice)}
              onChange={(event) =>
                onChange(
                  event.target.checked
                    ? [...selected, choice]
                    : selected.filter((item) => item !== choice),
                )
              }
            />
            {choice}
          </label>
        ))}
      </fieldset>
    );
  }
  if (challenge.choices.length > 0) {
    return (
      <fieldset>
        <legend>Your response</legend>
        {challenge.choices.map((choice) => (
          <label className="choice" key={choice}>
            <input
              type="radio"
              name="response"
              value={choice}
              checked={value === choice}
              onChange={(event) => onChange(event.target.value)}
            />
            {choice}
          </label>
        ))}
      </fieldset>
    );
  }
  return (
    <Field id="response" label="Your response">
      <input
        id="response"
        value={Array.isArray(value) ? "" : value}
        maxLength={160}
        autoComplete="off"
        onChange={(event) => onChange(event.target.value)}
      />
    </Field>
  );
}

export function ChallengePlayRoute() {
  const { challengeId } = useParams();
  const { envelope, setAttempt } = usePilot();
  const navigate = useNavigate();
  const [response, setResponse] = useState<ResponseValue>("");
  const [feedback, setFeedback] = useState<string>();
  const [responseError, setResponseError] = useState<string>();
  const [saveError, setSaveError] = useState<string>();
  const [pendingHintId, setPendingHintId] = useState<string>();
  const [openingHint, setOpeningHint] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const feedbackRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (feedback) feedbackRef.current?.focus();
  }, [feedback]);
  const snapshot = envelope?.frozenPreview;
  const attempt = envelope?.attempt;
  const challenge = snapshot?.challenges.find(
    (item) => item.id === challengeId,
  );
  if (!snapshot || !attempt || !challenge)
    return <Navigate to="/preview/missions" replace />;
  const outcome: ChallengeOutcome = attempt.outcomes[challenge.id] ?? {
    challengeId: challenge.id,
    responses: [],
    correct: false,
    chargedHintIds: [],
    submissionKeys: [],
  };
  const source = snapshot.sources.find(
    (item) => item.id === challenge.sourceId,
  );
  const phase = submissionPhase(outcome, challenge.maxAttempts);
  const revealHint = (hintId: string) => {
    if (
      !canOpenHint(outcome) ||
      phase === "exhausted" ||
      outcome.chargedHintIds.includes(hintId)
    )
      return;
    const next = structuredClone(attempt);
    const nextOutcome = structuredClone(outcome);
    nextOutcome.chargedHintIds.push(hintId);
    next.outcomes[challenge.id] = nextOutcome;
    next.currentChallengeId = challenge.id;
    next.updatedAt = new Date().toISOString();
    setSaveError(undefined);
    setOpeningHint(true);
    void setAttempt(next)
      .then(() => setPendingHintId(undefined))
      .catch((problem: unknown) => {
        setSaveError(
          problem instanceof Error
            ? problem.message
            : "The hint could not be saved.",
        );
        setPendingHintId(undefined);
      })
      .finally(() => setOpeningHint(false));
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (submitting || phase === "mastered" || phase === "exhausted") return;
    const normalizedResponse = normalizeChallengeResponse(challenge, response);
    if (normalizedResponse === undefined) {
      setResponseError(
        challenge.type === "multiple-response"
          ? "Select at least one valid choice."
          : "Enter or select one valid response.",
      );
      return;
    }
    setResponseError(undefined);
    setSaveError(undefined);
    setSubmitting(true);
    const key = localId("submission");
    const next = structuredClone(attempt);
    const nextOutcome = structuredClone(outcome);
    if (nextOutcome.submissionKeys.includes(key)) {
      setSubmitting(false);
      return;
    }
    nextOutcome.submissionKeys.push(key);
    nextOutcome.responses.push(normalizedResponse);
    const correct = isCorrect(challenge, normalizedResponse);
    nextOutcome.correct = correct;
    if (correct) nextOutcome.correctAttempt = nextOutcome.responses.length;
    next.outcomes[challenge.id] = nextOutcome;
    next.currentChallengeId = challenge.id;
    next.updatedAt = new Date().toISOString();
    const requiredComplete = snapshot.challenges
      .filter((item) => item.active && item.required)
      .every((item) => next.outcomes[item.id]?.correct);
    if (requiredComplete) next.completedAt = new Date().toISOString();
    const nextFeedback = correct
      ? `Correct. ${challenge.explanation}`
      : `${challenge.feedback} ${nextOutcome.responses.length >= challenge.maxAttempts ? "A mastery retry remains available." : "Try again when ready."}`;
    void setAttempt(next)
      .then(() => setFeedback(nextFeedback))
      .catch((problem: unknown) => {
        setSaveError(
          problem instanceof Error
            ? problem.message
            : "The response could not be saved.",
        );
      })
      .finally(() => setSubmitting(false));
  };
  return (
    <PreviewFrame>
      <p>
        <Link to="/preview/missions">← All missions</Link>
      </p>
      <RouteHeading>{challenge.title}</RouteHeading>
      <p className="meta">Purpose: {challenge.objective}</p>
      <section className="source-panel" aria-labelledby="source-heading">
        <h2 id="source-heading">Source: {source?.label}</h2>
        <p>{source?.excerpt}</p>
        <p className="meta">{challenge.citationLabel}</p>
      </section>
      <p>{challenge.prompt}</p>
      <p className="hint">{challenge.accessibleInstructions}</p>
      {challenge.hints.length > 0 && (
        <section aria-labelledby="hints-heading">
          <h2 id="hints-heading">Hints</h2>
          {challenge.hints.map((hint) =>
            outcome.chargedHintIds.includes(hint.id) ? (
              <Notice key={hint.id}>
                Hint opened (cost {hint.cost} game points): {hint.text}
              </Notice>
            ) : canOpenHint(outcome) && phase !== "exhausted" ? (
              <button
                key={hint.id}
                className="secondary"
                onClick={() => setPendingHintId(hint.id)}
              >
                Open hint — costs {hint.cost} game points
              </button>
            ) : null,
          )}
        </section>
      )}
      {phase === "mastered" ? (
        <Notice tone="success">
          <strong>Mastered.</strong> {challenge.explanation}
        </Notice>
      ) : phase === "exhausted" ? (
        <Notice tone="warning">
          <strong>Mastery retry used.</strong> This challenge remains
          incomplete. Review the cited fictional source before returning to the
          mission list.
        </Notice>
      ) : (
        <form onSubmit={submit}>
          {responseError && (
            <ErrorSummary title="Check your response">
              <p>{responseError}</p>
            </ErrorSummary>
          )}
          {saveError && (
            <ErrorSummary title="Progress was not saved">
              <p>{saveError}</p>
              <p>
                Your response remains on this screen. Try again after resolving
                the storage issue.
              </p>
            </ErrorSummary>
          )}
          <ResponseControl
            challenge={challenge}
            value={response}
            onChange={setResponse}
          />
          <p>
            {outcome.responses.length} attempt
            {outcome.responses.length === 1 ? "" : "s"} used. Wrong attempts
            cost {challenge.wrongAttemptCost} game points; recovery retains at
            least half the base points.
          </p>
          <button disabled={submitting}>
            {submitting
              ? "Checking…"
              : phase === "mastery-retry"
                ? "Submit mastery retry"
                : "Submit response"}
          </button>
        </form>
      )}
      {feedback && (
        <div ref={feedbackRef} className="feedback" role="status" tabIndex={-1}>
          <h2>Feedback</h2>
          <p>{feedback}</p>
        </div>
      )}
      {pendingHintId && (
        <ConfirmDialog
          title="Open this hint?"
          description={`This source-grounded hint costs ${
            challenge.hints.find((hint) => hint.id === pendingHintId)?.cost ?? 0
          } game points. It does not lower mastery percentage or block completion.`}
          confirmLabel={openingHint ? "Opening…" : "Open hint"}
          confirmDisabled={openingHint}
          onConfirm={() => revealHint(pendingHintId)}
          onCancel={() => setPendingHintId(undefined)}
        />
      )}
      <div className="actions">
        <button
          className="secondary"
          onClick={() => navigate("/preview/missions")}
        >
          Return to missions
        </button>
      </div>
    </PreviewFrame>
  );
}

export function ResultsRoute() {
  const { envelope } = usePilot();
  if (!envelope?.frozenPreview || !envelope.attempt)
    return <Navigate to="/preview/welcome" replace />;
  const result = calculateResult(envelope.frozenPreview, envelope.attempt);
  return (
    <PreviewFrame>
      <RouteHeading>Pilot result</RouteHeading>
      <Notice tone="warning">
        <strong>{RESULT_WARNING}</strong>
      </Notice>
      <p>
        This calculation can be altered with browser tools and is not suitable
        as authoritative course or LMS evidence.
      </p>
      <dl className="metrics">
        <div>
          <dt>Game points</dt>
          <dd>
            {result.gamePoints} / {result.gamePointsPossible}
          </dd>
        </div>
        <div>
          <dt>Required mastery percentage</dt>
          <dd>{result.percentage.toFixed(2)}%</dd>
        </div>
        <div>
          <dt>First-attempt accuracy</dt>
          <dd>
            {result.firstAttemptAccuracy === null
              ? "Not available"
              : `${result.firstAttemptAccuracy.toFixed(2)}%`}
          </dd>
        </div>
        <div>
          <dt>Completion status</dt>
          <dd>{result.completionStatus}</dd>
        </div>
      </dl>
      <p>Pilot result — calculated in this browser, not server verified.</p>
      <div className="actions">
        <Link className="button secondary" to="/preview/missions">
          Review missions
        </Link>
        <Link className="button" to="/preview/print">
          Open printable summary
        </Link>
      </div>
    </PreviewFrame>
  );
}

export function PrintRoute() {
  const { envelope } = usePilot();
  if (!envelope?.frozenPreview || !envelope.attempt)
    return <Navigate to="/preview/welcome" replace />;
  const { frozenPreview: snapshot, attempt } = envelope;
  const result = calculateResult(snapshot, attempt);
  const mastered = snapshot.challenges.filter(
    (challenge) => attempt.outcomes[challenge.id]?.correct,
  ).length;
  return (
    <PreviewFrame>
      <div className="print-warning">
        <strong>{RESULT_WARNING}</strong>
      </div>
      <RouteHeading>Syllabus Scavenger Hunt pilot summary</RouteHeading>
      <dl className="summary">
        <div>
          <dt>Activity</dt>
          <dd>{snapshot.course.activityTitle}</dd>
        </div>
        <div>
          <dt>Fictional course</dt>
          <dd>
            {snapshot.course.title} · {snapshot.course.code} · Section{" "}
            {snapshot.course.section} · {snapshot.course.term}
          </dd>
        </div>
        <div>
          <dt>Non-identifying handle</dt>
          <dd>{attempt.handle}</dd>
        </div>
        <div>
          <dt>Local preview version</dt>
          <dd>{snapshot.version}</dd>
        </div>
        <div>
          <dt>Completion time</dt>
          <dd>
            {attempt.completedAt
              ? new Date(attempt.completedAt).toLocaleString()
              : "Not complete"}
          </dd>
        </div>
        <div>
          <dt>Game points</dt>
          <dd>
            {result.gamePoints} of {result.gamePointsPossible}
          </dd>
        </div>
        <div>
          <dt>Required mastery percentage</dt>
          <dd>{result.percentage.toFixed(2)}%</dd>
        </div>
        <div>
          <dt>First-attempt accuracy</dt>
          <dd>
            {result.firstAttemptAccuracy === null
              ? "Not available"
              : `${result.firstAttemptAccuracy.toFixed(2)}%`}
          </dd>
        </div>
        <div>
          <dt>Completion status</dt>
          <dd>{result.completionStatus}</dd>
        </div>
        <div>
          <dt>Mission summary</dt>
          <dd>
            {mastered} of {snapshot.challenges.length} fictional missions
            mastered.
          </dd>
        </div>
      </dl>
      <div className="actions no-print">
        <button onClick={() => window.print()}>Print pilot summary</button>
        <Link className="button secondary" to="/preview/results">
          Back to result
        </Link>
      </div>
      <div className="print-warning footer-warning">
        <strong>{RESULT_WARNING}</strong>
      </div>
    </PreviewFrame>
  );
}
