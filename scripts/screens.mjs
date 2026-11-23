// Saves screenshots for visual review. node scripts/screens.mjs [outDir]
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const out = process.argv[2] ?? "screens";
mkdirSync(out, { recursive: true });
const shots = [
  ["/", 1440, 900], ["/", 390, 844], ["/doctors", 1440, 900], ["/services/emergency-care", 390, 844],
  ["/appointment", 1440, 900], ["/specialities/pediatric-neonatology", 1440, 900],
];
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const [path, w, h] of shots) {
  const page = await (await browser.newContext({ viewport: { width: w, height: h } })).newPage();
  await page.goto("http://localhost:3100" + path);
  await page.waitForTimeout(3000);
  const name = `${out}/${(path === "/" ? "home" : path.slice(1).replaceAll("/", "_"))}-${w}.png`;
  await page.screenshot({ path: name });
  console.log(name);
}
await browser.close();
