import { test, expect, type Page } from "@playwright/test";
import { destinations } from "../src/data/destinations";
import { articles } from "../src/data/articles";
const issues = new WeakMap<Page, string[]>();
test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  issues.set(page, errors);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 350));
  });
  page.on("response", (r) => {
    if (r.status() >= 400 && r.request().resourceType() === "image")
      errors.push(r.url());
  });
});
test.afterEach(async ({ page }) => expect(issues.get(page)).toEqual([]));
async function fits(page: Page) {
  await expect
    .poll(() =>
      page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    )
    .toBeLessThanOrEqual(1);
}
const screens = [
  [320, 568],
  [375, 812],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
];
test("responsive hero at ten viewports", async ({ page }) => {
  test.setTimeout(120000);
  await page.goto("/");
  await page.getByRole("button", { name: "Pause slideshow" }).click();
  for (const [width, height] of screens) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(450);
    await fits(page);
    await expect(page.locator(".hero-bg")).toBeVisible();
    const boxes = await page.evaluate(() =>
      [".hero-copy", ".coordinates", ".progress", ".upcoming"].map((selector) =>
        document.querySelector(selector)!.getBoundingClientRect().toJSON(),
      ),
    );
    for (const [i, r] of boxes.entries()) {
      expect(r.bottom).toBeLessThanOrEqual(height + 1);
      for (const b of boxes.slice(i + 1))
        if (r.width && b.width && i !== 0)
          expect(
            r.right <= b.left ||
              r.left >= b.right ||
              r.bottom <= b.top ||
              r.top >= b.bottom,
            JSON.stringify([width, i, r, b]),
          ).toBeTruthy();
    }
    if ([320, 390, 1440].includes(width))
      await page.screenshot({
        path: "test-results/hero-" + width + ".jpg",
        quality: 90,
      });
  }
});
test("slider, film, keyboard and location links", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Show Bali" }).click();
  await expect(page.locator("h1")).toContainText("Bali");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("h1")).toContainText("Switzerland");
  await page.getByText("Watch Film").click();
  await page.getByLabel("Next scene").click();
  await expect(page.getByRole("dialog")).toContainText("02");
  await page.keyboard.press("Escape");
  await page.getByText("Explore Switzerland", { exact: true }).first().click();
  await expect(page).toHaveURL(/destinations\/switzerland/);
});
test("mobile menu, touch swipe and reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByLabel("Pause slideshow")).toBeHidden();
  await page.locator(".hero").dispatchEvent("touchstart", {
    touches: [{ identifier: 1, clientX: 300, clientY: 320 }],
  });
  await page.locator(".hero").dispatchEvent("touchend", {
    changedTouches: [{ identifier: 1, clientX: 50, clientY: 322 }],
  });
  await expect(page.locator("h1")).toContainText("Bali");
  await page.getByLabel("Open menu").click();
  await page.getByRole("dialog").getByText("Journal").click();
  await expect(page).toHaveURL(/journal/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
test("search, travel dates, gallery, itinerary and wishlist persistence", async ({
  page,
}) => {
  await page.goto("/destinations");
  await page.getByPlaceholder("Where to?").fill("Japan");
  await page.getByLabel("Departure").fill("2030-05-01");
  await page.getByLabel("Return").fill("2030-05-07");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page.locator(".destination")).toHaveCount(1);
  await page.getByLabel("Save Kyoto").click();
  await page.locator(".card-link").click();
  await expect(page.locator("#summary")).toContainText("7 days");
  await page.locator(".gallery button").first().click();
  await page.getByLabel("Next photo").click();
  await page.keyboard.press("Escape");
  await page.getByText("Bamboo and water").click();
  await expect(
    page.locator(".day").filter({ hasText: "Arashiyama" }),
  ).toContainText("Arashiyama");
  await page.goto("/wishlist");
  await page.reload();
  await expect(page.locator(".destination")).toContainText("Kyoto");
  await page.getByRole("button", { name: "Add 1 to trip" }).click();
  await expect(page.locator(".choices [aria-pressed=true]")).toContainText(
    "Kyoto",
  );
});
test("planner validation, draft and cost breakdown", async ({ page }) => {
  await page.goto("/plan-trip");
  const next = page.getByRole("button", { name: "Next", exact: true });
  await next.click();
  await expect(
    page.getByText("Choose at least one destination."),
  ).toBeVisible();
  await page.getByRole("button", { name: "Iceland", exact: true }).click();
  await next.click();
  await page.getByLabel("My dates are flexible").check();
  await next.click();
  await page.getByText("Family", { exact: true }).click();
  await next.click();
  await page.reload();
  await expect(page.locator("h1")).toContainText("budget");
  await page.getByRole("button", { name: "Budget", exact: true }).click();
  await next.click();
  await page.getByRole("button", { name: "Culture", exact: true }).click();
  await next.click();
  await expect(page.locator(".result")).toContainText("$3,055");
  await expect(page.locator(".result li")).toHaveCount(5);
  await page.getByText("Save trip", { exact: true }).click();
  await expect(page.getByText("Trip saved on this device")).toBeVisible();
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByText("Reset trip", { exact: true }).click();
  await page.getByText("Restore saved trip").click();
  await expect(page.locator(".result")).toContainText("$3,055");
});
test("map filtering, marker and list", async ({ page }) => {
  await page.goto("/explore");
  await page.getByPlaceholder("Find a destination").fill("Bali");
  await page.getByLabel("Show Bali").click();
  await expect(page.locator(".infocard")).toContainText("Indonesia");
  await page.getByText("List view").click();
  await expect(page.locator(".destination")).toHaveCount(1);
  await page.getByLabel("Reset map").click();
  await expect(page.locator(".destination")).toHaveCount(12);
});
test("every guide, article and public index renders at phone width", async ({
  page,
}) => {
  test.setTimeout(180000);
  await page.setViewportSize({ width: 320, height: 568 });
  for (const path of [
    "/about",
    "/contact",
    "/experiences",
    "/journal",
    "/destinations",
    "/explore",
    "/plan-trip",
    "/wishlist",
    ...destinations.map((d) => "/destinations/" + d.slug),
    ...articles.map((a) => "/journal/" + a.slug),
  ]) {
    const response = await page.goto(path);
    expect(response?.ok(), path).toBeTruthy();
    await expect(page.locator("h1").first()).toBeAttached();
    await fits(page);
  }
});
test("header search, filters, empty results and clear", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Search destinations").click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("searchbox").fill("Morocco");
  await dialog.getByText("Marrakech").click();
  await expect(page).toHaveURL(/destinations\/morocco/);
  await page.goto("/destinations?category=Beaches&continent=Europe");
  await expect(page.locator(".destination")).toHaveCount(2);
  await page.getByPlaceholder("Any budget").fill("20");
  await page.locator("#search .btn").click();
  await expect(page.getByText("No matching journeys.")).toBeVisible();
  await page.getByText("Clear all filters").click();
  await expect(page.locator(".destination")).toHaveCount(12);
});
test("demo forms give errors and success without sending data", async ({
  page,
}) => {
  await page.goto("/contact");
  const form = page.locator("main form");
  await form.getByText("Send message").click();
  await expect(form.getByRole("alert")).toBeVisible();
  await form.getByLabel("Your message").fill("An idea for a walking itinerary");
  await form.getByLabel("Email address").fill("reader@example.com");
  await form.getByText("Send message").click();
  await expect(form.getByRole("status")).toContainText("Demo complete");
  const newsletter = page.locator(".newsletter");
  await newsletter.getByLabel("Email address").fill("reader@example.com");
  await newsletter.getByText("Subscribe").click();
  await expect(newsletter.getByRole("status")).toContainText("Demo complete");
});
test("mobile trip summary transfers the selected travelers", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/destinations/iceland");
  await page.getByRole("button", { name: /Plan this trip/ }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("More adults").click();
  await expect(dialog).toContainText("$2,350");
  await dialog.getByText("Customize trip").click();
  await expect(page.locator("h1")).toContainText("When are you traveling");
  await expect(page.locator(".planphoto")).toContainText("$2,350");
});

