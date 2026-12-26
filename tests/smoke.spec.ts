import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const PAGES = [
  "/",
  "/work",
  "/work/agent-governance",
  "/work/map-tool",
  "/work/vaultly",
  "/notes",
  "/notes/umask-077",
  "/notes/kms-4kb",
  "/notes/bind-mount-inode",
  "/til",
  "/uses",
  "/shaped",
  "/about",
];

// Fails the test on any console error or uncaught exception.
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

const sideways = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

// On a phone the links are behind the Menu button.
async function openMenu(page: Page, isMobile: boolean) {
  if (isMobile) await page.getByRole("button", { name: "Menu" }).click();
}

for (const path of PAGES) {
  test(`${path} loads cleanly and fits the screen`, async ({ page, isMobile }) => {
    const errors = watchErrors(page);
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await openMenu(page, isMobile);
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link")).toHaveText([
      "Work",
      "Notes",
      "About",
    ]);
    expect(await sideways(page), "page scrolls sideways").toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("the current page is marked in the header", async ({ page, isMobile }) => {
  const nav = page.getByRole("navigation", { name: "Main" });
  await page.goto("/work");
  await openMenu(page, isMobile);
  await expect(nav.getByRole("link", { name: "Work", exact: true })).toHaveAttribute("aria-current", "page");
  // A story belongs to Work, but isn't the page the link leads to.
  await page.goto("/work/map-tool");
  await openMenu(page, isMobile);
  await expect(nav.getByRole("link", { name: "Work", exact: true })).toHaveAttribute("aria-current", "true");
  await expect(nav.getByRole("link", { name: "Notes", exact: true })).not.toHaveAttribute("aria-current");
});

test("the name gives way to the GitHub handle when pointed at, and still reads as the name", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "pointing needs a mouse");
  await page.goto("/work");
  const name = page.locator(".top-name");
  await expect(name).toHaveAccessibleName("Shravan Kumar");
  const shown = (part: string) => name.locator(part).evaluate((el) => getComputedStyle(el).opacity);
  expect(await shown(".name-swap-alt")).toBe("0");
  await name.hover();
  await expect.poll(() => shown(".name-swap-alt")).toBe("1");
  await expect.poll(() => shown(".name-swap-main")).toBe("0");
  await expect(name.locator(".name-swap-alt")).toHaveText("@shravan-7");
  await page.mouse.move(0, 400);
  await expect.poll(() => shown(".name-swap-main")).toBe("1");
  // Reached from the keyboard it stays the name.
  await page.locator(".skip").focus();
  await page.keyboard.press("Tab");
  await expect(name).toBeFocused();
  await page.waitForTimeout(300);
  expect(await shown(".name-swap-main")).toBe("1");
});

test("the footer links to GitHub, LinkedIn and X in new tabs, and Notes links to the feed", async ({ page }) => {
  await page.goto("/notes");
  const footer = page.locator("body > footer");
  const links = footer.getByRole("link");
  await expect(links).toHaveText([/^GitHub/, /^LinkedIn/, /^X/]);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
    await expect(link).toContainText("(opens in a new tab)");
  }
  await expect(footer).not.toContainText(/gmail|Shravan Kumar|\d{4}/);
  await expect(page.locator(".page-head").getByRole("link", { name: /Notes feed/ })).toHaveAttribute(
    "href",
    "/feed.xml",
  );
});

test("About links to the résumé PDF, which is there", async ({ page, request }) => {
  await page.goto("/about");
  const link = page.locator(".resume-pdf a");
  await expect(link).toHaveAttribute("href", "/resume.pdf");
  const pdf = await request.get("/resume.pdf");
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
});

test("on a phone the header is one line, and the menu opens, closes and leads on", async ({ page, isMobile }) => {
  test.skip(!isMobile, "the menu is for phones");
  await page.goto("/");
  // Three lines, heard as Menu, that turn into an × while it is open.
  const menu = page.locator(".nav-toggle");
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(page.getByRole("button", { name: "Menu", exact: true })).toBeVisible();
  const name = await page.locator(".top-name").boundingBox();
  const button = await menu.boundingBox();
  expect(Math.abs(name!.y + name!.height / 2 - (button!.y + button!.height / 2))).toBeLessThan(8);
  expect(button!.height).toBeGreaterThanOrEqual(44);
  await expect(nav.getByRole("link", { name: "Work", exact: true })).toBeHidden();

  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect
    .poll(() =>
      page
        .locator(".nav-burger path")
        .first()
        .evaluate((el) => getComputedStyle(el).rotate),
    )
    .toBe("45deg");
  // A card under the button, not a page of its own; the page steps back.
  const card = (await page.locator("#nav-links").boundingBox())!;
  expect(card.width).toBeLessThanOrEqual(15 * 16 + 1);
  expect(card.height).toBeLessThan(400);
  await expect
    .poll(() => page.locator("main").evaluate((el) => Number(getComputedStyle(el).opacity)))
    .toBeLessThan(0.5);
  // Tab stays in the menu rather than reaching the page it covers.
  await nav.getByRole("link", { name: "About", exact: true }).focus();
  await page.keyboard.press("Tab");
  expect(await page.evaluate(() => !!document.activeElement?.closest("main, body > footer"))).toBe(false);
  await expect(page.locator(".skip")).toHaveJSProperty("inert", true);
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");

  await menu.click();
  await nav.getByRole("link", { name: "Notes", exact: true }).click();
  await expect(page).toHaveURL(/\/notes\/?$/);
  await expect(page.getByRole("button", { name: "Menu", exact: true })).toHaveAttribute("aria-expanded", "false");
});

