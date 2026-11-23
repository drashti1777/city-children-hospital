// Lists every colour-contrast failure with its colours. node scripts/contrast.mjs [route ...]
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const base = "http://localhost:3100";
const routes = process.argv.length > 2 ? process.argv.slice(2) : ["/", "/specialities/pediatric-neonatology", "/services/nicu-picu", "/doctors"];
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const seen = new Map();
for (const route of routes) {
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await page.goto(base + route);
  await page.waitForTimeout(1200);
  const { violations } = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
  for (const v of violations)
    for (const n of v.nodes) {
      const d = n.any[0]?.data ?? {};
      const key = `${d.fgColor} on ${d.bgColor} (${d.contrastRatio}, need ${d.expectedContrastRatio}) size ${d.fontSize}`;
      const cls = (n.html.match(/class="([^"]{0,70})/) ?? [])[1] ?? n.html.slice(0, 60);
      if (!seen.has(key)) seen.set(key, { count: 0, example: cls, route });
      seen.get(key).count++;
    }
}
await browser.close();
for (const [k, v] of seen) console.log(`${v.count}x ${k}\n    e.g. [${v.route}] ${v.example}`);
