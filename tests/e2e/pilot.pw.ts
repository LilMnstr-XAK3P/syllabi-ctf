import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const localOrigin = "http://127.0.0.1:4173";

async function expectNoSeriousAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    results.violations.filter((violation) =>
      ["critical", "serious"].includes(violation.impact ?? ""),
    ),
  ).toEqual([]);
}

async function expectNoHorizontalPageOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    body: document.body.scrollWidth,
    document: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));
  expect(
    Math.max(dimensions.body, dimensions.document),
    JSON.stringify(dimensions),
  ).toBeLessThanOrEqual(dimensions.viewport);
}

async function waitForLocalSave(page: Page) {
  await expect(
    page.getByText("Saved in this browser", { exact: true }),
  ).toBeVisible();
}

async function openMission(page: Page, title: string) {
  const mission = page.locator(".mission-list > li").filter({ hasText: title });
  await mission.getByRole("link", { name: /challenge/i }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: title }),
  ).toBeVisible();
}

test("complete evaluator-to-result flow is local, accessible, and printable", async ({
  page,
}) => {
  const unexpectedRequests: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.origin !== localOrigin && url.protocol !== "data:")
      unexpectedRequests.push(request.url());
  });
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== localOrigin && url.protocol !== "data:")
      await route.abort("blockedbyclient");
    else await route.continue();
  });

  await page.goto("./");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /turn syllabus orientation/i,
    }),
  ).toBeVisible();
  await expect(page).toHaveTitle(
    /Turn syllabus orientation.*Syllabus Scavenger Hunt/,
  );
  await expectNoSeriousAxeViolations(page);

  await page.getByRole("link", { name: "Choose an example" }).click();
  await page.getByRole("button", { name: "Use Digital Research 101" }).click();
  await waitForLocalSave(page);
  await expect(
    page.getByRole("heading", { name: "Course and activity setup" }),
  ).toBeVisible();
  await page.getByLabel("Activity title").fill("Research Ready Quest");
  await waitForLocalSave(page);
  await expectNoSeriousAxeViolations(page);

  await page.getByRole("link", { name: "Readiness & preview" }).click();
  const acknowledgement = page.getByLabel(/I understand this snapshot/);
  await acknowledgement.click();
  await expect(acknowledgement).toBeChecked();
  await waitForLocalSave(page);
  await expect(page.getByText(/Ready to freeze/)).toBeVisible();
  await expectNoSeriousAxeViolations(page);
  await page.getByRole("button", { name: "Freeze student preview" }).click();

  await expect(
    page.getByRole("heading", { name: "Research Ready Quest" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Generate a handle" }).click();
  await page.getByLabel(/I confirm this handle/).check();
  await page.getByRole("button", { name: "Start tutorial" }).click();
  await expect(
    page.getByRole("heading", { name: "Practice the game loop" }),
  ).toBeVisible();
  await expectNoSeriousAxeViolations(page);
  await page.getByRole("button", { name: "Continue to missions" }).click();

  await openMission(page, "Launch code");
  await page.getByLabel("Your response").fill("Start Here");
  await page.getByRole("button", { name: "Submit response" }).click();
  await expect(page.getByText("Correct.", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "Return to missions" }).click();

  await openMission(page, "Private questions");
  await page.getByLabel("Your response").fill("course message tool");
  await page.getByRole("button", { name: "Submit response" }).click();
  await expect(page.getByText("Correct.", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "Return to missions" }).click();

  await openMission(page, "Course format");
  await page.getByLabel("No recurring live meeting").check();
  await page.getByRole("button", { name: "Submit response" }).click();
  await expect(page.getByText("Correct.", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "Return to missions" }).click();

  await openMission(page, "Deadline details");
  await page.getByLabel("September 20").check();
  await page.getByLabel("8:00 p.m. Pacific").check();
  await page.getByLabel("Changes appear in the course site").check();
  await page.getByRole("button", { name: "Submit response" }).click();
  await expect(page.getByText("Correct.", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "Return to missions" }).click();

  await openMission(page, "Plan before a deadline");
  await page
    .getByLabel(
      "Send a request through the course message tool before the deadline",
    )
    .check();
  await page.getByRole("button", { name: "Submit response" }).click();
  await expect(page.getByText("Correct.", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "Return to missions" }).click();

  await expect(page.getByText("5 of 5 challenges mastered.")).toBeVisible();
  await page.getByRole("link", { name: "View current result" }).click();
  await expect(page.getByText("complete", { exact: true })).toBeVisible();
  await expect(page.getByText(/NOT SERVER VERIFIED/)).toBeVisible();
  await expectNoSeriousAxeViolations(page);
  await page.getByRole("link", { name: "Open printable summary" }).click();
  await expect(
    page.getByRole("heading", {
      name: "Syllabus Scavenger Hunt pilot summary",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Print pilot summary" }),
  ).toBeVisible();

  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".print-warning").first()).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Print pilot summary" }),
  ).toBeHidden();
  await expectNoHorizontalPageOverflow(page);
  expect(unexpectedRequests).toEqual([]);
});

