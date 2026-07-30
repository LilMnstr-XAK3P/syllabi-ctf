import { describe, expect, it } from "vitest";
import { fixtures, workspaceFromFixture } from "../src/data/fixtures";
import { checkReadiness } from "../src/domain/validation";

describe("readiness", () => {
  it("accepts reviewed fictional fixtures after acknowledgement", () => {
    const workspace = workspaceFromFixture(fixtures[0]!.id);
    workspace.acknowledgedLocalLimitations = true;
    expect(checkReadiness(workspace)).toEqual([]);
  });

  it("accepts every curated example after acknowledgement", () => {
    for (const fixture of fixtures) {
      const workspace = workspaceFromFixture(fixture.id);
      workspace.acknowledgedLocalLimitations = true;
      expect(checkReadiness(workspace), fixture.id).toEqual([]);
    }
  });

  it("links blockers to a real correction route", () => {
    const workspace = workspaceFromFixture(fixtures[0]!.id);
    workspace.acknowledgedLocalLimitations = true;
    workspace.challenges[0]!.prompt = "";
    const issue = checkReadiness(workspace).find(
      (item) => item.code === "challenge.prompt",
    );
    expect(issue?.href).toContain(workspace.challenges[0]!.id);
  });

  it("rejects malicious markup and identifying-data prompts", () => {
    const workspace = workspaceFromFixture(fixtures[0]!.id);
    workspace.acknowledgedLocalLimitations = true;
    workspace.challenges[0]!.prompt =
      "Enter your email address <script>alert(1)</script>";
    const codes = checkReadiness(workspace).map((item) => item.code);
    expect(codes).toContain("challenge.unsafe");
    expect(codes).toContain("challenge.personal");
  });

  it("requires high-priority source review", () => {
    const workspace = workspaceFromFixture(fixtures[0]!.id);
    workspace.acknowledgedLocalLimitations = true;
    workspace.sources.find(
      (item) => item.category === "class-rules",
    )!.reviewed = false;
    expect(
      checkReadiness(workspace).some((item) => item.code === "source.review"),
    ).toBe(true);
  });

  it("enforces response-type-specific choices and answers", () => {
    const workspace = workspaceFromFixture(fixtures[0]!.id);
    workspace.acknowledgedLocalLimitations = true;
    const challenge = workspace.challenges.find(
      (item) => item.type === "multiple-choice",
    )!;
    challenge.acceptedAnswers = ["Not a listed choice", "Another answer"];
    const codes = checkReadiness(workspace).map((item) => item.code);
    expect(codes).toContain("challenge.answerType");

    const textChallenge = workspace.challenges.find(
      (item) => item.type === "short-answer",
    )!;
    textChallenge.choices = ["Unexpected", "Choices"];
    expect(checkReadiness(workspace).map((item) => item.code)).toContain(
      "challenge.responseType",
    );
  });

  it("uses the gameplay case rule when validating choice answers", () => {
    const workspace = workspaceFromFixture(fixtures[0]!.id);
    workspace.acknowledgedLocalLimitations = true;
    const challenge = workspace.challenges.find(
      (item) => item.type === "multiple-choice",
    )!;
    challenge.choices = ["Start Here", "Results"];
    challenge.acceptedAnswers = ["start here"];
    challenge.caseSensitive = true;
    expect(checkReadiness(workspace).map((item) => item.code)).toContain(
      "challenge.answerType",
    );

    challenge.caseSensitive = false;
    expect(checkReadiness(workspace).map((item) => item.code)).not.toContain(
      "challenge.answerType",
    );
  });

  it("scans every challenge field and source for identifying content", () => {
    const workspace = workspaceFromFixture(fixtures[0]!.id);
    workspace.acknowledgedLocalLimitations = true;
    workspace.challenges[0]!.hints[0]!.text = "Send it to learner@example.edu";
    workspace.sources[0]!.excerpt = "Call 555-555-1212 for the answer.";
    const codes = checkReadiness(workspace).map((item) => item.code);
    expect(codes).toContain("challenge.personal");
    expect(codes).toContain("source.personal");
  });

  it("blocks explicit name and Social Security information requests", () => {
    const workspace = workspaceFromFixture(fixtures[0]!.id);
    workspace.acknowledgedLocalLimitations = true;
    workspace.challenges[0]!.prompt = "What is your name?";
    workspace.challenges[1]!.prompt =
      "Enter your Social Security number to continue.";
    const personalIssues = checkReadiness(workspace).filter(
      (item) => item.code === "challenge.personal",
    );
    expect(personalIssues).toHaveLength(2);
  });

  it("blocks explicit government-identifier requests", () => {
    const workspace = workspaceFromFixture(fixtures[0]!.id);
    workspace.acknowledgedLocalLimitations = true;
    workspace.challenges[0]!.prompt = "Enter your passport number.";
    workspace.challenges[1]!.prompt = "Provide your driver's license number.";
    const personalIssues = checkReadiness(workspace).filter(
      (item) => item.code === "challenge.personal",
    );
    expect(personalIssues).toHaveLength(2);
  });
});
