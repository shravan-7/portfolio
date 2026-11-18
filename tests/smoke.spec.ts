import { expect, test, type Page } from "@playwright/test";

const PAGES = ["/", "/projects", "/projects/vaultly", "/blog", "/about", "/resume", "/contact"];

// Fails the test on any console error or uncaught exception.
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

for (const path of PAGES) {
  test(`${path} loads cleanly and fits the screen`, async ({ page }) => {
    const errors = watchErrors(page);
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    // On phones the links sit behind the menu button.
    const menu = page.getByRole("button", { name: "Menu" });
    if (await menu.isVisible()) await menu.click();
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link")).toHaveText([
      "Projects",
      "Blog",
      "About",
      "Résumé",
    ]);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "page scrolls sideways").toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("every project page loads from the list", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/projects");
  const links = await page.locator(".rows a").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
  expect(links.length).toBeGreaterThan(0);
  for (const href of links) {
    const response = await page.goto(href);
    expect(response?.status(), href).toBe(200);
    await expect(page.getByRole("heading", { level: 2, name: "What I built" })).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("an unknown address shows the 404 page", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Page not found");
});

test("the technology filter narrows the project list", async ({ page }) => {
  await page.goto("/projects");
  test.skip((await page.locator(".filter").count()) === 0, "no technology is shared by two projects");
  const rows = page.locator(".rows > li");
  const total = await rows.count();
  const filter = page.getByRole("group", { name: "Filter by technology" });

  await filter.getByRole("button", { name: "Vue.js" }).click();
  await expect(filter.getByRole("button", { name: "Vue.js" })).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveURL(/stack=Vue\.js/);
  const shown = await page.locator(".rows > li:not([hidden])").count();
  expect(shown).toBeGreaterThan(0);
  expect(shown).toBeLessThan(total);
  await expect(page.locator(".filter-count")).toHaveText(`${shown} of ${total} projects`);

  await filter.getByRole("button", { name: "All" }).click();
  await expect(page.locator(".rows > li:not([hidden])")).toHaveCount(total);
});

test("the contents list links to sections on the page", async ({ page }) => {
  await page.goto("/projects/vaultly");
  const toc = page.getByRole("navigation", { name: "On this page" });
  const hrefs = await toc.getByRole("link").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
  expect(hrefs.length).toBeGreaterThanOrEqual(3);
  for (const href of hrefs) await expect(page.locator(href)).toHaveCount(1);
});

test("the copy button copies the email address", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "clipboard permissions are Chromium only");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/contact");
  const email = (await page.locator('.actions a[href^="mailto:"]').getAttribute("href"))!.slice(7);
  await page.getByRole("button", { name: "Copy address" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(email);
});

test("the copy button keeps its width and announces the result", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "clipboard permissions are Chromium only");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/contact");
  const button = page.getByRole("button", { name: "Copy address" });
  const before = (await button.boundingBox())!.width;
  await button.click();
  const copied = page.getByRole("button", { name: "Copied" });
  await expect(copied).toBeVisible();
  expect((await copied.boundingBox())!.width).toBe(before);
  await expect(page.locator("main").getByRole("status")).toHaveText("Email address copied");
});

test("a project row is one target with a short link name", async ({ page }) => {
  await page.goto("/projects");
  const row = page.locator(".rows > li").first();
  const link = row.getByRole("link");
  await expect(link).toHaveCount(1);
  await expect(link).toHaveAccessibleName("Vaultly");
  // The link covers the row, so click the summary's position, not the element.
  const summary = (await row.locator(".row-main > span").first().boundingBox())!;
  await page.mouse.click(summary.x + 10, summary.y + 10);
  await expect(page).toHaveURL(/\/projects\/vaultly$/);
});

test("the project screenshot shows whole", async ({ page }) => {
  await page.goto("/projects/vaultly");
  const image = page.locator(".shot img");
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  const ratios = await image.evaluate((img: HTMLImageElement) => ({
    file: img.naturalWidth / img.naturalHeight,
    shown: img.clientWidth / img.clientHeight,
    fit: getComputedStyle(img).objectFit,
  }));
  expect(ratios.fit).toBe("fill");
  expect(Math.abs(ratios.file - ratios.shown)).toBeLessThan(0.02);
});

test("the contents list reaches its last section at the end of the page", async ({ page, isMobile }) => {
  test.skip(isMobile, "checked at a tall desktop size");
  await page.goto("/projects/vaultly");
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const toc = page.getByRole("navigation", { name: "On this page" });
  await expect(toc.getByRole("link").last()).toHaveAttribute("aria-current", "location");
});

for (const width of [961, 1024, 1100]) {
  test(`the side rail fits at ${width}px`, async ({ page, isMobile }) => {
    test.skip(isMobile, "a desktop width");
    await page.setViewportSize({ width, height: 800 });
    for (const path of ["/resume", "/about", "/projects/vaultly"]) {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `${path} scrolls sideways`).toBeLessThanOrEqual(0);
    }
  });
}