test("privacy, limitations, validation error, and night theme pass axe", async ({
  page,
}) => {
  await page.goto("./#/privacy");
  await expectNoSeriousAxeViolations(page);
  await page.getByRole("link", { name: "Limitations" }).first().click();
  await expectNoSeriousAxeViolations(page);

  await page.goto("./#/examples");
  await page.getByRole("button", { name: "Use Digital Research 101" }).click();
  await waitForLocalSave(page);
  await page.getByRole("link", { name: "Readiness & preview" }).click();
  await expect(page.getByRole("alert")).toBeVisible();
  await expectNoSeriousAxeViolations(page);

  await page.getByRole("link", { name: "Preferences" }).click();
  const nightTheme = page.getByLabel("Night lab");
  await nightTheme.click();
  await expect(nightTheme).toBeChecked();
  await waitForLocalSave(page);
  await expectNoSeriousAxeViolations(page);
});

test("owner-authorized example loads and course fields preserve typed spaces", async ({
  page,
}) => {
  await page.goto("./#/examples");
  const actualCard = page
    .locator(".card")
    .filter({ hasText: "CSEC 281 - Ethical Hacking Essentials" });
  await expect(actualCard).toContainText("OWNER-AUTHORIZED SYLLABUS EXCERPTS");
  await actualCard
    .getByRole("button", {
      name: "Use CSEC 281 - Ethical Hacking Essentials",
    })
    .click();
  await waitForLocalSave(page);

  const activityTitle = page.getByLabel("Activity title");
  await activityTitle.fill("");
  await activityTitle.pressSequentially("Ethical Hacking Quest");
  await waitForLocalSave(page);
  await expect(activityTitle).toHaveValue("Ethical Hacking Quest");

  await page.getByRole("link", { name: "Review sources" }).click();
  await expect(
    page.getByText(/owner-authorized syllabus/, { exact: false }).first(),
  ).toBeVisible();
  const sourceExcerpt = page.getByLabel(
    "Excerpt: Course identity and meeting pattern",
  );
  await sourceExcerpt.fill("");
  await sourceExcerpt.pressSequentially("Owner authorized source excerpt");
  await waitForLocalSave(page);
  await expect(sourceExcerpt).toHaveValue("Owner authorized source excerpt");
  await expectNoSeriousAxeViolations(page);
});

test("keyboard skip link reaches the route heading without changing routes", async ({
  page,
}, testInfo) => {
  await page.goto("./#/privacy");
  const skipLink = page.getByRole("link", { name: "Skip to main content" });
  if (testInfo.project.name === "webkit-desktop") await skipLink.focus();
  else {
    await page.keyboard.press("Tab");
    await expect(skipLink).toBeFocused();
  }
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { level: 1, name: "Local data and privacy" }),
  ).toBeFocused();
  await expect(page).toHaveURL(/#\/privacy$/);
});
