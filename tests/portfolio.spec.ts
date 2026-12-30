import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { profile } from "../lib/portfolio";
import { projects } from "../lib/projects";

const widths = [320, 375, 390, 430, 768, 1024, 1366, 1440, 1920];
const captures = process.env.PORTFOLIO_CAPTURES === "1";
const heightFor = (width: number) =>
  width < 590 ? 844 : width < 1024 ? 960 : 1080;

function consoleErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (
      message.type() === "error" ||
      /hydration|did not match/i.test(message.text())
    )
      errors.push(message.text());
  });
  return errors;
}

async function checkWidth(page: Page, expected: number) {
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBe(expected);
  const offending = await page.evaluate(() =>
    [...document.querySelectorAll(".card, .dock, main")]
      .filter((element) => {
        const { left, right } = element.getBoundingClientRect();
        return left < -1 || right > window.innerWidth + 1;
      })
      .map((element) => element.className),
  );
  expect(offending).toEqual([]);
}

for (const width of widths) {
  test(`Bento and case-study layouts at ${width}px in both themes`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: heightFor(width) });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors = consoleErrors(page);
    await page.addInitScript(() => {
      const layout = { total: 0 };
      if (PerformanceObserver.supportedEntryTypes.includes("layout-shift")) {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as (PerformanceEntry & {
            value: number;
            hadRecentInput: boolean;
          })[]) {
            if (!entry.hadRecentInput) layout.total += entry.value;
          }
        }).observe({ type: "layout-shift", buffered: true });
      }
      Object.assign(window, { portfolioLayout: layout });
    });
    await page.goto("/");
    await page
      .getByRole("heading", { name: "Darshan R", exact: true })
      .waitFor();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator(".portrait-frame img")).toHaveJSProperty(
      "complete",
      true,
    );
    expect(
      await page
        .locator(".portrait-frame img")
        .evaluate((image: HTMLImageElement) => image.naturalWidth),
    ).toBeGreaterThan(0);
    await page.evaluate(() => document.fonts.ready);
    await checkWidth(page, width);
    if (captures)
      await page.screenshot({
        path: `verification/home-${width}-dark.png`,
        fullPage: true,
        animations: "disabled",
      });
    const cls = await page.evaluate(
      () =>
        (window as unknown as { portfolioLayout: { total: number } })
          .portfolioLayout.total,
    );
    expect(cls).toBeLessThan(0.05);

    await page.getByRole("button", { name: "Switch to light theme" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await checkWidth(page, width);
    if (captures)
      await page.screenshot({
        path: `verification/home-${width}-light.png`,
        fullPage: true,
        animations: "disabled",
      });
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    for (const project of projects) {
      await page.goto(`/projects/${project.slug}`);
      await expect(
        page.getByRole("heading", { name: project.name, exact: true }),
      ).toBeVisible();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
      await checkWidth(page, width);
      const captureProject = captures && [390, 1440].includes(width);
      if (captureProject)
        await page.screenshot({
          path: `verification/${project.slug}-${width}-light.png`,
          fullPage: true,
          animations: "disabled",
        });
      await page.getByRole("button", { name: "Switch to dark theme" }).click();
      await checkWidth(page, width);
      if (captureProject)
        await page.screenshot({
          path: `verification/${project.slug}-${width}-dark.png`,
          fullPage: true,
          animations: "disabled",
        });
      await page.getByRole("button", { name: "Switch to light theme" }).click();
    }
    expect(errors).toEqual([]);
  });
}

