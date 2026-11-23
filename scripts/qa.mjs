// Browser QA against a running production server.
//   node scripts/qa.mjs [baseUrl]
// Checks every route at each viewport for: HTTP status, horizontal overflow, console errors,
// failed requests, broken images, and axe accessibility violations (serious/critical).
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const base = process.argv[2] ?? "http://localhost:3100";
const routes = [
  "/", "/about", "/mission-vision", "/doctors", "/doctors/dr-krupa-vora", "/doctors/dr-hinal-patel",
  "/specialities", "/specialities/pediatric-neonatology", "/specialities/pediatric-dentistry",
  "/specialities/pediatric-dermatology", "/specialities/pediatric-laboratory",
  "/specialities/pediatric-ophthalmology", "/specialities/pediatric-nutrition",
  "/specialities/pediatric-ent", "/services/nicu-picu", "/services/vaccination",
  "/services/emergency-care", "/services/counseling", "/contact", "/appointment", "/gallery", "/career",
];
const viewports = [
  [1920, 1080], [1440, 900], [1366, 768], [1280, 800], [1024, 768], [768, 1024], [430, 932], [390, 844], [360, 740],
];
const axeViewports = new Set(["1440x900", "390x844"]);

const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const problems = [];
const note = (route, vp, msg) => problems.push(`${route} @${vp}: ${msg}`);

for (const [w, h] of viewports) {
  const vp = `${w}x${h}`;
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  for (const route of routes) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
    page.on("requestfailed", (r) => errors.push(`requestfailed: ${r.url()}`));
    // Embedded Google Maps and third-party noise are not our code.
    page.on("response", (r) => r.status() >= 400 && !r.url().includes("google.com") && errors.push(`HTTP ${r.status()}: ${r.url()}`));

    const res = await page.goto(base + route, { waitUntil: "load" });
    if (!res || res.status() !== 200) note(route, vp, `status ${res?.status()}`);
    await page.waitForTimeout(1200); // let the loader finish and animations settle

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) note(route, vp, `horizontal overflow ${overflow}px`);

    const broken = await page.evaluate(() =>
      [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
    );
    if (broken.length) note(route, vp, `broken images ${broken.join(", ")}`);

    for (const e of errors.filter((x) => !/google\.com|gstatic|maps/i.test(x))) note(route, vp, `console: ${e.slice(0, 200)}`);

    if (axeViewports.has(vp)) {
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      for (const v of violations.filter((x) => x.impact === "serious" || x.impact === "critical")) {
        note(route, vp, `axe ${v.id} (${v.impact}): ${v.nodes.length} node(s) e.g. ${v.nodes[0].target.join(" ")}`);
      }
    }
    await page.close();
  }
  await ctx.close();
  console.log(`checked ${vp}`);
}
await browser.close();

console.log(problems.length ? `\n${problems.length} problem(s):\n` + problems.join("\n") : "\nNo problems found.");
process.exit(problems.length ? 1 : 0);
