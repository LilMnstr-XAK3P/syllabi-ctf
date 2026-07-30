import { defineConfig, devices } from "@playwright/test";

const deployedBaseUrl = process.env.PLAYWRIGHT_BASE_URL;

export default defineConfig({
  testDir: "./tests/e2e",
  testMatch: "**/*.pw.ts",
  timeout: 60_000,
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: process.env.CI
    ? [["line"], ["html", { open: "never" }]]
    : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: deployedBaseUrl ?? "http://127.0.0.1:4173/syllabi-ctf/",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  webServer: deployedBaseUrl
    ? undefined
    : {
        command:
          "pnpm build && pnpm exec vite preview --host 127.0.0.1 --port 4173",
        url: "http://127.0.0.1:4173/syllabi-ctf/",
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
  projects: deployedBaseUrl
    ? [
        {
          name: "production-smoke",
          use: { ...devices["Desktop Chrome"] },
          testMatch: "**/production-smoke.pw.ts",
        },
      ]
    : [
        {
          name: "chromium-desktop",
          use: { ...devices["Desktop Chrome"] },
          testIgnore: ["**/responsive.pw.ts", "**/production-smoke.pw.ts"],
        },
        {
          name: "firefox-desktop",
          use: { ...devices["Desktop Firefox"] },
          testIgnore: ["**/responsive.pw.ts", "**/production-smoke.pw.ts"],
        },
        {
          name: "webkit-desktop",
          use: { ...devices["Desktop Safari"] },
          testIgnore: ["**/responsive.pw.ts", "**/production-smoke.pw.ts"],
        },
        {
          name: "chromium-mobile-320",
          use: {
            ...devices["Desktop Chrome"],
            viewport: { width: 320, height: 568 },
          },
          testMatch: "**/responsive.pw.ts",
        },
      ],
});
