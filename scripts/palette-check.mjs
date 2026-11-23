// Finds rendered colours on each page that are bluish (outside the logo palette), ignoring
// the five logo dots, photos and the map. node scripts/palette-check.mjs [route ...]
import { chromium } from "playwright-core";

const routes = process.argv.length > 2 ? process.argv.slice(2) : [
  "/", "/about", "/mission-vision", "/doctors", "/doctors/dr-krupa-vora", "/specialities",
  "/specialities/pediatric-neonatology", "/services/nicu-picu", "/services/vaccination",
  "/services/emergency-care", "/contact", "/appointment",
];
const allowed = new Set(["rgb(47, 127, 207)", "rgb(138, 75, 189)"]); // logo blue and purple dots

const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
let total = 0;
for (const route of routes) {
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await page.goto("http://localhost:3100" + route);
  await page.waitForTimeout(800);
  const hits = await page.evaluate(() => {
    const out = new Map();
    const bluish = (c) => {
      const m = c.match(/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?/);
      if (!m) return false;
      const [r, g, b, a] = [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
      return a > 0.05 && b > r + 25 && b > g + 5;
    };
    for (const el of document.querySelectorAll("body *")) {
      if (el.closest("iframe, canvas, img, svg")) continue;
      const s = getComputedStyle(el);
      for (const prop of ["color", "backgroundColor", "borderTopColor", "outlineColor"]) {
        const v = s[prop];
        if (prop === "borderTopColor" && s.borderTopWidth === "0px") continue;
        if (prop === "outlineColor" && s.outlineStyle === "none") continue;
        if (bluish(v)) {
          const key = `${prop} ${v}`;
          if (!out.has(key)) out.set(key, (el.className?.toString?.() ?? el.tagName).slice(0, 80));
        }
      }
    }
    return [...out];
  });
  const real = hits.filter(([k]) => ![...allowed].some((a) => k.endsWith(a)));
  total += real.length;
  console.log(`${route}: ${real.length ? real.map(([k, c]) => `\n   ${k}  <- ${c}`).join("") : "ok"}`);
}
await browser.close();
console.log(total ? `\n${total} off-palette colour(s)` : "\nNo blue outside the logo dot.");
