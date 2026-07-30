import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { usePilot } from "./app/pilot-context";

export const PILOT_NOTICE =
  "This public pilot stores edits and activity data only in this browser. It has no accounts, private server storage, authoritative scoring, or verified completion reports. Owner-authorized syllabus excerpts in the example library are public. Do not enter student information or other confidential content.";

let hasRenderedInitialRoute = false;

export function RouteHeading({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const location = useLocation();
  useEffect(() => {
    const heading = ref.current;
    if (hasRenderedInitialRoute) heading?.focus();
    else hasRenderedInitialRoute = true;
    const label = heading?.textContent?.trim();
    document.title = label
      ? `${label} — Syllabus Scavenger Hunt`
      : "Syllabus Scavenger Hunt Pilot";
  }, [location.pathname]);
  return (
    <h1 ref={ref} tabIndex={-1}>
      {children}
    </h1>
  );
}

export function SiteHeader() {
  const { envelope, storageStatus, storageMessage, clear } = usePilot();
  const [confirming, setConfirming] = useState(false);
  const [clearing, setClearing] = useState(false);
  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.querySelector<HTMLElement>("#main h1")?.focus();
        }}
      >
        Skip to main content
      </a>
      <header className="site-header">
        <a className="brand" href="#/">
          Syllabus Scavenger Hunt <span>Pilot</span>
        </a>
        <nav aria-label="Primary">
          <NavLink to="/">Home</NavLink>
          {envelope && <NavLink to="/workspace">Evaluator workspace</NavLink>}
          {envelope && <NavLink to="/preferences">Preferences</NavLink>}
          <NavLink to="/privacy">Privacy</NavLink>
          <NavLink to="/limitations">Limitations</NavLink>
        </nav>
        <div className="storage-status" role="status">
          {storageStatus}
          {storageMessage && <span> — {storageMessage}</span>}
        </div>
        {(envelope || storageStatus === "Could not save") && (
          <button className="link-button" onClick={() => setConfirming(true)}>
            Clear pilot data
          </button>
        )}
        {confirming && (
          <ConfirmDialog
            title="Clear all pilot data?"
            description="This permanently removes the workspace, frozen preview, attempt, handle, result, and display preferences from application-controlled browser storage."
            confirmLabel={clearing ? "Clearing…" : "Yes, clear all"}
            confirmDisabled={clearing}
            danger
            onCancel={() => setConfirming(false)}
            onConfirm={() => {
              setClearing(true);
              void clear()
                .then(() => {
                  setConfirming(false);
                  window.setTimeout(
                    () => document.querySelector<HTMLElement>("h1")?.focus(),
                    0,
                  );
                })
                .catch(() => undefined)
                .finally(() => setClearing(false));
            }}
          />
        )}
      </header>
    </>
  );
}

export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  confirmDisabled = false,
  danger = false,
  onConfirm,
  onCancel,
}: {
  title: string;
  description: string;
  confirmLabel: string;
  confirmDisabled?: boolean;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const onCancelRef = useRef(onCancel);
  onCancelRef.current = onCancel;
  useEffect(() => {
    previousFocus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const first = dialogRef.current?.querySelector<HTMLElement>("button");
    first?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCancelRef.current();
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = [
        ...dialogRef.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]), [href], input:not([disabled])",
        ),
      ];
      if (focusable.length === 0) return;
      const firstItem = focusable[0]!;
      const lastItem = focusable.at(-1)!;
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      previousFocus.current?.focus();
    };
  }, []);
  return (
    <div className="dialog-backdrop">
      <div
        ref={dialogRef}
        className="confirm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-description"
      >
        <h2 id="confirm-dialog-title">{title}</h2>
        <p id="confirm-dialog-description">{description}</p>
        <div className="actions">
          <button
            className={danger ? "danger" : undefined}
            disabled={confirmDisabled}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
          <button
            className="secondary"
            disabled={confirmDisabled}
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export function ErrorSummary({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useEffect(() => ref.current?.focus(), [title]);
  return (
    <div
      ref={ref}
      className="error-summary"
      role="alert"
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <h2 id={titleId}>{title}</h2>
      {children}
    </div>
  );
}

export function EvaluatorNav() {
  return (
    <nav className="subnav" aria-label="Evaluator workspace">
      <NavLink end to="/workspace">
        Setup
      </NavLink>
      <NavLink to="/workspace/sources">Sources</NavLink>
      <NavLink to="/workspace/challenges">Challenges</NavLink>
      <NavLink to="/workspace/readiness">Readiness & preview</NavLink>
    </nav>
  );
}

export function StudentMarker() {
  return (
    <div className="pilot-marker">Local pilot preview · same-browser only</div>
  );
}

export function Notice({
  children,
  tone = "info",
}: {
  children: ReactNode;
  tone?: "info" | "warning" | "success";
}) {
  return (
    <div
      className={`notice ${tone}`}
      role={tone === "warning" ? "alert" : "status"}
    >
      {children}
    </div>
  );
}

export function Field({
  label,
  id,
  hint,
  children,
}: {
  label: string;
  id: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {hint && (
        <p className="hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {children}
    </div>
  );
}
