// Renders scripts/art/generate-art.html variants to public/art/*.webp.
// Usage: node scripts/art/render-art.mjs
// Needs Playwright, which is not a project dependency: npm i -D playwright && npx playwright install chromium
import { chromium } from "playwright";
import sharp from "sharp";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import fs from "node:fs";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, "../../public/art");
fs.mkdirSync(out, { recursive: true });

const jobs = [
  { v: "hero", w: 2560, h: 1440, q: 78 },
  { v: "aurora", w: 2560, h: 1100, q: 76 },
  { v: "cta", w: 2560, h: 1200, q: 76 },
  { v: "light", w: 2400, h: 1400, q: 80 },
];

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
for (const { v, w, h, q } of jobs) {
  await page.setViewportSize({ width: w, height: h });
  const url = pathToFileURL(path.join(here, "generate-art.html")).href + `?v=${v}&w=${w}&h=${h}`;
  await page.goto(url);
  await page.waitForFunction(() => document.title === "ready");
  const png = await page.locator("canvas").screenshot();
  const file = path.join(out, `${v}.webp`);
  await sharp(png).webp({ quality: q, effort: 6 }).toFile(file);
  console.log(file, Math.round(fs.statSync(file).size / 1024) + " KB");
}
await browser.close();
