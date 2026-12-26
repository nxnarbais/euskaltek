import { chromium } from "playwright";
import { readdirSync } from "node:fs";
import assert from "node:assert/strict";
const root = new URL(
  process.argv[2] || "https://nxnarbais.github.io/euskaltek/",
);
const urls = readdirSync("dist", { recursive: true })
  .filter((p) => p.endsWith("index.html"))
  .map((p) => new URL(p.replace(/index.html$/, ""), root).href);
const browser = await chromium.launch(
  process.env.CI ? {} : { channel: "chrome" },
);
const issues = [],
  targets = new Set(),
  fragments = [];
try {
  const pages = await Promise.all([0, 1, 2, 3].map(() => browser.newPage()));
  for (const page of pages) page.on("pageerror", (e) => issues.push(e.message));
  await Promise.all(
    pages.map(async (page, index) => {
      for (const url of urls.filter((_, i) => i % pages.length === index)) {
        const response = await page.goto(url);
        if (!response.ok()) issues.push([url, response.status()]);
        const data = await page.evaluate(async () => {
          const images = [...document.images];
          await Promise.all(
            images.map((i) => {
              i.loading = "eager";
              return i.decode().catch(() => {});
            }),
          );
          await document.fonts.ready;
          return {
            broken: images.filter((i) => !i.naturalWidth).map((i) => i.src),
            ids: [...document.querySelectorAll("[id]")].map((e) => e.id),
            links: [...document.links].map((a) => a.href),
            h1: document.querySelectorAll("h1").length,
            code: document.querySelector("pre")?.innerText,
          };
        });
        if (data.broken.length || data.h1 !== 1 || data.code)
          issues.push([url, data.broken, data.h1, data.code]);
        for (const id of data.ids) targets.add(url + "#" + id);
        for (const link of data.links.filter((l) =>
          l.startsWith(root.origin),
        )) {
          if (link.includes("#")) fragments.push(link);
          if (!urls.includes(link.split("#")[0]) && !link.endsWith(".webp"))
            issues.push([url, link]);
        }
        for (const width of [320, 390, 768, 1120, 1440]) {
          await page.setViewportSize({ width, height: 900 });
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          );
          if (overflow) issues.push([url, width, overflow]);
        }
      }
    }),
  );
  for (const hash of new Set(fragments))
    if (!targets.has(hash)) issues.push(hash);
  console.log(urls.length, "pages checked");
  assert.deepEqual(issues, []);
} finally {
  await browser.close();
}