test("collection tabs expose every guide and preserve saved places", async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/");
  const tabs = page.locator(".editions button");
  const routes: string[] = [];
  for (let i = 0; i < 4; i++) {
    await tabs.nth(i).click();
    await expect(tabs.nth(i)).toHaveAttribute("aria-pressed", "true");
    const links = page.locator(".feature .card-link");
    await expect(links).toHaveCount(3);
    routes.push(
      ...(await links.evaluateAll((els) =>
        els.map((e) => e.getAttribute("href")!),
      )),
    );
    await fits(page);
    if (i === 1) await page.getByLabel("Save Bali", { exact: true }).click();
  }
  expect(routes.sort()).toEqual(
    destinations.map((d) => "/destinations/" + d.slug).sort(),
  );
  await page.goto("/wishlist");
  await expect(page.locator(".destination")).toContainText("Bali");
});
test("phone search keeps optional filters when folded", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/destinations");
  const toggle = page.locator(".filter-toggle");
  const date = page.getByLabel("Departure");
  await expect(date).toBeHidden();
  await toggle.click();
  await date.fill("2030-06-15");
  await toggle.click();
  await expect(date).toBeVisible();
  await page.getByLabel("Return").fill("2030-06-21");
  await page
    .getByRole("combobox", { name: "Continent", exact: true })
    .selectOption("Europe");
  await page
    .getByRole("combobox", { name: "Experience", exact: true })
    .selectOption("Beaches");
  await fits(page);
  await toggle.click();
  await expect(date).toBeHidden();
  await page.locator("#search .btn").click();
  await expect(page.locator(".destination")).toHaveCount(2);
  await expect(page.locator("main")).toContainText("7 days");
  await toggle.click();
  await page.getByText("Clear filters", { exact: true }).click();
  await expect(page.locator(".destination")).toHaveCount(12);
});
test("all slide titles and controls fit on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const { name } of destinations.slice(0, 6)) {
    await page.getByLabel("Go to " + name, { exact: true }).click();
    await expect(page.locator("h1")).toContainText(name);
    await expect(page.locator(".hero")).toHaveAttribute("aria-busy", "false");
    const [end, bottom, base, action] = await page.evaluate(() => [
      document.querySelector("strong.line b")!.getBoundingClientRect().right,
      document.querySelector(".hero-cta")!.getBoundingClientRect().bottom,
      document.querySelector(".coordinates")!.getBoundingClientRect().top,
      document.querySelector(".watch")!.getBoundingClientRect().right,
    ]);
    expect(end, name).toBeLessThan(316);
    expect(bottom, name).toBeLessThanOrEqual(base);
    expect(action, name).toBeLessThan(316);
  }
});
test("reversing a hero transition keeps image, title and film together", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Go to Switzerland", { exact: true }).click();
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("h1")).toContainText("Bali");
  await expect(page.locator(".hero")).toHaveAttribute("aria-busy", "false");
  await expect(page.locator(".hero-bg")).toHaveAttribute("alt", /Bali/);
  await page.getByText("Watch Film").click();
  const film = page.getByRole("dialog");
  await page.keyboard.press("ArrowRight");
  await expect(film).toContainText("A headland in turquoise");
  await page.keyboard.press("ArrowLeft");
  await expect(film).toContainText("Lake Beratan");
  await page.keyboard.press("Escape");
  await expect(page.locator("h1")).toContainText("Bali");
});

test("destination menu pauses the slideshow and returns keyboard focus", async ({
  page,
}) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Destination menu" });
  const progress = page.locator(".track[aria-current] span");
  await page.mouse.move(0, 0);
  await expect(progress).toHaveCSS("animation-play-state", "running");
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".dropdown")).toBeVisible();
  await expect(progress).toHaveCSS("animation-play-state", "paused");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(page.locator(".dropdown")).toHaveCount(0);
  await expect(progress).toHaveCSS("animation-play-state", "running");
});
