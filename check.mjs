import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1440, 390, 800, 1024, 320, 1920]) {
    const page = await browser.newPage({
      viewport: { width, height: 970 },
      reducedMotion: "reduce",
    });
    page.on("pageerror", console.error);
    await page.goto(
      process.argv[2] || "https://nxnarbais.github.io/euskaltek/",
    );
    await page.waitForLoadState("networkidle");
    assert(
      await page.evaluate(() =>
        performance
          .getEntriesByType("resource")
          .some(
            (resource) =>
              resource.name.endsWith("/bureau.webp") &&
              resource.responseStatus === 200,
          ),
      ),
    );
    assert(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth === innerWidth &&
          [...document.images].every(
            (i) => i.loading === "lazy" || i.naturalWidth,
          ),
      ),
    );
    if (width <= 1100) {
      await page.click("#menu");
      await page.waitForSelector("nav.open");
      await page.click("#menu");
    }
    await page.click('.hero a[href="#services"]');
    for (const card of await page.locator("article").all()) {
      await card.locator("h3 button").click();
      await page.waitForSelector("dialog[open]", { timeout: 1500 });
      await page.click("dialog[open] button");
    }
    await page.click('.hero a[href="#boutique"]');
    assert(page.url().endsWith("#boutique"));
    console.log(width, "passed");
    await page.close();
  }
} finally {
  await browser.close();
}