test("following a project keeps working across pages", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/projects");
  const first = page.locator(".rows a").first();
  const title = (await first.textContent())!.trim();
  await first.click();
  await expect(page.locator("h1")).toHaveText(title);
  // A Next link only appears when there is another project.
  if ((await page.locator("a.next").count()) > 0) {
    await page.locator("a.next").click();
    await expect(page.locator("h1")).not.toHaveText(title);
  }
  await page.locator("a.back").click();
  await expect(page).toHaveURL(/\/projects$/);
  expect(errors).toEqual([]);
});

test("the phone menu opens, closes and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "the menu button only shows on phones");
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu" });
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(nav).toBeHidden();

  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect(nav).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(nav).toBeHidden();
  await expect(menu).toBeFocused();

  await menu.click();
  await nav.getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(nav).toBeHidden();
  const header = await page.locator("header").boundingBox();
  expect(header!.height, "header stays one line").toBeLessThan(90);
});

test("the phone menu closes when focus moves past the header", async ({ page, isMobile }) => {
  test.skip(!isMobile, "the menu button only shows on phones");
  await page.goto("/projects/vaultly");
  const menu = page.getByRole("button", { name: "Menu" });
  const nav = page.getByRole("navigation", { name: "Main" });
  await menu.click();
  await expect(nav).toBeVisible();
  await page.getByRole("link", { name: "Projects" }).last().focus();
  await expect(nav).toBeHidden();
});

test.describe("colour theme", () => {
  const ground = (page: Page) => page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
  const LIGHT = "rgb(248, 246, 242)";
  const DARK = "rgb(10, 11, 10)";

  const choose = (page: Page, name: string) => page.getByRole("radio", { name, exact: true }).check();

  for (const [scheme, colour] of [["light", LIGHT], ["dark", DARK]] as const) {
    test(`follows a ${scheme} system by default`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto("/");
      expect(await ground(page)).toBe(colour);
      expect(await page.evaluate(() => localStorage.getItem("theme"))).toBeNull();
    });
  }

  test("defaults to System in the footer", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("group", { name: "Colour theme" }).getByRole("radio")).toHaveCount(3);
    await expect(page.getByRole("radio", { name: "System", exact: true })).toBeChecked();
    await expect(page.locator("header .theme-switch")).toHaveCount(0);
  });

  test("a choice survives a reload and can return to the system", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    await choose(page, "Dark");
    await expect.poll(() => ground(page)).toBe(DARK);
    await page.reload();
    expect(await ground(page)).toBe(DARK);
    await expect(page.getByRole("radio", { name: "Dark", exact: true })).toBeChecked();

    await choose(page, "Light");
    await expect.poll(() => ground(page)).toBe(LIGHT);
    expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("light");

    await choose(page, "System");
    await expect.poll(() => page.evaluate(() => localStorage.getItem("theme"))).toBeNull();
    await page.emulateMedia({ colorScheme: "dark" });
    await expect.poll(() => ground(page)).toBe(DARK);
  });

  test("the browser bar keeps a chosen theme across pages", async ({ page }) => {
    const bar = () => page.evaluate(() => document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content);
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    await choose(page, "Dark");
    await expect.poll(bar).toBe(DARK);
    await page.getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect.poll(bar).toBe(DARK);
    await choose(page, "System");
    await expect.poll(() => page.locator("meta[data-chosen-theme]").count()).toBe(0);
  });

  test("changing theme fades the whole page and then cleans up", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const fade = await page.evaluate(async () => {
      document.querySelector<HTMLInputElement>('input[value="dark"]')!.click();
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      return document.getAnimations().map((animation) => ({
        pseudo: (animation.effect as KeyframeEffect).pseudoElement,
        duration: animation.effect!.getComputedTiming().duration,
      }));
    });
    expect(fade).toContainEqual({ pseudo: "::view-transition-new(root)", duration: 450 });
    expect(fade.some(({ pseudo }) => pseudo?.includes("site-header"))).toBe(false);
    await expect.poll(() => page.evaluate(() => "themeChanging" in document.documentElement.dataset)).toBe(false);
    expect(await ground(page)).toBe(DARK);
  });

  test("a choice reaches other open tabs", async ({ page, context }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    const other = await context.newPage();
    await other.emulateMedia({ colorScheme: "light" });
    await other.goto("/");
    await expect(other.getByRole("radio", { name: "System", exact: true })).toBeChecked();
    await choose(page, "Dark");
    await expect.poll(() => ground(other)).toBe(DARK);
    await expect(other.getByRole("radio", { name: "Dark", exact: true })).toBeChecked();
  });

  test("the selected option stays marked in high contrast mode", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto("/");
    const background = (option: string) =>
      page.locator(`[data-option="${option}"]`).evaluate((el) => getComputedStyle(el).backgroundColor);
    await expect.poll(() => background("system")).not.toBe(await background("light"));
  });
});

test("without scripts the links stay visible", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link")).toHaveCount(4);
  await expect(page.locator(".menu-toggle")).toBeHidden();
  await context.close();
});
