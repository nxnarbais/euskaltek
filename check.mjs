import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import { status } from "./src/hours.mjs";
const date = (s) => new Date("2026-12-26T" + s + ":00+01:00");
for (const [time, key] of [
  ["08:59", "later"],
  ["09:00", "open"],
  ["12:00", "later"],
  ["14:00", "open"],
  ["18:00", "closed"],
]) {
  assert.equal(status(date(time), [], [])[0], key);
}
assert.equal(status(date("10:00"), ["2026-12-26"], [])[0], "special");
assert.equal(status(date("10:00"), [], ["2026-12-26"])[0], "holiday");
assert.equal(status(new Date("2026-07-06T10:30Z"), [], [])[0], "later");
assert.equal(status(new Date("2026-12-27T09:30Z"), [], [])[0], "closed");
const base = process.argv[2] || "https://nxnarbais.github.io/euskaltek/";
const browser = await chromium.launch(
  process.env.CI ? {} : { channel: "chrome" },
);
const issues = [];
try {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  page.setDefaultTimeout(5000);
  page.on("pageerror", (err) => issues.push(err.message));
  for (const width of [1440, 390, 800, 1024, 320, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base);
    assert(
      await page.evaluate(() =>
        performance
          .getEntriesByType("resource")
          .some(
            (r) => r.name.endsWith("bureau.webp") && r.responseStatus === 200,
          ),
      ),
    );
    if (width <= 1100) {
      await page.click("#menu");
      await page.waitForSelector("nav.open");
      await page.keyboard.press("Escape");
      assert.equal(
        await page.locator("#menu").getAttribute("aria-expanded"),
        "false",
      );
    }
    await page.click('.hero a[href="#services"]');
    await page.click(".quick a:first-child");
    await page.click(".directory a:first-child");
    await page.click(".faq summary >> nth=0");
    assert.equal(await page.locator(".faq details[open]").count(), 1);
    await page.click(".language summary");
    const options = page.locator(".language a");
    assert.equal(await options.count(), 4);
    assert(
      await options.evaluateAll((links) =>
        links.every((link) => {
          const { left, right, height } = link.getBoundingClientRect();
          return (
            left >= 0 &&
            right <= innerWidth &&
            height >= 44 &&
            height < 55 &&
            link.scrollWidth <= link.clientWidth
          );
        }),
      ),
      "Language options must fit on one line and stay on screen",
    );
    await page.keyboard.press("Escape");
    assert.equal(await page.locator(".language").getAttribute("open"), null);
    await page.keyboard.press("Enter");
    await page.click('.language a[lang="en"]');
    await page.waitForSelector("html[lang=en]");
    assert(page.url().endsWith("/en/services/reparation-ordinateur/"));
    console.log(width, "passed");
  }
  const session = await ctx.newCDPSession(page);
  await session.send("Network.enable");
  await session.send("Network.setCacheDisabled", { cacheDisabled: true });
  for (const path of [
    "",
    "particulier/",
    "contact/",
    "a-propos/",
    "pro/",
    "en/camino/",
    "es/conseils/",
    "eu/services/formation/",
    "blog/",
  ]) {
    await page.goto(base + path);
    const metrics = await page.evaluate(() => ({
      l: performance.getEntriesByType("navigation")[0].loadEventEnd,
      size: performance
        .getEntriesByType("resource")
        .reduce((n, r) => n + r.encodedBodySize, 0),
    }));
    console.log(path, metrics);
    if (metrics.size > 2000000 || metrics.l > 10000)
      issues.push([path, metrics]);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    for (const v of result.violations)
      issues.push([path, v.id, v.nodes[0].target, v.nodes[0].failureSummary]);
  }
  console.log(JSON.stringify(issues));
  assert.equal(issues.length, 0);
} finally {
  await browser.close();
}