test("back links keep the arrow beside the word, and drawings keep clear of the gutters", async ({
  page,
  isMobile,
}) => {
  // Layout only: with motion, the page is still rising in between the two
  // measurements.
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/work/agent-governance", "/notes/umask-077"]) {
    await page.goto(path);
    const link = (await page.locator(".back a").boundingBox())!;
    const arrow = (await page.locator(".back a svg").boundingBox())!;
    expect(link.height, path).toBeLessThan(30);
    expect(Math.abs(arrow.y + arrow.height / 2 - (link.y + link.height / 2)), path).toBeLessThan(4);
  }

  test.skip(isMobile, "the gutters are for wide screens");
  await page.goto("/work/agent-governance");
  const contents = (await page.locator(".contents").boundingBox())!;
  const note = (await page.locator(".prose > .margin-note").first().boundingBox())!;
  for (const drawing of await page.locator(".prose > .diagram").all()) {
    const box = (await drawing.boundingBox())!;
    expect(box.x).toBeGreaterThan(contents.x + contents.width + 16);
    expect(box.x + box.width).toBeLessThan(note.x - 16);
  }
});

test("a story's facts sit under its heading, ending with its length", async ({ page }) => {
  await page.goto("/work/vaultly");
  const facts = page.locator(".page-head .facts-line span");
  await expect(facts).toHaveCount(4);
  await expect(facts.last()).toHaveText(/^\d+ min read$/);

  // Short facts never break inside themselves; lines break between facts.
  await page.goto("/work/map-tool");
  for (const fact of await page.locator(".page-head .facts-line span").all()) {
    const text = (await fact.textContent())!;
    if (text.length > 24) continue;
    expect((await fact.boundingBox())!.height, text).toBeLessThan(30);
  }
  // Lists in a story use the same ruled strokes as every other list.
  const list = page.locator(".prose ul").first();
  expect(await list.evaluate((el) => getComputedStyle(el).listStyleType)).toBe("none");
  expect(
    await list
      .locator("li")
      .first()
      .evaluate((el) => getComputedStyle(el, "::before").borderTopStyle),
  ).toBe("solid");
  // Stories describe themselves to search engines as articles.
  const data = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(data.some((json) => JSON.parse(json)["@type"] === "Article")).toBe(true);
});

test("About puts the work first and life off the clock last", async ({ page }) => {
  await page.goto("/about");
  await expect(page.locator(".about > .section > h2")).toHaveText([
    "Now",
    "How I work",
    "Work with me",
    "Résumé",
    "Off the clock",
  ]);
});

test("each entry says what came of it under its row, and stories show their drawing on the Work page", async ({
  page,
}) => {
  await page.goto("/");
  const work = page.getByRole("region", { name: "Work", exact: true }).locator(".row");
  await expect(work.locator(".row-note")).toHaveCount(await work.count());
  // The title, hairline and year still share the first line.
  for (const row of await work.all()) {
    const title = (await row.locator(".row-title").boundingBox())!;
    const year = (await row.locator(".row-end").boundingBox())!;
    expect(Math.abs(title.y + title.height - (year.y + year.height))).toBeLessThan(6);
  }
  await page.goto("/work");
  await expect(page.locator(".work-item > .sketch:visible")).toHaveCount(3);
});

test("on a touch screen a tap takes the headline apart, and it settles back", async ({ page, isMobile }) => {
  test.skip(!isMobile, "a mouse has hover for this");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const apart = page.locator(".apart");
  await apart.tap();
  await expect(apart).toHaveAttribute("data-apart", "");
  await expect
    .poll(() =>
      apart
        .locator("span")
        .nth(1)
        .evaluate((el) => getComputedStyle(el).transform),
    )
    .not.toBe("none");
  await expect(apart).not.toHaveAttribute("data-apart", "", { timeout: 3000 });
  const transform = () =>
    apart
      .locator("span")
      .nth(1)
      .evaluate((el) => getComputedStyle(el).transform);
  await expect.poll(transform).toBe("none");

  // With reduced motion a tap leaves the letters where they are.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await apart.tap();
  await expect(apart).toHaveAttribute("data-apart", "");
  expect(await transform()).toBe("none");
});

