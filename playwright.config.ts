import { defineConfig } from "@playwright/test";

const baseURL = process.env.PORTFOLIO_TEST_URL ?? "http://127.0.0.1:3201";
const executablePath = process.env.PORTFOLIO_CHROMIUM;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 2,
  reporter: "list",
  use: {
    baseURL,
    browserName: "chromium",
    launchOptions: { executablePath },
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: process.env.PORTFOLIO_TEST_URL
    ? undefined
    : {
        command:
          "node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3201",
        url: baseURL,
        reuseExistingServer: false,
        timeout: 30_000,
      },
});
