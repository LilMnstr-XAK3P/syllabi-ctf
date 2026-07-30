import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { ConfirmDialog, ErrorSummary } from "../src/components";

function DialogHarness({ onConfirm }: { onConfirm: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Remove local data</button>
      {open && (
        <ConfirmDialog
          title="Clear all pilot data?"
          description="This removes the saved pilot record."
          confirmLabel="Clear"
          danger
          onConfirm={onConfirm}
          onCancel={() => setOpen(false)}
        />
      )}
    </>
  );
}

function AsyncDialogHarness() {
  const [clearing, setClearing] = useState(false);
  return (
    <ConfirmDialog
      title="Clear all pilot data?"
      description="This removes the saved pilot record."
      confirmLabel={clearing ? "Clearing…" : "Clear"}
      confirmDisabled={clearing}
      onConfirm={() => setClearing(true)}
      onCancel={() => undefined}
    />
  );
}

describe("accessible feedback components", () => {
  it("contains dialog focus, closes with Escape, and restores its trigger", () => {
    const confirm = vi.fn();
    render(<DialogHarness onConfirm={confirm} />);
    const trigger = screen.getByRole("button", { name: "Remove local data" });
    trigger.focus();
    fireEvent.click(trigger);
    const dialog = screen.getByRole("dialog", {
      name: "Clear all pilot data?",
    });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(screen.getByRole("button", { name: "Clear" })).toHaveFocus();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(confirm).not.toHaveBeenCalled();
  });

  it("does not restore background focus while an async confirmation rerenders", () => {
    const background = document.createElement("button");
    document.body.append(background);
    background.focus();
    render(<AsyncDialogHarness />);
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(screen.getByRole("dialog")).toContainElement(
      document.activeElement as HTMLElement | null,
    );
    expect(background).not.toHaveFocus();
    background.remove();
  });

  it("moves focus to a newly rendered error summary", () => {
    render(
      <ErrorSummary title="Progress was not saved">
        <p>Try again.</p>
      </ErrorSummary>,
    );
    expect(
      screen.getByRole("alert", { name: "Progress was not saved" }),
    ).toHaveFocus();
  });
});