test("the home page can be taken apart, says what each part is, and goes back together", async ({ page }) => {
  await page.goto("/");
  const notes = page.locator(".part-note");
  const height = () => page.locator(".home").evaluate((el) => el.getBoundingClientRect().height);
  const whole = await height();
  await expect(notes.first()).toBeHidden();

  await page.getByRole("button", { name: "Take this page apart" }).click();
  await expect(notes).toHaveCount(5);
  for (const note of await notes.all()) await expect(note).toBeVisible();
  // Measured in this browser, not written down.
  await expect(page.locator(".page-cost")).toHaveText(/^The whole page is \d+ files and \d+\skB/);
  // The numbers sit on the screen, and nothing that slides makes it scroll.
  expect((await page.locator(".part-number").first().boundingBox())!.x).toBeGreaterThanOrEqual(0);
  expect(await sideways(page)).toBeLessThanOrEqual(0);
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);

  // The button at the end leads back to the one at the top.
  await notes.last().getByRole("button", { name: "Put it back together" }).click();
  await expect(notes.first()).toBeHidden();
  await expect(page.getByRole("button", { name: "Take this page apart" })).toBeFocused();
  expect(await height()).toBeCloseTo(whole, 0);

  await page.keyboard.press("Enter");
  await expect(notes.first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(notes.first()).toBeHidden();
});

test("the home page lists notes once there are a few, and repeats no links", async ({ page }) => {
  await page.goto("/notes");
  const notes = await page.locator(".note-list > li").count();
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Notes" })).toHaveCount(notes >= 2 ? 1 : 0);
  await expect(page.getByRole("region", { name: "Elsewhere" })).toHaveCount(0);
});

test("a long story lists its sections beside the text, and each jumps to its heading", async ({ page, isMobile }) => {
  test.skip(isMobile, "narrow screens leave the list out");
  await page.goto("/work/agent-governance");
  const contents = page.getByRole("navigation", { name: "On this page" }).getByRole("link");
  await expect(contents).toHaveCount(9);
  await contents.filter({ hasText: "What broke" }).click();
  await expect(page).toHaveURL(/#what-broke$/);
  const top = await page.locator("#what-broke").evaluate((h) => h.getBoundingClientRect().top);
  expect(top).toBeGreaterThan(0);
  expect(top).toBeLessThan(100);
});

test("the list marks the section being read", async ({ page, isMobile }) => {
  test.skip(isMobile, "narrow screens fold the list away");
  await page.goto("/work/agent-governance");
  const contents = page.getByRole("navigation", { name: "On this page" });
  await page
    .locator("#the-deployment-setup")
    .evaluate((h) => scrollTo(0, h.getBoundingClientRect().top + scrollY - 100));
  await expect(contents.locator("[aria-current=location]")).toHaveText("The deployment setup");
  await expect(contents.locator("[aria-current]")).toHaveCount(1);
});

test("on a phone, a long story folds its sections under the summary", async ({ page, isMobile }) => {
  test.skip(!isMobile, "wide screens list them beside the text");
  await page.goto("/work/agent-governance");
  const fold = page.locator(".contents-fold");
  await fold.getByText("On this page").click();
  const links = page.getByRole("navigation", { name: "On this page" }).getByRole("link");
  await expect(links).toHaveCount(9);
  await links.filter({ hasText: "What broke" }).click();
  await expect(page).toHaveURL(/#what-broke$/);
  await page.goto("/work/map-tool");
  await expect(page.locator(".contents-fold")).toHaveCount(0);
});

test("on Work, every entry shows its first three points", async ({ page }) => {
  await page.goto("/work");
  await expect(page.locator("#agent-governance .points li")).toHaveCount(3);
  await expect(page.locator("#audience-app .points li")).toHaveCount(3);
});

test("the audit chain in the story can be broken by hand, and the signature catches the cover-up", async ({ page }) => {
  await page.goto("/work/agent-governance");
  const lab = page.locator("figure[data-lab]");
  const status = lab.getByRole("status");
  await expect(status).toContainText("Intact.");
  await expect(lab.locator(".diagram-frame")).toBeHidden();
  await lab.getByRole("textbox").fill("agent-7 called read-report: denied");
  await expect(status).toContainText("Broken at event 3");
  await lab.getByRole("button", { name: "Recompute every hash after it" }).click();
  await expect(status).toContainText("the chain agrees with itself");
  await expect(status).toContainText("Doesn’t verify.");
  await lab.getByRole("button", { name: "Start over" }).click();
  await expect(status).toContainText("Verifies.");
});

test("Vaultly's refresh tokens can be copied and replayed by hand, and the replay ends every session", async ({
  page,
}) => {
  await page.goto("/work/vaultly");
  const lab = page.locator("figure[data-lab='token-rotation']");
  const status = lab.getByRole("status");
  const press = (name: string) => lab.getByRole("button", { name }).click();
  await expect(lab.locator(".diagram-frame")).toBeHidden();
  await expect(status).toContainText("This browser and your phone.");
  await press("Copy the cookie");
  await press("Refresh in this browser");
  await expect(status).toContainText("this browser gets token 2");
  await press("Refresh with the copy");
  await expect(status).toContainText("someone has a copy");
  await expect(status).toContainText("Nobody.");
  await expect(lab.locator("li[data-state='ended']")).toHaveCount(2);

  // With the old lookup, a copy that refreshes first keeps its session.
  await press("Start over");
  await lab.getByLabel("Use the old lookup, which skipped used tokens").check();
  await press("Copy the cookie");
  await press("Refresh with the copy");
  await press("Refresh in this browser");
  await expect(status).toContainText("nobody is told");
  await expect(status).toContainText("The copy and your phone.");
  // The button pressed turned itself off, so focus moved on.
  await expect(lab.getByRole("button", { name: "Start over" })).toBeFocused();
});

test("a lab takes its drawing's place without moving the text below", async ({ page }) => {
  await page.route(/-lab\..*\.js$/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    await route.continue();
  });
  for (const path of ["/work/vaultly", "/work/agent-governance"]) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    const figure = page.locator("figure[data-lab]");
    const before = await figure.evaluate((el) => (el as HTMLElement).offsetHeight);
    await expect(figure.locator(".lab")).toBeVisible();
    expect(Math.abs((await figure.evaluate((el) => (el as HTMLElement).offsetHeight)) - before), path).toBeLessThan(48);
  }
});

