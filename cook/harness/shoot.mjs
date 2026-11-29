// usage: node cook/harness/shoot.mjs rNN [url]
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
const require = createRequire("/private/tmp/claude-502/-Users-omen-Desktop-Programing-Sheryians-3-0-Portfolios/ceb3ea2f-fcae-4a02-8c56-551ef23b1826/scratchpad/pw/");
const { chromium } = require("playwright");

const round = process.argv[2] || "r00";
const url = process.argv[3] || "http://localhost:5179/";
const root = path.resolve("cook");
const out = path.join(root, "stills", round);
const cmp = path.join(root, "compare", round);
mkdirSync(out, { recursive: true });
mkdirSync(cmp, { recursive: true });

// shot -> [ref, how to place]
const SHOTS = [
  ["S01", "R01", null, 0],
  ["S02", "R02", "#projects", 50],
  ["S03", "R03", "#experience", 442],
  ["S04", "R07", "#certifications", 62],
  ["S05", "R08", "#contact", 200],
];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1292, height: 903 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await page.goto(url, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
// reveal everything once
for (let y = 0; y < 8000; y += 400) {
  await page.evaluate((y) => window.scrollTo(0, y), y);
  await page.waitForTimeout(60);
}
await page.waitForTimeout(600);
for (const [s, , sel, top] of SHOTS) {
  await page.evaluate(
    ([sel, top]) => {
      const y = sel ? document.querySelector(sel).getBoundingClientRect().top + window.scrollY - top : 0;
      window.scrollTo(0, y);
    },
    [sel, top],
  );
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(out, `${s}.png`) });
}
// mobile full page + light theme hero
const m = await browser.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2 });
const mp = await m.newPage();
await mp.goto(url, { waitUntil: "networkidle" });
await mp.evaluate(() => document.fonts.ready);
for (let y = 0; y < 12000; y += 300) {
  await mp.evaluate((y) => window.scrollTo(0, y), y);
  await mp.waitForTimeout(40);
}
await mp.waitForTimeout(600);
await mp.evaluate(() => window.scrollTo(0, 0));
await mp.waitForTimeout(300);
await mp.screenshot({ path: path.join(out, "M01-full.png"), fullPage: true });
await mp.screenshot({ path: path.join(out, "M00-fold.png") });
const scrollW = await mp.evaluate(() => document.documentElement.scrollWidth);
await page.evaluate(() => { document.documentElement.classList.add("light"); window.scrollTo(0, 0); });
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(out, "L01.png") });

// side by side: ref left, render right, both at 775 wide
const b64 = (p) => "data:image/" + (p.endsWith("png") ? "png" : "jpeg") + ";base64," + readFileSync(p).toString("base64");
const cp = await ctx.newPage();
await cp.setViewportSize({ width: 1570, height: 560 });
for (const [s, r] of SHOTS) {
  await cp.setContent(`<body style="margin:0;background:#333;display:flex;gap:20px">
    <img src="${b64(path.join(root, "refs", r + ".jpg"))}" style="width:775px;height:542px;object-fit:cover;object-position:top">
    <img src="${b64(path.join(out, s + ".png"))}" style="width:775px;height:542px;object-fit:cover;object-position:top"></body>`);
  await cp.screenshot({ path: path.join(cmp, `${s}.jpg`), type: "jpeg", quality: 90 });
}
await browser.close();
console.log(JSON.stringify({ round, errors, mobileScrollWidth: scrollW }));