test("desktop navigation, visualizations and case-study actions", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors = consoleErrors(page);

  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute(
    "aria-current",
    "location",
  );
  await page.getByRole("button", { name: "Zoom in on Bengaluru" }).click();
  await expect(page.locator(".location-map")).toHaveClass(/location-zoomed/);
  await page.getByRole("button", { name: "Zoom out of map" }).click();
  await expect(page.locator(".local-clock time")).toHaveText(/^\d{2}:\d{2}$/);
  await expect(page.locator(".contribution-chart rect")).not.toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Open Bengaluru on OpenStreetMap" }),
  ).toHaveAttribute("href", profile.map);

  await nav.getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(nav.getByRole("link", { name: "Projects" })).toHaveAttribute(
    "aria-current",
    "location",
  );

  for (const name of ["Frontend", "Backend", "Full Stack", "SDE"]) {
    await page.getByRole("button", { name, exact: true }).click();
    await expect(
      page.getByRole("list", { name: `${name} scoring weights` }),
    ).toBeVisible();
  }
  for (const name of [
    "Direct service.ts",
    "Transitive GET /users",
    "Transitive users.test.ts",
    "Changed utils.ts",
  ]) {
    const node = page.getByRole("button", { name });
    await node.click();
    await expect(node).toHaveAttribute("aria-pressed", "true");
  }

  for (const {
    slug,
    name,
    repository,
    architectureSource,
    screenshot,
  } of projects) {
    await page
      .getByRole("link", { name: `${name} repository` })
      .click({ trial: true });
    await expect(
      page.getByRole("link", { name: `${name} repository` }),
    ).toHaveAttribute("href", repository);
    await page
      .getByRole("link", { name: `${name} architecture`, exact: true })
      .click();
    await expect(page).toHaveURL(new RegExp(`/projects/${slug}#architecture$`));
    await expect(
      page.getByRole("heading", { name: "Request and data flow" }),
    ).toBeInViewport();
    await expect(
      page.getByRole("link", { name: "Repository architecture" }),
    ).toHaveAttribute("href", architectureSource);
    await expect(page.getByRole("img", { name: screenshot.alt })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Original capture" }),
    ).toHaveAttribute("href", screenshot.source);
    await page.getByRole("link", { name: "Selected work" }).first().click();
    await expect(page).toHaveURL(/\/#projects$/);
    await page.getByRole("link", { name: `Read ${name} case study` }).click();
    await expect(page).toHaveURL(new RegExp(`/projects/${slug}$`));
    await expect(
      page.getByRole("heading", { name: "Measured results" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Testing strategy" }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Selected work" }).last().click();
  }
  await nav.getByRole("link", { name: "Skills" }).click();
  await expect(page).toHaveURL(/#skills$/);
  const languages = page
    .locator("details")
    .filter({ has: page.getByText("Languages", { exact: true }) });
  await languages.locator("summary").click();
  await expect(languages).not.toHaveAttribute("open", "");
  await languages.locator("summary").press("Enter");
  await expect(languages).toHaveAttribute("open", "");
  await nav.getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(nav.getByRole("link", { name: "Contact" })).toHaveAttribute(
    "aria-current",
    "location",
  );
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute(
    "aria-current",
    "location",
  );
  expect(errors).toEqual([]);
});

test("mobile and keyboard navigation, command menu and marquee", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await page.getByRole("button", { name: "Open command palette" }).click();
  await expect(
    page.getByRole("dialog", { name: "Command palette" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Open command palette" }),
  ).toBeFocused();
  await page.keyboard.press("Control+k");
  const search = page.getByRole("combobox", { name: "Search commands" });
  await expect(search).toBeFocused();
  await search.fill("ImpactLens");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/projects\/impactlens$/);
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Home" })
    .click();
  await expect(page).toHaveURL(/\/#home$/);
  await page.getByRole("button", { name: "Pause technology logos" }).click();
  await expect(page.locator(".tech-track")).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  await page.getByRole("button", { name: "Play technology logos" }).click();
  await page.locator(".tech-symbol:not([aria-hidden])").first().focus();
  await expect(
    page.getByRole("tooltip", { name: "TypeScript", exact: true }),
  ).toHaveCSS("opacity", "1");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  for (const name of ["Projects", "Skills", "Contact", "Home"]) {
    await nav.getByRole("link", { name }).click();
    await expect(page).toHaveURL(new RegExp(`#${name.toLowerCase()}$`));
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".tech-track")).toHaveCSS("animation-name", "none");
  await expect(page.locator(".intro-card")).toHaveCSS("animation-name", "none");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
});

test("resume, contact, social links and metadata", async ({
  page,
  context,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Preview resume" }).click();
  const dialog = page.getByRole("dialog", { name: "Darshan R · Resume" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Open PDF" })).toHaveAttribute(
    "href",
    profile.resume,
  );
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    dialog.getByRole("link", { name: "Download", exact: true }).click(),
  ]);
  expect(download.suggestedFilename()).toBe("Darshan-R-Resume.pdf");
  expect(await readFile((await download.path())!)).toEqual(
    await readFile("Resume.pdf"),
  );
  await dialog.getByRole("button", { name: "Close resume preview" }).click();
  await expect(dialog).toBeHidden();
  const pdf = await request.get(profile.resume);
  expect(pdf.ok()).toBeTruthy();
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");

  for (const label of [
    "Resume (PDF, new tab)",
    "View resume",
    "View PDF",
    "Download resume",
    "Download resume from contact",
  ]) {
    const link = page.getByRole("link", { name: label, exact: true });
    await expect(link).toHaveAttribute("href", profile.resume);
  }
  await page.getByRole("link", { name: "Contact me", exact: true }).click();
  await expect(page.getByRole("link", { name: "Email me" })).toHaveAttribute(
    "href",
    `mailto:${profile.email}`,
  );
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(
    page.getByRole("button", { name: "Copied", exact: true }),
  ).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    profile.email,
  );
  for (const { name, url } of profile.socials) {
    await expect(
      page.locator(".social-grid").getByRole("link", { name, exact: true }),
    ).toHaveAttribute("href", url);
  }
  await expect(
    page.getByRole("link", { name: /full-stack web development bootcamp/i }),
  ).toHaveAttribute("href", /^https:\/\/www\.udemy\.com\/certificate\//);
  await expect(page).toHaveTitle(/Darshan R/);
  await expect(page.locator("meta[property='og:image']")).toHaveAttribute(
    "content",
    /social-card\.png$/,
  );
  for (const path of [
    "/sitemap.xml",
    "/robots.txt",
    "/assets/social-card.png",
    "/icon.svg",
  ]) {
    expect((await request.get(path)).ok()).toBeTruthy();
  }
  const response = await page.goto("/does-not-exist");
  expect(response?.status()).toBe(404);
  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page).toHaveURL(/\/$/);
});

for (const theme of ["dark", "light"]) {
  test(`WCAG A and AA automated checks in ${theme} mode`, async ({ page }) => {
    await page.addInitScript(
      (value) => localStorage.setItem("darshan-portfolio-theme", value),
      theme,
    );
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
    const audit = () => new AxeBuilder({ page }).withTags(tags).analyze();
    expect((await audit()).violations).toEqual([]);
    await page.getByRole("button", { name: "Open command palette" }).click();
    expect((await audit()).violations).toEqual([]);
    await page.goto("/projects/impactlens");
    expect((await audit()).violations).toEqual([]);
    await page.goto("/projects/devrank");
    expect((await audit()).violations).toEqual([]);
  });
}
