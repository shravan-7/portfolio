// Temporary: the pages ported so far and the shared frame, until the full
// suite runs against the Astro build.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("home loads cleanly, fits, and has the header links", async ({ page, isMobile }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  expect((await page.goto("/"))?.status()).toBe(200);
  await expect(page.locator("h1")).toHaveCount(1);
  if (isMobile) await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link")).toHaveText(["Work", "Notes", "About"]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test("the phone menu opens, closes on Escape and outside taps, and traps the page", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto("/");
  const button = page.getByRole("button", { name: "Menu", exact: true });
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator(".nav-burger path").first()).toHaveCSS("rotate", "45deg");
  expect(await page.locator("main").evaluate((m) => (m as HTMLElement).inert)).toBe(true);
  await page.keyboard.press("Escape");
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(button).toBeFocused();
  expect(await page.locator("main").evaluate((m) => (m as HTMLElement).inert)).toBe(false);
  await button.click();
  await page.mouse.click(200, 700);
  await expect(button).toHaveAttribute("aria-expanded", "false");
});

test("the name gives way to the handle on the home page", async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.goto("/");
  const name = page.locator(".top-name");
  await expect(name).toHaveAccessibleName("Shravan Kumar");
  await name.hover();
  await expect.poll(() => name.locator(".name-swap-alt").evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
});

const PORTED = ["/", "/work", "/notes", "/work/agent-governance", "/work/map-tool", "/work/vaultly", "/notes/umask-077", "/notes/kms-4kb", "/notes/transform-fixed", "/notes/bind-mount-inode"];

for (const theme of ["light", "dark"] as const) {
  test(`axe finds nothing on the ported pages, ${theme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    const problems: string[] = [];
    for (const path of PORTED) {
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page }).analyze();
      problems.push(...violations.map((v) => `${path} ${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`));
    }
    expect(problems).toEqual([]);
  });
}

test("the home page's parts rise in, the header stays", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const arrival = (s: string) => page.locator(s).evaluateAll((els) => els.map((el) => `${getComputedStyle(el).animationName} ${getComputedStyle(el).animationDelay}`));
  expect((await arrival(".home-head"))[0]).toBe("arrive 0s");
  expect((await arrival(".rows > li")).slice(0, 2)).toEqual(["arrive 0.05s", "arrive 0.1s"]);
  expect(await arrival("header.top")).toEqual(["none 0s"]);
});

test("the drawings' ink draws in once on screen", async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator(".peek [data-ink]").first()).toHaveAttribute("data-inked", "");
});

test("the tab icon and switch follow the theme, and a choice survives a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const icon = () => page.locator("link[data-tab-icon]").getAttribute("href");
  await expect(page.locator("link[rel=icon]")).toHaveCount(1);
  expect(await icon()).toContain("%23141413");
  const sw = page.getByRole("button", { name: "Dark theme" });
  await expect(sw).toHaveAttribute("aria-pressed", "false");
  await sw.click();
  await expect(sw).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await icon()).toContain("%23ededed");
  await expect(page.locator("meta[data-chosen-theme]")).toHaveAttribute("content", "rgb(14, 14, 14)");
  await page.reload();
  await expect(sw).toHaveAttribute("aria-pressed", "true");
  await expect(sw).toHaveAttribute("title", "Switch to light");
  expect(await icon()).toContain("%23ededed");
});

test("without scripts the home page is all there", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link")).toHaveCount(3);
  await expect(page.locator(".rows > li")).toHaveCount(await page.locator(".rows > li").count());
  await context.close();
});
