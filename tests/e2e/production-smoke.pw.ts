import { expect, test } from "@playwright/test";

test("deployed pilot loads assets, routing, and browser-local storage", async ({
  page,
}) => {
  const consoleErrors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => consoleErrors.push(error.message));

  await page.goto("./");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /Turn syllabus orientation/i,
    }),
  ).toBeVisible();
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(245, 247, 251)",
  );
  await page.getByRole("link", { name: "Privacy" }).first().click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Local data and privacy" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Home" }).click();
  await page.getByRole("link", { name: "Choose a fictional example" }).click();
  await page.getByRole("button", { name: "Use Digital Research 101" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Course and activity setup" }),
  ).toBeVisible();
  await expect(
    page.getByText("Saved in this browser", { exact: true }),
  ).toBeVisible();
  expect(consoleErrors).toEqual([]);
});
