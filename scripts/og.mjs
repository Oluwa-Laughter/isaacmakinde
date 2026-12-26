/* global document */
/**
 * Draws the 1200x630 social cards into public/og. Run `npm run og` after
 * adding a case study, then commit the images. Needs Playwright:
 * npx playwright install chromium
 */
import { mkdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { projects } from "../src/data/projects.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = async (file, type) => `data:${type};base64,${(await readFile(join(root, "public", file))).toString("base64")}`;
const manrope = await data("fonts/manrope.woff2", "font/woff2");
const dm = await data("fonts/dm-sans.woff2", "font/woff2");

const M = "M7 13h7v22H7zM17 13h7l5.5 12L35 13h7v22h-6.5V22.5L31.4 32h-3.8l-4.1-9.5V35H17z";
const mark = `<svg viewBox="7 13 35 22" width="330"><defs><pattern id="g" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M.08 .08h.84v.84H.08z" fill="#141414"/></pattern></defs><path d="${M}" fill="url(#g)"/></svg>`;

const page = (body) => `<style>
@font-face{font-family:M;src:url(${manrope});font-weight:200 800}@font-face{font-family:D;src:url(${dm});font-weight:100 1000}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#f9f9f7;color:#141414;font:500 27px/1.45 D;overflow:hidden;position:relative}
h1{font:600 104px/1.06 M;letter-spacing:-.06em}em{font-style:normal;font-weight:400;color:#62625f}p{color:#62625f}
.l{position:absolute;left:64px;top:64px;bottom:60px;width:640px;display:flex;flex-direction:column;justify-content:space-between}
.r{position:absolute;right:0;top:0;bottom:0;width:470px;background:#efefeb;display:grid;place-items:center}
.t{position:absolute;left:64px;right:64px;top:50px;display:flex;justify-content:space-between;align-items:flex-end}.t h1{font-size:92px}.t p{font-size:23px;text-align:right;max-width:430px;padding-bottom:8px}
.t+img{position:absolute;left:64px;top:206px;width:1072px}</style>${body}`;

const cards = {
  home: `<div class="l"><p>Isaac Makinde, software engineer</p><h1>From interface<br><em>to protocol.</em></h1><p>Frontend, smart contracts, privacy tools and AI agents</p></div><div class="r">${mark}</div>`,
  "open-source": `<div class="l"><p>Isaac Makinde, software engineer</p><h1>Merged into other <em>people's code.</em></h1><p>Ethereum clients, Soroban contracts and tooling</p></div><div class="r">${mark}</div>`,
};
for (const p of projects) {
  cards[p.slug] = `<div class="t"><h1>${p.name}</h1><p>${p.line}</p></div><img src="${await data(p.image.src.slice(1), "image/webp")}">`;
}

await mkdir(join(root, "public/og"), { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, body] of Object.entries(cards)) {
  await tab.setContent(page(body));
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: join(root, "public/og", name + ".png") });
}
await browser.close();
console.log(`Drew ${Object.keys(cards).length} cards`);
