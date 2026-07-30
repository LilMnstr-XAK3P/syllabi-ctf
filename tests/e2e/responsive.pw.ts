import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("320px layout reflows without page overflow or obscured controls", async ({
  page,
}) => {
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const dimensions = await page.evaluate(() => ({
    body: document.body.scrollWidth,
    document: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));
  expect(
    Math.max(dimensions.body, dimensions.document),
    JSON.stringify(dimensions),
  ).toBeLessThanOrEqual(dimensions.viewport);

  const buttonsAndLinks = page.getByRole("link").or(page.getByRole("button"));
  for (let index = 0; index < (await buttonsAndLinks.count()); index += 1) {
    const control = buttonsAndLinks.nth(index);
    if (!(await control.isVisible())) continue;
    const box = await control.boundingBox();
    expect(box?.x ?? -1).toBeGreaterThanOrEqual(0);
    expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(320);
  }

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    results.violations.filter((violation) =>
      ["critical", "serious"].includes(violation.impact ?? ""),
    ),
  ).toEqual([]);
});

test("reduced-motion preference removes meaningful animation timing", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  const timing = await page.locator("body").evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      animation: style.animationDuration,
      transition: style.transitionDuration,
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    };
  });
  const seconds = (value: string) =>
    value.endsWith("ms")
      ? Number.parseFloat(value) / 1000
      : Number.parseFloat(value);
  expect(seconds(timing.animation)).toBeLessThanOrEqual(0.000001);
  expect(seconds(timing.transition)).toBeLessThanOrEqual(0.000001);
  expect(timing.scrollBehavior).toBe("auto");
});