test("the Copy button copies, and on a touch screen sits clear of the code", async ({ page, context, isMobile }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/notes/kms-4kb");
  const block = page.locator(".code").first();
  const button = block.getByRole("button", { name: "Copy code" });
  if (isMobile) {
    const [copy, pre] = [(await button.boundingBox())!, (await block.locator("pre").boundingBox())!];
    expect(copy.y + copy.height).toBeLessThanOrEqual(pre.y);
  }
  await block.hover();
  await button.click();
  await expect(block.locator(".copy-label")).toHaveText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("createHash");
});

test("a drawing not yet scrolled to prints whole", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/notes/kms-4kb");
  const figure = page.locator("figure[data-ink]").first();
  await expect(figure).not.toHaveAttribute("data-inked");
  await page.emulateMedia({ media: "print" });
  for (const ink of await figure.locator(".ink").all()) await expect(ink).toHaveCSS("clip-path", "none");
});

test("copy is set with curly quotes", async ({ page }) => {
  for (const path of ["/", "/work", "/about", "/til", "/notes/umask-077", "/work/agent-governance", "/work/vaultly"]) {
    await page.goto(path);
    const straight = await page.evaluate(() => {
      const copy = document.body.cloneNode(true) as HTMLElement;
      copy.querySelectorAll("script, style, pre, code").forEach((el) => el.remove());
      return copy.textContent!.match(/.{0,20}["'].{0,20}/g) ?? [];
    });
    expect(straight, path).toEqual([]);
  }
});

test("each section of a note or story has a link that copies its address", async ({ page, context, isMobile }) => {
  test.skip(isMobile, "the links are for a pointer");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/notes/umask-077");
  const heading = page.locator(".prose h2").nth(1);
  const link = heading.locator(".section-link");
  await expect(link).toHaveCSS("opacity", "0");
  await heading.hover();
  await expect(link).toHaveCSS("opacity", "1");
  await link.click();
  const id = await heading.getAttribute("id");
  await expect(page).toHaveURL(new RegExp(`#${id}$`));
  await expect(link).toHaveAttribute("data-done", "");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(page.url());
});

test("notes say how I know, and short lessons have a page of their own", async ({ page }) => {
  await page.goto("/notes/kms-4kb");
  await expect(page.locator(".evidence")).toContainText("real AWS account");
  await page.goto("/notes");
  await page.getByRole("link", { name: "Today I learned" }).click();
  await expect(page).toHaveURL(/\/til$/);
  const entries = page.locator(".til-list > li");
  expect(await entries.count()).toBeGreaterThanOrEqual(10);
  const dates = await entries.locator("time").evaluateAll((all) => all.map((t) => t.getAttribute("datetime")!));
  expect(dates).toEqual([...dates].sort().reverse());
});

test("Vaultly keeps a devlog, and About links to what I build with", async ({ page }) => {
  await page.goto("/work/vaultly");
  await expect(page.locator("#devlog")).toBeVisible();
  await page.goto("/about");
  await page.getByRole("link", { name: "What I use" }).click();
  await expect(page).toHaveURL(/\/uses$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Uses");
});

test("what shaped how I build is linked once it has a few entries, and each says why", async ({ page, request }) => {
  await page.goto("/shaped");
  const entries = page.locator(".til-list > li");
  const ready = (await entries.count()) >= 3;
  await expect(page.locator("meta[name=robots][content=noindex]")).toHaveCount(ready ? 0 : 1);
  expect((await (await request.get("/sitemap.xml")).text()).includes("/shaped<")).toBe(ready);
  for (const entry of await entries.all()) {
    await expect(entry.locator(".shaped-title")).not.toBeEmpty();
    await expect(entry.locator("p").last()).not.toBeEmpty();
  }
  await page.goto("/about");
  await expect(page.getByRole("link", { name: "What shaped how I build" })).toHaveCount(ready ? 1 : 0);
});

test("About says what I'm on now, and links to both projects", async ({ page }) => {
  await page.goto("/about");
  const now = page.getByRole("region", { name: "Now" });
  await expect(now.getByRole("link", { name: "the AI agent governance platform" })).toHaveAttribute(
    "href",
    "/work/agent-governance",
  );
  await expect(now.getByRole("link", { name: "Vaultly" })).toHaveAttribute("href", "/work/vaultly");
  await expect(now.getByText(/^Updated \w+ \d{4}/)).toBeVisible();
});

test("each principle on About links to where it happened", async ({ page }) => {
  await page.goto("/about");
  const links = page.getByRole("region", { name: "How I work" }).locator(".proof a");
  await expect(links).toHaveCount(4);
  for (const href of await links.evaluateAll((all) => all.map((a) => a.getAttribute("href")!))) {
    const [path, hash] = href.split("#");
    const response = await page.goto(path);
    expect(response!.status(), href).toBe(200);
    if (hash) await expect(page.locator(`#${hash}`), href).toHaveCount(1);
  }
});

test("stories and notes end with a way to get in touch", async ({ page }) => {
  for (const path of ["/work/agent-governance", "/work/map-tool", "/work/vaultly", "/notes/umask-077"]) {
    await page.goto(path);
    const closing = page.locator(".closing");
    await expect(closing, path).toBeVisible();
    await expect(closing.getByRole("link", { name: /shravank120@gmail\.com/ }), path).toHaveAttribute(
      "href",
      /^mailto:/,
    );
  }
});

test("Write to me on the home page starts an email, and the address can be copied", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await expect(page.locator(".status-line").getByRole("link", { name: "Write to me" })).toHaveAttribute(
    "href",
    "mailto:shravank120@gmail.com",
  );
  await page.getByRole("button", { name: "Copy the address" }).click();
  await expect(page.locator(".copy-address")).toContainText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("shravank120@gmail.com");
  await expect(page.locator(".copy-address")).toContainText("Copy the address");
});

test("Vaultly links to its code, and folds the older part of its devlog", async ({ page }) => {
  for (const path of ["/work", "/work/vaultly"]) {
    await page.goto(path);
    await expect(page.getByRole("link", { name: /^Read the code/ }), path).toHaveAttribute(
      "href",
      "https://github.com/shravan-7/vaultly",
    );
  }
  const older = page.locator(".fold li").last();
  await expect(older).toBeHidden();
  await page.getByText("Before the first release").click();
  await expect(older).toBeVisible();
});

test("an entry reached from the home page is marked, and the rows are easy to tap", async ({ page, isMobile }) => {
  await page.goto("/");
  const row = page.locator('.row[href^="/work#"]').first();
  if (isMobile) expect((await row.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await row.click();
  await expect(page).toHaveURL(/\/work#/);
  const target = page.locator(".work-item:target");
  await expect(target).toHaveCount(1);
  expect(await target.evaluate((el) => getComputedStyle(el, "::before").content)).not.toBe("none");
});

test("every story opens from the Work page and links to the next", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/work");
  const stories = page.getByRole("link", { name: /^Read the full story: / });
  const count = await stories.count();
  expect(count).toBeGreaterThan(1);
  for (let i = 0; i < count; i++) {
    await page.goto("/work");
    await stories.nth(i).click();
    await expect(page).toHaveURL(/\/work\/[a-z-]+$/);
    await expect(page.locator(".prose h2").first()).toBeVisible();
    await expect(page.locator(".next a")).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("the home page lists all the work in one line each, the stories marked", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("Curious how it all works, down to the last part.");
  const work = page.getByRole("region", { name: "Work", exact: true }).getByRole("link");
  await expect(work).toHaveCount(6);
  await expect(page.locator(".rows .tag")).toHaveCount(3);
  // Stories open their page; the rest lead to their place on the Work page.
  await expect(work.filter({ hasText: "story" }).first()).toHaveAttribute("href", /^\/work\/[a-z-]+$/);
  await expect(work.filter({ hasNotText: "story" }).first()).toHaveAttribute("href", /^\/work#/);
});

test("every page reads in one narrow column", async ({ page, isMobile }) => {
  test.skip(isMobile, "a phone is narrower than the column");
  for (const path of [
    "/",
    "/work",
    "/work/agent-governance",
    "/notes",
    "/notes/umask-077",
    "/about",
    "/nothing-here",
  ]) {
    await page.goto(path);
    const width = await page.locator(".page").evaluate((el) => el.getBoundingClientRect().width);
    expect(width, path).toBeLessThanOrEqual(38 * 16);
  }
});

test("each story opens with what it is, what I did and what came of it", async ({ page }) => {
  for (const path of ["/work/agent-governance", "/work/map-tool", "/work/vaultly"]) {
    await page.goto(path);
    await expect(page.locator(".in-short dt"), path).toHaveText(["What it is", "What I did", "What came of it"]);
  }
});

test("margin notes sit in the margin on a wide screen and inline on a phone", async ({ page, isMobile }) => {
  await page.goto("/work/agent-governance");
  const note = page.locator(".prose .margin-note").first();
  const text = page.locator(".prose > p").first();
  const [n, t] = [(await note.boundingBox())!, (await text.boundingBox())!];
  if (isMobile) expect(n.x).toBeLessThan(t.x + t.width);
  else expect(n.x).toBeGreaterThan(t.x + t.width);
});

// A drawing that can be played with (figure[data-lab]) swaps its still
// drawing for the working one, and has a test of its own.
test("each drawing shows whole, in the shape that fits", async ({ page }) => {
  for (const path of ["/work/agent-governance", "/work/map-tool", "/work/vaultly", "/notes/umask-077"]) {
    await page.goto(path);
    for (const frame of await page.locator("figure.diagram:not([data-lab]) .diagram-frame").all()) {
      const svg = frame.locator("svg:visible");
      await expect(svg).toHaveCount(1);
      const [f, s] = [(await frame.boundingBox())!, (await svg.boundingBox())!];
      expect(s.width, `${path}: the drawing is cut off`).toBeLessThanOrEqual(f.width + 1);
    }
  }
});

test("each drawing has a text description", async ({ page }) => {
  for (const path of ["/work/agent-governance", "/work/map-tool", "/work/vaultly", "/notes/umask-077"]) {
    await page.goto(path);
    const drawings = page.locator("figure.diagram .diagram-frame > svg");
    expect(await drawings.count()).toBeGreaterThan(0);
    for (const svg of await drawings.all()) {
      await expect(svg).toHaveAttribute("role", "img");
      expect((await svg.getAttribute("aria-label"))!.length).toBeGreaterThan(40);
    }
  }
});

test("the ink in a drawing draws in once it scrolls into view", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/work/agent-governance");
  const figure = page.locator("figure.diagram:not([data-lab])").first();
  // Wide screens show the wide shape of the drawing, phones the narrow one.
  const clip = () => figure.locator("svg:visible .ink").evaluate((el) => getComputedStyle(el).clipPath);
  expect(await clip()).toBe("inset(0px 100% 0px 0px)");
  await figure.scrollIntoViewIfNeeded();
  await expect(figure).toHaveAttribute("data-inked", "");
  await expect.poll(clip).toBe("none");
});

test("with reduced motion the ink is there from the start", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/work/agent-governance");
  const ink = page.locator("figure.diagram .ink").first();
  expect(await ink.evaluate((el) => getComputedStyle(el).clipPath)).toBe("none");
});

test("every story is drawn, not photographed, and the home page lists them in words", async ({ page }) => {
  for (const path of ["/work/agent-governance", "/work/map-tool", "/work/vaultly"]) {
    await page.goto(path);
    await expect(page.locator(".shot"), path).toHaveCount(0);
  }
  await page.goto("/");
  await expect(page.locator(".sketch")).toHaveCount(0);
});

test("pages carry the security headers, and hashed files are kept for a year", async ({ request }) => {
  const response = await request.get("/");
  const headers = response.headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  const asset = (await response.text()).match(/\/_astro\/[^"]+\.css/)![0];
  expect((await request.get(asset)).headers()["cache-control"]).toContain("immutable");
});

test("only the site's own scripts run: its inline ones are listed by hash, and others are refused", async ({
  page,
}) => {
  const response = await page.goto("/");
  const scriptSrc = response!.headers()["content-security-policy"].match(/script-src ([^;]+)/)![1];
  expect(scriptSrc).not.toContain("'unsafe-inline'");
  expect(scriptSrc).toMatch(/'sha256-/);
  // The theme script before the first paint ran.
  await expect(page.locator("html")).toHaveAttribute("data-js", "");
  // A script written into the page afterwards did not.
  const ran = await page.evaluate(() => {
    const script = document.createElement("script");
    script.textContent = "window.injected = true";
    document.body.append(script);
    return "injected" in window;
  });
  expect(ran).toBe(false);
});

test("a page's parts rise in one after another, on the first page and the next", async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  // The animation and delay of each entry in a list, and of the header.
  const arrival = (selector: string) =>
    page
      .locator(selector)
      .evaluateAll((els) =>
        els.map((el) => `${getComputedStyle(el).animationName} ${getComputedStyle(el).animationDelay}`),
      );
  await page.goto("/notes");
  const notes = await arrival(".note-list > li");
  // The list is the page's second block, so its entries count on from one.
  expect(notes[0]).toBe("arrive 0.05s");
  expect(notes[1]).toBe("arrive 0.1s");
  expect(await arrival(".page-head")).toEqual(["arrive 0s"]);
  expect(await arrival("header.top")).toEqual(["none 0s"]);

  await openMenu(page, isMobile);
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  expect((await arrival(".page-head"))[0]).toBe("arrive 0s");

  // With reduced motion, nothing moves.
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect((await arrival(".page-head"))[0]).toBe("none 0s");
});

// axe checks contrast, names, landmarks and ARIA on every page, in both themes.
for (const theme of ["light", "dark"] as const) {
  test(`no accessibility problems axe can find, ${theme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    const problems: string[] = [];
    for (const path of PAGES) {
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page }).analyze();
      for (const v of violations) {
        problems.push(`${path}: ${v.id}, ${v.help} (${v.nodes.map((n) => n.target.join(" ")).join(", ")})`);
      }
    }
    expect(problems).toEqual([]);
  });
}

test("the résumé is on the About page, folded, with its PDF", async ({ page, request }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { name: "Résumé" })).toBeVisible();
  const job = page.getByRole("heading", { name: "Interas Labs, Software engineer" });
  await expect(job).toBeHidden();
  await page.getByText("Show the full résumé").click();
  await expect(job).toBeVisible();
  // Printing opens the fold, so a printed page carries the whole résumé.
  await page.reload();
  await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
  await expect(job).toBeVisible();
  const pdf = await request.get((await page.getByRole("link", { name: "Download it as a PDF" }).getAttribute("href"))!);
  expect(pdf.headers()["content-type"]).toContain("pdf");
});

test("an unknown address shows the 404 page", async ({ page }) => {
  const response = await page.goto("/nothing-here");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Nothing written on this page");
});

test("the notes feed lists the published note", async ({ request }) => {
  const feed = await (await request.get("/feed.xml")).text();
  expect(feed).toContain("<title>umask 077 and the file nobody could read</title>");
  expect(feed).toContain("/notes/umask-077");
});

test("the feed carries each note in full, readable without the site's styles", async ({ request }) => {
  const feed = await (await request.get("/feed.xml")).text();
  const items = feed.split("<item>").slice(1);
  expect(items.length).toBeGreaterThan(0);
  for (const item of items) expect(item).toMatch(/<content:encoded><!\[CDATA\[<p>[\s\S]+<\/p>/);
  // Drawings become their description and a link; links work from anywhere.
  expect(feed).toContain("<em>A drawing: ");
  expect(feed).not.toMatch(/<svg|class="copy"|section-link|href="\//);
});

for (const width of [320, 768, 1024, 1280]) {
  test(`nothing spills sideways at ${width}px`, async ({ page, isMobile }) => {
    test.skip(isMobile, "checked on the desktop project at set widths");
    await page.setViewportSize({ width, height: 900 });
    for (const path of PAGES) {
      await page.goto(path);
      expect(await sideways(page), `${path} at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test.describe("colour theme", () => {
  const ground = (page: Page) => page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
  const LIGHT = "rgb(250, 249, 245)";
  const DARK = "rgb(14, 14, 14)";

  const toggle = (page: Page) => page.getByRole("button", { name: "Dark theme" });
  const stored = (page: Page) => page.evaluate(() => localStorage.getItem("theme"));

  for (const [scheme, colour, pressed] of [
    ["light", LIGHT, "false"],
    ["dark", DARK, "true"],
  ] as const) {
    test(`follows a ${scheme} system by default`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto("/");
      expect(await ground(page)).toBe(colour);
      await expect(toggle(page)).toHaveAttribute("aria-pressed", pressed);
      expect(await stored(page)).toBeNull();
    });
  }

  test("one switch, whose icon is the theme a press goes to", async ({ page }) => {
    const opacity = (icon: string) =>
      toggle(page)
        .locator(icon)
        .evaluate((el) => getComputedStyle(el).opacity);
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    await expect(toggle(page)).toHaveCount(1);
    expect(await opacity(".to-dark")).toBe("1");
    expect(await opacity(".to-light")).toBe("0");
    await toggle(page).click();
    await expect.poll(() => opacity(".to-light")).toBe("1");
    await expect.poll(() => opacity(".to-dark")).toBe("0");
  });

  test("an override survives a reload, and switching back follows the system again", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    await toggle(page).click();
    await expect.poll(() => ground(page)).toBe(DARK);
    expect(await stored(page)).toBe("dark");
    await page.reload();
    expect(await ground(page)).toBe(DARK);
    await expect(toggle(page)).toHaveAttribute("aria-pressed", "true");

    // Back to the system's own theme: nothing is stored, so the site follows it.
    await toggle(page).click();
    await expect.poll(() => ground(page)).toBe(LIGHT);
    await expect.poll(() => stored(page)).toBeNull();
    await page.emulateMedia({ colorScheme: "dark" });
    await expect.poll(() => ground(page)).toBe(DARK);
    await expect(toggle(page)).toHaveAttribute("aria-pressed", "true");
  });

  test("the browser bar keeps a chosen theme across pages", async ({ page, isMobile }) => {
    const bar = () => page.evaluate(() => document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content);
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    await toggle(page).click();
    await expect.poll(bar).toBe(DARK);
    await page.evaluate(() => window.scrollTo(0, 0));
    await openMenu(page, isMobile);
    await page.getByRole("link", { name: "About", exact: true }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect.poll(bar).toBe(DARK);
    await toggle(page).click();
    await expect.poll(() => page.locator("meta[data-chosen-theme]").count()).toBe(0);
  });

  test("the tab's icon follows the theme on screen, with no download", async ({ page, isMobile }) => {
    // The tile's colour, drawn from the page's only icon tag: a second one
    // (the framework's own) would be the one the browser shows.
    const tile = () =>
      page.evaluate(async () => {
        const icons = document.querySelectorAll('link[rel~="icon"]');
        if (icons.length !== 1) return `${icons.length} icon tags`;
        const image = new Image();
        image.src = (icons[0] as HTMLLinkElement).href;
        await image.decode();
        const canvas = Object.assign(document.createElement("canvas"), { width: 32, height: 32 });
        const context = canvas.getContext("2d")!;
        context.drawImage(image, 0, 0, 32, 32);
        return context.getImageData(1, 16, 1, 1).data.slice(0, 3).join(", ");
      });
    const DARK_TILE = "20, 20, 19"; // the light theme's print
    const LIGHT_TILE = "237, 237, 237"; // the dark theme's print
    const downloads: string[] = [];
    page.on("request", (request) => {
      if (/icon[^/]*\.svg$/.test(new URL(request.url()).pathname)) downloads.push(request.url());
    });
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    expect(await tile()).toBe(LIGHT_TILE);
    await toggle(page).click();
    await expect.poll(tile).toBe(DARK_TILE);
    await page.evaluate(() => window.scrollTo(0, 0));
    await openMenu(page, isMobile);
    await page.getByRole("link", { name: "About", exact: true }).click();
    await expect(page).toHaveURL(/\/about$/);
    expect(await tile()).toBe(DARK_TILE);
    await page.reload();
    expect(await tile()).toBe(DARK_TILE);
    // Following the system again, it changes when the system does.
    await toggle(page).click();
    await expect.poll(tile).toBe(LIGHT_TILE);
    await page.emulateMedia({ colorScheme: "light" });
    await expect.poll(tile).toBe(DARK_TILE);
    expect(downloads).toEqual([]);
  });

  // What the page animates while the theme changes, read a few frames in.
  const changing = (page: Page) =>
    page.evaluate(async () => {
      document.querySelector<HTMLButtonElement>(".theme-switch")!.click();
      for (let i = 0; i < 6; i++) await new Promise(requestAnimationFrame);
      return document.getAnimations().map((animation) => ({
        pseudo: (animation.effect as KeyframeEffect).pseudoElement,
        duration: animation.effect!.getComputedTiming().duration,
        clip: (animation.effect as KeyframeEffect).getKeyframes().some((frame) => "clipPath" in frame),
      }));
    });

  test("the new theme spreads from the switch, then cleans up", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const animations = await changing(page);
    expect(animations).toContainEqual({ pseudo: "::view-transition-new(root)", duration: 650, clip: true });
    expect(animations.some(({ pseudo }) => pseudo?.includes("site-header"))).toBe(false);
    await expect.poll(() => page.evaluate(() => "themeChanging" in document.documentElement.dataset)).toBe(false);
    expect(await ground(page)).toBe(DARK);
  });

  test("the page's scrollbar keeps the old theme until the change is done", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const bar = () => page.evaluate(() => getComputedStyle(document.documentElement).scrollbarColor);
    const before = await bar();
    await toggle(page).click();
    expect(await bar()).toBe(before);
    await expect.poll(() => page.evaluate(() => "themeChanging" in document.documentElement.dataset)).toBe(false);
    expect(await bar()).not.toBe(before);
    expect(await page.evaluate(() => document.documentElement.style.scrollbarColor)).toBe("");
  });

  test("with reduced motion the new theme fades in instead", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const animations = await changing(page);
    expect(animations).toContainEqual({ pseudo: "::view-transition-new(root)", duration: 450, clip: false });
    // It only fades: nothing slides.
    await page.evaluate(() => document.querySelector<HTMLButtonElement>(".theme-switch")!.click());
    await page.waitForTimeout(100);
    const name = await page.evaluate(
      () => getComputedStyle(document.documentElement, "::view-transition-new(root)").animationName,
    );
    expect(name).toBe("page-in");
    await page.waitForTimeout(700);
    await page.evaluate(() => document.querySelector<HTMLButtonElement>(".theme-switch")!.click());
    expect(animations.some(({ clip }) => clip)).toBe(false);
    await expect.poll(() => ground(page)).toBe(DARK);
  });

  test("a choice reaches other open tabs", async ({ page, context }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    const other = await context.newPage();
    await other.emulateMedia({ colorScheme: "light" });
    await other.goto("/");
    await expect(toggle(other)).toHaveAttribute("aria-pressed", "false");
    await toggle(page).click();
    await expect.poll(() => ground(other)).toBe(DARK);
    await expect(toggle(other)).toHaveAttribute("aria-pressed", "true");
  });

  test("the switch and its icon stay visible in high contrast mode", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto("/");
    await expect(toggle(page)).toBeVisible();
    const shown = await toggle(page)
      .locator("svg")
      .evaluateAll((icons) => icons.filter((icon) => getComputedStyle(icon).opacity === "1").length);
    expect(shown).toBe(1);
  });
});

test("without scripts the pages and drawings are all there", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto("/work/agent-governance");
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link")).toHaveCount(3);
  expect(
    await page
      .locator("figure.diagram .ink")
      .first()
      .evaluate((el) => getComputedStyle(el).clipPath),
  ).toBe("none");
  await context.close();
});
