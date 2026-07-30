import { useState } from "react";
import { Link, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { fixtures } from "../data/fixtures";
import { usePilot } from "./pilot-context";
import { Notice, PILOT_NOTICE, RouteHeading, SiteHeader } from "../components";
import {
  ChallengeEditorRoute,
  ChallengesRoute,
  ReadinessRoute,
  SourcesRoute,
  WorkspaceRoute,
} from "../routes/evaluator";
import {
  ChallengePlayRoute,
  MissionsRoute,
  PreviewWelcomeRoute,
  PrintRoute,
  ResultsRoute,
  TutorialRoute,
} from "../routes/preview";

function LandingRoute() {
  const { envelope, storageStatus } = usePilot();
  return (
    <main id="main" className="page landing">
      <p className="eyebrow">
        Functional faculty evaluation · curated demonstration content
      </p>
      <RouteHeading>
        Turn syllabus orientation into an accessible source quest
      </RouteHeading>
      <p className="lede">
        Customize a fictional or owner-authorized activity, check its grounding,
        freeze a local preview, and experience it as a student—entirely in this
        browser.
      </p>
      <Notice tone="warning">{PILOT_NOTICE}</Notice>
      <section className="trust-grid" aria-labelledby="know-heading">
        <h2 id="know-heading">Before you begin</h2>
        <div>
          <strong>Browser-local</strong>
          <span>
            Another person using this browser profile may see or alter the data.
          </span>
        </div>
        <div>
          <strong>No cloud backup</strong>
          <span>
            Browser cleanup or eviction can remove it; it does not sync across
            devices.
          </span>
        </div>
        <div>
          <strong>Demonstration results</strong>
          <span>
            Scoring occurs in visible browser code and is never verified.
          </span>
        </div>
      </section>
      <div className="actions">
        <Link className="button" to="/examples">
          {envelope ? "Start another example" : "Choose an example"}
        </Link>
        {envelope && (
          <Link className="button secondary" to="/workspace">
            Resume evaluator workspace
          </Link>
        )}
        {envelope?.frozenPreview && (
          <Link className="button secondary" to="/preview/welcome">
            Resume local preview (same browser)
          </Link>
        )}
      </div>
      {storageStatus === "Loading" && (
        <p role="status">Checking this browser for saved pilot data…</p>
      )}
      <p className="fine-print">
        GitHub Pages necessarily receives ordinary requests for static site
        files. This application does not transmit handles, responses, results,
        or customized content.
      </p>
    </main>
  );
}

function ExamplesRoute() {
  const { envelope, startFixture } = usePilot();
  const navigate = useNavigate();
  const [working, setWorking] = useState(false);
  return (
    <main id="main" className="page">
      <RouteHeading>Choose an example</RouteHeading>
      <p>
        Each example identifies its source and contains all five pilot challenge
        types. Owner-authorized examples include minimized excerpts from the
        instructor's Spring 2026 syllabi. Starting one creates an editable copy
        in this browser.
      </p>
      <Notice>
        Source review found several conflicting year, date, and policy
        statements in the original syllabi. Those disputed facts are excluded
        from scored missions until the instructor resolves them.
      </Notice>
      <div className="card-grid">
        {fixtures.map((fixture) => (
          <article className="card" key={fixture.id}>
            <p className="fixture-marker">{fixture.workspace.marker}</p>
            <h2>{fixture.name}</h2>
            <p>{fixture.summary}</p>
            <p>
              {fixture.workspace.course.modality.replace("-", " ")} ·{" "}
              {fixture.workspace.challenges.length} challenges
            </p>
            <button
              disabled={working}
              onClick={() => {
                if (
                  envelope &&
                  !window.confirm(
                    "Replace the current workspace, frozen preview, and attempt with this example?",
                  )
                )
                  return;
                setWorking(true);
                void startFixture(fixture.id)
                  .then(() => navigate("/workspace"))
                  .catch(() => undefined)
                  .finally(() => setWorking(false));
              }}
            >
              {working ? "Starting…" : `Use ${fixture.name}`}
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}

function PrivacyRoute() {
  return (
    <main id="main" className="page prose">
      <RouteHeading>Local data and privacy</RouteHeading>
      <Notice tone="warning">{PILOT_NOTICE}</Notice>
      <h2>What is stored</h2>
      <p>
        One versioned IndexedDB record stores the selected demonstration
        workspace, edits, frozen preview, current attempt, handle, and display
        preferences in this browser profile. Owner-authorized syllabus excerpts
        are also part of the public static application bundle.
      </p>
      <h2>Who can access it</h2>
      <p>
        People sharing the browser profile, browser extensions, device
        administrators, and malware may read or change it. Browser storage is
        not private, encrypted application storage, or tamper-resistant.
      </p>
      <h2>How long it remains</h2>
      <p>
        It remains until you use Clear pilot data, browser cleanup or eviction
        removes it, or a tested migration replaces it. There is no account,
        server backup, recovery, or cross-device synchronization.
      </p>
      <h2>Static hosting requests</h2>
      <p>
        GitHub and network intermediaries may process normal request metadata
        while serving public HTML, scripts, styles, and the manifest. The pilot
        has no application API, telemetry, advertising, external AI, or
        third-party content.
      </p>
    </main>
  );
}

function LimitationsRoute() {
  return (
    <main id="main" className="page prose">
      <RouteHeading>What this pilot does—and does not do</RouteHeading>
      <p>
        This responsive browser-only pilot evaluates the course setup,
        source-grounding, authoring, readiness, student gameplay, and print
        experience using fictional and owner-authorized, minimized syllabus
        excerpts.
      </p>
      <h2>Not included</h2>
      <ul>
        <li>Instructor accounts, academic-email or faculty verification</li>
        <li>
          Private server storage, tenant isolation, public sharing, access
          codes, or QR codes
        </li>
        <li>
          File upload, syllabus paste, external AI, analytics, or leaderboard
        </li>
        <li>
          Server-authoritative scoring, signed reports, report verification, or
          LMS evidence
        </li>
        <li>
          Cross-device recovery, offline claims, a service worker, or native
          mobile apps
        </li>
      </ul>
      <p>
        Those capabilities require approved full-stack hosting and separate
        privacy, security, accessibility, and institutional review. This pilot
        makes no production-readiness or compliance claim.
      </p>
    </main>
  );
}

function PreferencesRoute() {
  const { envelope, updatePreferences } = usePilot();
  if (!envelope) return <Navigate to="/" replace />;
  return (
    <main id="main" className="page">
      <RouteHeading>Display preferences</RouteHeading>
      <p>
        These tested presets change presentation only. They never change
        meaning, order, or scoring.
      </p>
      <label className="check">
        <input
          type="checkbox"
          checked={envelope.preferences.reducedMotion}
          onChange={(event) => {
            const reducedMotion = event.currentTarget.checked;
            void updatePreferences((preferences) => {
              preferences.reducedMotion = reducedMotion;
            }).catch(() => undefined);
          }}
        />
        Reduce nonessential motion
      </label>
      <fieldset>
        <legend>Safe theme preset</legend>
        <label className="choice">
          <input
            type="radio"
            name="theme"
            checked={envelope.preferences.themeId === "academic"}
            onChange={() =>
              void updatePreferences((preferences) => {
                preferences.themeId = "academic";
              }).catch(() => undefined)
            }
          />
          Academic light
        </label>
        <label className="choice">
          <input
            type="radio"
            name="theme"
            checked={envelope.preferences.themeId === "night"}
            onChange={() =>
              void updatePreferences((preferences) => {
                preferences.themeId = "night";
              }).catch(() => undefined)
            }
          />
          Night lab
        </label>
      </fieldset>
      <p>No arbitrary theme inputs are accepted.</p>
    </main>
  );
}

export function App() {
  const { envelope } = usePilot();
  return (
    <div
      className={`app-shell theme-${envelope?.preferences.themeId ?? "academic"} ${envelope?.preferences.reducedMotion ? "reduce-motion" : ""}`}
    >
      <SiteHeader />
      <Routes>
        <Route path="/" element={<LandingRoute />} />
        <Route path="/examples" element={<ExamplesRoute />} />
        <Route path="/workspace" element={<WorkspaceRoute />} />
        <Route path="/workspace/sources" element={<SourcesRoute />} />
        <Route path="/workspace/challenges" element={<ChallengesRoute />} />
        <Route
          path="/workspace/challenges/new"
          element={<Navigate to="/workspace/challenges" replace />}
        />
        <Route
          path="/workspace/challenges/:challengeId"
          element={<ChallengeEditorRoute />}
        />
        <Route path="/workspace/readiness" element={<ReadinessRoute />} />
        <Route path="/preview/welcome" element={<PreviewWelcomeRoute />} />
        <Route path="/preview/tutorial" element={<TutorialRoute />} />
        <Route path="/preview/missions" element={<MissionsRoute />} />
        <Route
          path="/preview/challenges/:challengeId"
          element={<ChallengePlayRoute />}
        />
        <Route path="/preview/results" element={<ResultsRoute />} />
        <Route path="/preview/print" element={<PrintRoute />} />
        <Route path="/privacy" element={<PrivacyRoute />} />
        <Route path="/limitations" element={<LimitationsRoute />} />
        <Route path="/preferences" element={<PreferencesRoute />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer>
        <p>
          Syllabus Scavenger Hunt · Browser-local pilot · Curated demonstration
          data
        </p>
        <nav aria-label="Footer">
          <Link to="/privacy">Local data</Link>
          <Link to="/limitations">Limitations</Link>
        </nav>
      </footer>
    </div>
  );
}
