import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { App } from "../src/app/App";
import { PilotProvider } from "../src/app/pilot-context";
import type { PilotEnvelope } from "../src/domain/types";
import type { PilotRepository, SaveResult } from "../src/data/pilot-repository";

class EmptyRepository implements PilotRepository {
  load = async (): Promise<PilotEnvelope | undefined> => undefined;
  save = async (envelope: PilotEnvelope): Promise<SaveResult> => ({
    ok: true,
    envelope,
  });
  clear = async (): Promise<void> => undefined;
  subscribe = (): (() => void) => () => undefined;
  close = (): void => undefined;
}

describe("pilot shell", () => {
  it("states scope and omits registration and syllabus paste controls", async () => {
    render(
      <MemoryRouter>
        <PilotProvider repository={new EmptyRepository()}>
          <App />
        </PilotProvider>
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { name: /turn syllabus orientation/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/no accounts, private server storage/i),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", {
        name: /sign in|register|upload|paste syllabus/i,
      }),
    ).not.toBeInTheDocument();
    expect(await screen.findByText("Not saved")).toBeInTheDocument();
  });
});
