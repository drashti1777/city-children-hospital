// Interaction tests against a running production server. node scripts/interactions.mjs
import { chromium } from "playwright-core";

const base = "http://localhost:3100";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const results = [];
const check = (name, ok, extra = "") => {
  results.push(ok);
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${extra ? "  " + extra : ""}`);
};
const open = async (vp, path) => {
  const ctx = await browser.newContext({ viewport: vp });
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  // The 503 from the API is the expected "database not configured" response, not a bug.
  page.on("console", (m) => m.type() === "error" && !/google|maps|status of 503/i.test(m.text()) && errs.push(m.text()));
  await page.goto(base + path);
  await page.waitForTimeout(1000);
  return { page, errs };
};

// Mobile menu
{
  const { page } = await open({ width: 390, height: 844 }, "/");
  await page.getByRole("button", { name: "Open menu" }).click();
  check("mobile menu opens", await page.locator("#mobile-menu").isVisible());
  await page.locator("#mobile-menu").getByRole("link", { name: "Doctors", exact: true }).click();
  await page.waitForURL("**/doctors");
  check("mobile menu link navigates and menu closes", (await page.locator("#mobile-menu").count()) === 0);
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.keyboard.press("Escape");
  check("Escape closes mobile menu", (await page.locator("#mobile-menu").count()) === 0);
}

// Desktop nav dropdown (keyboard)
{
  const { page } = await open({ width: 1440, height: 900 }, "/");
  await page.getByRole("link", { name: "Specialities", exact: true }).first().hover();
  check("desktop dropdown shows on hover", await page.getByRole("link", { name: "Pediatric ENT" }).first().isVisible());
}

// Doctor directory filter and search
{
  const { page } = await open({ width: 1440, height: 900 }, "/doctors");
  const cards = () => page.locator("article").count();
  check("directory shows all 6 doctors", (await cards()) === 6);
  await page.getByLabel("Search by name").fill("krupa");
  check("search by name narrows to 1", (await cards()) === 1);
  await page.getByLabel("Search by name").fill("zzzz");
  check("empty state appears", await page.getByText("No doctors match your search.").isVisible());
  await page.getByRole("button", { name: "Clear filters" }).click();
  await page.getByLabel("Speciality").selectOption("ENT");
  check("speciality filter works", (await cards()) === 1);
}

// Doctor profile 404
{
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const res = await page.goto(base + "/doctors/not-real");
  const visible = await page.getByRole("heading", { name: "Page not found" }).isVisible();
  check("unknown doctor returns 404 with custom page", res.status() === 404 && visible, `status ${res.status()}`);
}

// Appointment form
{
  const { page, errs } = await open({ width: 390, height: 844 }, "/appointment");
  await page.getByRole("button", { name: "Request Appointment" }).click();
  const alerts = await page.getByRole("alert").allTextContents();
  check("empty appointment form shows validation errors", alerts.length >= 5, `(${alerts.length} errors)`);
  await page.getByLabel(/Parent \/ guardian name/).fill("Test Parent");
  await page.getByLabel(/Phone number/).fill("abc");
  await page.getByLabel(/Child's name/).fill("Test Child");
  await page.getByLabel(/Child's age/).fill("2 years");
  await page.getByLabel(/^Speciality/).selectOption({ index: 1 });
  await page.getByLabel(/Preferred date/).fill("2020-01-01");
  await page.getByRole("button", { name: "Request Appointment" }).click();
  const t = (await page.getByRole("alert").allTextContents()).join(" | ");
  check("invalid phone is rejected", /valid phone/i.test(t));
  check("past date is rejected", /today or a later date/i.test(t));
  await page.getByLabel(/Phone number/).fill("9876543210");
  await page.getByLabel(/Preferred date/).fill("2030-01-01");
  await page.getByRole("button", { name: "Request Appointment" }).click();
  await page.waitForTimeout(1200);
  const msg = (await page.getByRole("alert").allTextContents()).join(" ");
  check("valid submit without database shows honest error, not a fake confirmation", /not available yet/i.test(msg) && !/Request received/.test(await page.content()), msg.slice(0, 80));
  check("no overflow on mobile form", (await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0);
  check("no page errors on /appointment", errs.length === 0, errs.join(" | "));
}

// Contact form + honeypot
{
  const { page } = await open({ width: 390, height: 844 }, "/contact");
  await page.getByRole("button", { name: "Send Message" }).click();
  check("contact form validates", (await page.getByRole("alert").count()) >= 4);
  await page.getByLabel(/Parent name/).fill("Test Parent");
  await page.getByLabel(/Phone number/).fill("9876543210");
  await page.getByLabel(/^Email/).fill("a@b.co");
  await page.getByLabel(/^Subject/).fill("Hello");
  await page.getByLabel(/^Message/).fill("This is a test message.");
  await page.getByRole("button", { name: "Send Message" }).click();
  await page.waitForTimeout(1200);
  check("contact submit without database shows honest error", /not available yet/i.test((await page.getByRole("alert").allTextContents()).join(" ")));
}

// Vaccination enquiry + FAQ accordion
{
  const { page } = await open({ width: 1440, height: 900 }, "/services/vaccination");
  check("vaccination enquiry form has subject prefilled", (await page.getByLabel(/^Subject/).inputValue()) === "Vaccination enquiry");
  const first = page.locator("details").first();
  await first.locator("summary").click();
  check("FAQ accordion opens", await first.evaluate((d) => d.open));
  check("vaccination page has no schedule claim", !/\bmonths? old|at birth|6 weeks|10 weeks|14 weeks/i.test(await page.locator("main").innerText()));
}

// Emergency page
{
  const { page } = await open({ width: 390, height: 844 }, "/services/emergency-care");
  const href = await page.getByRole("link", { name: /Call emergency now/ }).getAttribute("href");
  check("emergency tap-to-call link", href === "tel:+918469292929", href);
  check("emergency page has no canvas (no 3D)", (await page.locator("canvas").count()) === 0);
}

// About lightbox
{
  const { page } = await open({ width: 1440, height: 900 }, "/about");
  await page.getByRole("button", { name: /View larger: O.P.D/ }).click();
  check("gallery lightbox opens", await page.getByRole("dialog").isVisible());
  await page.keyboard.press("Escape");
  check("Escape closes lightbox", (await page.getByRole("dialog").count()) === 0);
}

// Home: hero scene loads lazily, reduced motion respected
{
  const { page, errs } = await open({ width: 1440, height: 900 }, "/");
  await page.waitForTimeout(2500);
  check("3D hero canvas mounts after idle", (await page.locator("canvas").count()) === 1);
  check("no page errors on home", errs.length === 0, errs.join(" | "));
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const p2 = await ctx.newPage();
  await p2.goto(base + "/");
  await p2.waitForTimeout(2500);
  check("reduced motion: no WebGL canvas", (await p2.locator("canvas").count()) === 0);
  check("reduced motion: content visible", await p2.getByRole("heading", { level: 1 }).isVisible());
}

await browser.close();
const failed = results.filter((r) => !r).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
