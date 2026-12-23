// Browser checks for the built site.
//   npm run build && npm start 3100
//   npm run test:qa [http://localhost:3100]
// Uses an installed Chrome or Edge through playwright-core. Exits with 1 if a check fails.
// Requests to any other host are blocked and counted as failures.
import { chromium } from "playwright-core";

const base = (process.argv[2] ?? "http://localhost:3100").replace(/\/$/, "");
const LIMIT = 8; // pages open at once
const started = Date.now();

const results = []; // { area, name, ok, detail }
const notes = [];
const check = (area, name, ok, detail = "") => {
  results.push({ area, name, ok: Boolean(ok), detail: ok ? "" : String(typeof detail === "string" ? detail : JSON.stringify(detail)).slice(0, 700) });
  return Boolean(ok);
};
const note = (text) => notes.push(text);

async function launch() {
  for (const channel of ["chrome", "msedge"]) {
    try { return await chromium.launch({ channel }); } catch { /* try the next one */ }
  }
  throw new Error("No installed Chrome or Edge found.");
}

const browser = await launch();
const origin = new URL(base).origin;

// Next.js prefetches these on every page. One missing file would otherwise fail every check.
const isPrefetch = (url = "") => /\/__next\.[^?]*\.txt/.test(url);
const brokenPrefetches = new Map();

/** Runs fn with a fresh page, then reports anything that went wrong in the background. */
async function withPage(area, label, options, fn) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce", ...options });
  const problems = [];
  const expected404 = options?.expect404;
  // The clinic's Google map is the one outside service allowed. It is replaced by an empty page here.
  await context.route(/^https:\/\/www\.google\.com\/maps\?cid=\d+/, (route) => route.fulfill({ contentType: "text/html", body: "<title>map</title>" }));
  await context.route((url) => url.origin !== origin && !url.href.startsWith("https://www.google.com/maps?cid=") && url.protocol.startsWith("http"), (route) => {
    problems.push(`external request ${route.request().url()}`);
    return route.abort();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    if (expected404 && /404/.test(m.text())) return;
    if (isPrefetch(m.location().url)) return; // counted once, below
    problems.push(`console: ${m.text()} ${m.location().url ?? ""}`);
  });
  page.on("pageerror", (e) => problems.push(`page error: ${e.message}`));
  page.on("response", (r) => {
    if (r.status() < 400) return;
    if (isPrefetch(r.url())) brokenPrefetches.set(new URL(r.url()).pathname, r.status());
    else if (!expected404) problems.push(`${r.status()} ${r.url()}`);
  });
  page.on("requestfailed", (r) => {
    const reason = r.failure()?.errorText ?? "";
    // Prefetches are cancelled when the page changes. "csp" is JavaScript switched off by the test.
    if (reason !== "net::ERR_ABORTED" && reason !== "csp") problems.push(`failed ${r.url()} ${reason}`);
  });
  try {
    await fn(page, context);
  } catch (e) {
    check(area, `${label}: ran to the end`, false, e.message.split("\n").slice(0, 3).join(" "));
  }
  check(area, `${label}: no console errors, page errors or failed requests`, problems.length === 0, [...new Set(problems)]);
  await context.close();
}

const open = async (page, path) => {
  const response = await page.goto(base + path, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState("networkidle", { timeout: 25000 }); // slow while many pages load at once
  return response;
};

/** Scrolls through the page so lazy images load, then waits for them. */
const loadImages = (page) => page.evaluate(async () => {
  for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.8) {
    scrollTo({ top: y, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 40));
  }
  const images = [...document.images].filter((i) => i.checkVisibility());
  for (const i of images.filter((x) => !x.complete)) {
    i.scrollIntoView({ block: "center", behavior: "instant" });
    await new Promise((r) => setTimeout(r, 150));
  }
  await Promise.race([
    Promise.all(images.map((i) => i.complete || new Promise((r) => { i.onload = i.onerror = r; }))),
    new Promise((r) => setTimeout(r, 6000)),
  ]);
  scrollTo({ top: 0, behavior: "instant" });
  return images.filter((i) => !i.complete || !i.naturalWidth).map((i) => i.currentSrc || i.src);
});

/** Waits until the latest changes have been painted. */
const painted = (page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

const tasks = [];
const task = (fn) => tasks.push(fn);

// --- Routes -----------------------------------------------------------------
const sitemap = await fetch(`${base}/sitemap.xml`).then((r) => r.text()).catch(() => "");
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const treatmentSlugs = [
  "carbon-laser", "q-switched-laser", "co2-laser", "mnrf", "hifu",
  "chemical-peel", "hydrafacial", "microneedling", "intimate-peel", "botox",
  "dermal-fillers", "skin-boosters", "iv-glutathione", "gfc-hair-treatment", "laser-hair-reduction",
  "microblading", "mole-removal", "rf-ablation", "cryotherapy", "steroid-injections",
];
const required = ["/", "/about/", "/treatments/", ...treatmentSlugs.map((s) => `/treatments/${s}/`), "/doctors/", "/gallery/", "/blog/", "/contact/", "/appointment/"];
const missing = required.filter((r) => !routes.includes(r));
if (!check("Routes", "sitemap lists every required route", missing.length === 0, missing)) routes.push(...missing);

const treatmentRoutes = routes.filter((r) => /^\/treatments\/.+/.test(r));
const articleRoutes = routes.filter((r) => /^\/blog\/.+/.test(r));
const mainRoutes = [...routes.filter((r) => !treatmentRoutes.includes(r) && !articleRoutes.includes(r)), "/treatments/laser-hair-reduction/", articleRoutes[0]];

const pages = new Map(); // path -> facts read from the live page

const readFacts = () => {
  const meta = (key) => document.querySelector(`meta[name="${key}"], meta[property="${key}"]`)?.content ?? "";
  const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
  return {
    lang: document.documentElement.lang,
    title: document.title,
    description: meta("description"),
    robots: meta("robots"),
    canonical: document.querySelector('link[rel="canonical"]')?.href ?? "",
    og: Object.fromEntries(["og:title", "og:description", "og:url", "og:image", "og:type"].map((k) => [k, meta(k)])),
    headings: [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((h) => [Number(h.tagName[1]), h.textContent.trim()]),
    noAlt: [...document.images].filter((i) => !i.hasAttribute("alt")).map((i) => i.src),
    imageCount: document.images.length,
    ids,
    duplicateIds: ids.filter((id, i) => ids.indexOf(id) !== i),
    links: [...document.querySelectorAll("a[href]")].map((a) => ({ href: a.href, raw: a.getAttribute("href"), name: (a.innerText || a.textContent || a.getAttribute("aria-label") || "").trim(), target: a.target, rel: a.rel })),
    unnamed: [...document.querySelectorAll("a[href],button,input,select,textarea")]
      .filter((e) => !(e.textContent.trim() || e.getAttribute("aria-label") || e.labels?.length || e.querySelector("img[alt]:not([alt=''])"))).map((e) => e.outerHTML.slice(0, 120)),
    main: document.querySelectorAll("main").length,
  };
};

for (const path of routes) {
  task(() => withPage("Routes", path, {}, async (page) => {
    const response = await open(page, path);
    check("Routes", `${path}: HTTP 200`, response.status() === 200, response.status());
    const broken = await loadImages(page);
    const f = await page.evaluate(readFacts);
    pages.set(path, f);
    const levels = f.headings.map(([l]) => l);
    const h1s = levels.filter((l) => l === 1).length;
    const skips = f.headings.filter(([l], i) => l > (levels[i - 1] ?? 0) + 1);
    check("Routes", `${path}: one h1`, h1s === 1, h1s);
    check("Routes", `${path}: no skipped heading levels`, skips.length === 0, skips);
    check("Routes", `${path}: lang, main, title and description`, f.lang === "en" && f.main === 1 && f.title && f.description.length > 40, f.description);
    check("Routes", `${path}: canonical matches the route`, f.canonical && new URL(f.canonical).pathname === path, f.canonical);
    check("Routes", `${path}: Open Graph tags`, Object.values(f.og).every(Boolean), f.og);
    check("Routes", `${path}: all images load (${f.imageCount})`, broken.length === 0, broken);
    check("Routes", `${path}: every image has an alt attribute`, f.noAlt.length === 0, f.noAlt);
    check("Routes", `${path}: no duplicate ids`, f.duplicateIds.length === 0, f.duplicateIds);
    check("Routes", `${path}: links, buttons and fields have a name`, f.unnamed.length === 0, f.unnamed);
  }));
}

task(() => withPage("Routes", "404", { expect404: true }, async (page) => {
  const response = await open(page, "/no-such-page/");
  const f = await page.evaluate(readFacts);
  check("Routes", "404: HTTP 404", response.status() === 404, response.status());
  check("Routes", "404: one h1, title, noindex and a way home", f.headings.filter(([l]) => l === 1).length === 1 && f.title && /noindex/.test(f.robots) && f.links.some((l) => l.raw === "/"), { h: f.headings, t: f.title, r: f.robots });
}));

// --- Horizontal overflow ------------------------------------------------------
const findOverflow = () => {
  const width = document.documentElement.clientWidth;
  const label = (e) => `${e.tagName.toLowerCase()}.${String(e.className?.baseVal ?? e.className).split(" ")[0]} "${e.textContent.trim().slice(0, 30)}"`;
  // <body> clips sideways overflow, which would hide mistakes, so it doesn't count as a scroller.
  const contained = (e, kinds) => {
    for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (kinds.test(getComputedStyle(p).overflowX)) return true;
    return false;
  };
  const out = [];
  for (const e of document.body.querySelectorAll("*")) {
    if (!e.checkVisibility({ visibilityProperty: true }) || e.closest(".sr-only, .skip-link")) continue;
    const r = e.getBoundingClientRect();
    if (r.width && (r.right > width + 1 || r.left < -1) && !contained(e, /auto|scroll|hidden|clip/)) out.push(`${label(e)} ${Math.round(r.left)}..${Math.round(r.right)}`);
  }
  // Text that is cut off, even by an element that clips.
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const e = walker.currentNode.parentElement;
    if (!walker.currentNode.data.trim() || !e.checkVisibility({ visibilityProperty: true }) || e.closest(".sr-only, .skip-link, [inert], option")) continue;
    const range = document.createRange();
    range.selectNodeContents(walker.currentNode);
    const r = range.getBoundingClientRect();
    if (!r.width) continue;
    if ((r.right > width + 1 || r.left < -1) && !contained(e, /auto|scroll/)) out.push(`text past the screen: ${label(e)}`);
    for (let p = e; p && p !== document.body; p = p.parentElement) {
      const o = getComputedStyle(p).overflowX;
      if (o === "auto" || o === "scroll") break;
      if (o === "hidden" || o === "clip") {
        const b = p.getBoundingClientRect();
        if (r.right > b.right + 1.5 || r.left < b.left - 1.5) out.push(`text clipped by ${label(p)}: ${label(e)}`);
      }
    }
  }
  return { scroll: document.documentElement.scrollWidth, body: document.body.scrollWidth, width, out: [...new Set(out)].slice(0, 6) };
};

for (const width of [1440, 1366, 1024, 768, 390, 375]) {
  for (const half of [0, 1]) {
    task(() => withPage("Overflow", `${width}px, pages ${half + 1}/2`, { viewport: { width, height: width < 700 ? 844 : 900 } }, async (page) => {
      for (const path of mainRoutes.filter((_, i) => i % 2 === half)) {
        await open(page, path);
        const o = await page.evaluate(findOverflow);
        check("Overflow", `${path} at ${width}`, o.scroll <= o.width && o.body <= o.width && o.out.length === 0, o);
      }
      if (width >= 1000 && half === 0) {
        await page.locator('header button[aria-controls="treatments-menu"]').click();
        const box = await page.locator("#treatments-menu").boundingBox();
        check("Overflow", `treatments menu fits at ${width}`, box.x >= 0 && box.x + box.width <= width && box.y + box.height <= 900, box);
      }
    }));
  }
}

// --- Navigation and shared interactions ---------------------------------------
const toggleSelector = 'header button[aria-controls="treatments-menu"]';

task(() => withPage("Header", "dropdown", {}, async (page) => {
  await open(page, "/");
  const toggle = page.locator(toggleSelector);
  const menu = page.locator("#treatments-menu");
  const expanded = () => toggle.getAttribute("aria-expanded");
  const parent = page.locator('header nav a[href^="/treatments"]').first();

  check("Header", "dropdown is closed at first", !(await menu.isVisible()) && (await expanded()) === "false");
  await parent.hover();
  check("Header", "dropdown opens on hover", (await menu.isVisible()) && (await expanded()) === "true");
  await menu.locator("a").nth(3).hover();
  await page.waitForTimeout(300);
  check("Header", "dropdown stays open while the pointer moves into it", await menu.isVisible());
  await page.mouse.move(700, 850);
  await page.waitForTimeout(350);
  check("Header", "dropdown closes when the pointer leaves", !(await menu.isVisible()));

  await toggle.click();
  check("Header", "dropdown opens on click", await menu.isVisible());
  await page.mouse.click(700, 850);
  await page.waitForTimeout(250);
  check("Header", "dropdown closes on an outside click", !(await menu.isVisible()));

  await toggle.focus();
  await page.keyboard.press("Enter");
  check("Header", "dropdown opens with Enter", await menu.isVisible());
  await page.keyboard.press("Tab");
  check("Header", "Tab moves into the dropdown", await menu.evaluate((m) => m.contains(document.activeElement)));
  await page.keyboard.press("Escape");
  check("Header", "Escape closes it and focus returns to the button", !(await menu.isVisible()) && (await toggle.evaluate((t) => t === document.activeElement)));
  await page.keyboard.press("Space");
  const items = await menu.locator("a").count();
  for (let i = 0; i <= items; i++) await page.keyboard.press("Tab");
  check("Header", "tabbing past the last item closes it", !(await menu.isVisible()));

  await toggle.focus();
  await page.keyboard.press("Enter");
  await menu.locator('a[href*="/treatments/cryotherapy"]').click();
  await page.waitForURL("**/treatments/cryotherapy/");
  await page.waitForTimeout(300);
  check("Header", "choosing an item navigates and closes the dropdown", !(await page.locator("#treatments-menu").isVisible()));
  check("Header", "current section is marked", (await page.locator('header nav a[aria-current="page"]').first().innerText()) === "Treatments");

  await page.evaluate(() => scrollTo(0, 1500));
  await page.waitForTimeout(150);
  await page.goto(base + "/about/");
  await page.keyboard.press("Tab");
  const skip = await page.evaluate(() => document.activeElement.className);
  await page.keyboard.press("Enter");
  check("Header", "skip link is first and moves focus to main", skip === "skip-link" && (await page.evaluate(() => document.activeElement.id)) === "main");
}));

task(() => withPage("Header", "dropdown by touch", { viewport: { width: 1024, height: 768 }, hasTouch: true }, async (page) => {
  await open(page, "/");
  const toggle = page.locator(toggleSelector);
  const menu = page.locator("#treatments-menu");
  await toggle.tap();
  check("Header", "dropdown opens on tap", await menu.isVisible());
  await toggle.tap();
  await page.waitForTimeout(300);
  check("Header", "a second tap on the same button closes it", !(await menu.isVisible()), "the menu stays open");
}));

task(() => withPage("Mobile menu", "390px", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, async (page) => {
  await open(page, "/");
  await page.evaluate(() => scrollTo({ top: 1600, behavior: "instant" }));
  await page.waitForTimeout(200);
  const opener = page.getByRole("button", { name: "Open menu" });
  const dialog = page.locator('dialog[aria-label="Menu"]');
  const before = await page.evaluate(() => scrollY);
  await opener.evaluate((o) => { o.focus(); o.click(); });
  check("Mobile menu", "opens", await dialog.isVisible());
  check("Mobile menu", "covers the screen", await dialog.evaluate((d) => { const r = d.getBoundingClientRect(); return r.left <= 0 && r.top <= 0 && r.width >= innerWidth && r.height >= innerHeight; }));
  let escaped = "";
  for (let i = 0; i < 30; i++) {
    await page.keyboard.press("Tab");
    escaped ||= await page.evaluate(() => (document.activeElement === document.body || document.activeElement.closest("dialog") ? "" : document.activeElement.outerHTML.slice(0, 100)));
  }
  check("Mobile menu", "focus never reaches the page behind", !escaped, escaped);
  const during = await page.evaluate(() => scrollY);
  check("Mobile menu", "page behind is locked and keeps its place", (await page.evaluate(() => getComputedStyle(document.documentElement).overflowY)) === "hidden" && before > 1000 && during === before, { before, during });
  await dialog.locator("summary").tap();
  check("Mobile menu", "treatment list expands", await dialog.getByRole("link", { name: "Hydrafacial" }).isVisible());
  await page.keyboard.press("Escape");
  await page.waitForTimeout(100);
  check("Mobile menu", "Escape closes it, unlocks the page and returns focus", !(await dialog.isVisible())
    && (await page.evaluate(() => getComputedStyle(document.documentElement).overflowY)) !== "hidden"
    && (await opener.evaluate((o) => o === document.activeElement)));
  await opener.tap();
  await page.getByRole("button", { name: "Close menu" }).tap();
  check("Mobile menu", "close button works", !(await dialog.isVisible()));
  await opener.tap();
  await dialog.getByRole("link", { name: "Doctor" }).tap();
  await page.waitForURL("**/doctors/");
  await page.waitForTimeout(300);
  const after = await page.evaluate(() => ({ open: document.querySelectorAll("dialog[open]").length, lock: document.documentElement.style.overflow, y: scrollY }));
  check("Mobile menu", "navigation closes it, unlocks the page and starts at the top", after.open === 0 && !after.lock && after.y === 0, after);
  await opener.tap();
  await dialog.getByRole("link", { name: "Doctor" }).tap();
  await page.waitForTimeout(200);
  check("Mobile menu", "choosing the current page also closes it", !(await dialog.isVisible()));
}));

task(() => withPage("Mobile menu", "scroll lock", { viewport: { width: 800, height: 700 } }, async (page) => {
  await open(page, "/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.mouse.move(400, 300);
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(250);
  check("Mobile menu", "wheel doesn't move the page behind", (await page.evaluate(() => scrollY)) === 0);
  await page.setViewportSize({ width: 1200, height: 700 });
  await page.waitForTimeout(250);
  const s = await page.evaluate(() => ({ open: document.querySelectorAll("dialog[open]").length, lock: document.documentElement.style.overflow }));
  check("Mobile menu", "growing to desktop width closes and unlocks", s.open === 0 && !s.lock, s);
}));

task(() => withPage("Homepage", "carousel, FAQ and slider", {}, async (page) => {
  await open(page, "/");
  const carousel = page.locator('[aria-roledescription="carousel"]');
  await carousel.scrollIntoViewIfNeeded();
  const current = () => carousel.evaluate((c) => [...c.querySelectorAll('[aria-roledescription="slide"]')].findIndex((s) => !s.inert && getComputedStyle(s).visibility === "visible"));
  const total = await carousel.locator('[aria-roledescription="slide"]').count();
  const seen = [await current()];
  for (let i = 0; i < total; i++) { await carousel.getByRole("button", { name: "Next testimonial" }).click(); seen.push(await current()); }
  check("Carousel", "next goes through every slide and wraps", seen.join() === [...Array(total).keys(), 0].join(), seen);
  await carousel.getByRole("button", { name: "Previous testimonial" }).click();
  check("Carousel", "previous wraps to the last slide", (await current()) === total - 1);
  await carousel.getByRole("button", { name: "Show testimonial 1" }).click();
  check("Carousel", "dots jump to a slide and mark it", (await current()) === 0 && (await carousel.locator('[aria-current="true"]').getAttribute("aria-label")) === "Show testimonial 1");
  await page.keyboard.press("ArrowRight");
  check("Carousel", "arrow keys work", (await current()) === 1);
  const box = await carousel.locator('[aria-live="polite"]').boundingBox();
  await page.mouse.move(box.x + 300, box.y + 40);
  await page.mouse.down();
  await page.mouse.move(box.x + 100, box.y + 40, { steps: 5 });
  await page.mouse.up();
  check("Carousel", "drag to the left shows the next slide", (await current()) === 2 % total, await current());

  const faq = page.locator('button[aria-controls][aria-expanded]:not(header button)');
  const states = () => faq.evaluateAll((bs) => bs.map((b) => b.getAttribute("aria-expanded") === "true"));
  const heights = () => faq.evaluateAll((bs) => bs.map((b) => Math.round(document.getElementById(b.getAttribute("aria-controls")).getBoundingClientRect().height)));
  const first = await states();
  check("FAQ", "first answer starts open", first[0] && first.filter(Boolean).length === 1, first);
  await faq.nth(1).click();
  await page.waitForTimeout(100);
  let s = await states(); let h = await heights();
  check("FAQ", "opening one closes the other", s[1] && !s[0] && h[1] > 40 && h[0] === 0, { s, h });
  await faq.nth(1).click();
  await page.waitForTimeout(100);
  check("FAQ", "clicking again closes it", (await states()).every((v) => !v) && (await heights()).every((v) => v === 0));
  await faq.nth(2).focus();
  await page.keyboard.press("Enter");
  check("FAQ", "Enter opens it", (await states())[2]);
}));

for (const path of ["/", "/gallery/"]) {
  task(() => withPage("Comparison", path, {}, async (page) => {
    await open(page, path);
    const input = page.locator('input[type="range"]').first();
    await input.scrollIntoViewIfNeeded();
    const split = () => input.evaluate((i) => [Number(i.value), i.parentElement.style.getPropertyValue("--split"), i.getAttribute("aria-valuetext")]);
    await input.focus();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    let v = await split();
    check("Comparison", `${path}: arrow keys move it`, v[0] === 52 && v[1] === "52%" && v[2].startsWith("52%"), v);
    await page.keyboard.press("Home");
    v = await split();
    check("Comparison", `${path}: Home goes to 0`, v[0] === 0, v);
    await page.keyboard.press("End");
    const b = await input.boundingBox();
    const at = (x) => [b.x + b.width * x, b.y + b.height / 2];
    await page.mouse.move(...at(0.98));
    await page.mouse.down();
    await page.mouse.move(...at(0.6), { steps: 6 });
    await page.mouse.move(...at(0.25), { steps: 6 });
    await page.mouse.up();
    await painted(page);
    v = await split();
    const handle = await input.evaluate((i) => { const f = i.parentElement.getBoundingClientRect(); const line = i.parentElement.querySelector('[class*="handle"]').getBoundingClientRect(); return (line.left + line.width / 2 - f.left) / f.width; });
    check("Comparison", `${path}: dragging moves the divider with the pointer`, Math.abs(v[0] - 25) <= 3 && Math.abs(handle - 0.25) < 0.03, { v, handle });
  }));
}

task(() => withPage("Gallery", "filter and lightbox", {}, async (page) => {
  await open(page, "/gallery/");
  const group = page.getByRole("group", { name: "Filter photos" });
  const cards = page.locator('[role="group"][aria-label="Filter photos"] + ul > li');
  const total = await cards.count();
  let sum = 0;
  for (const name of ["Spaces", "Care", "Skin and hair"]) {
    await group.getByRole("button", { name, exact: true }).click();
    const n = await cards.count();
    sum += n;
    check("Gallery", `filter "${name}" narrows the list and says so`, n > 0 && n < total && (await group.locator('[aria-pressed="true"]').innerText()) === name && (await group.getByRole("status").innerText()).startsWith(`${n} `), n);
  }
  check("Gallery", "categories add up to all photos", sum === total, { sum, total });

  const box = page.locator('dialog[aria-label="Photo viewer"]');
  const card = cards.nth(1).locator("button");
  const n = await cards.count();
  await card.click();
  const count = () => box.locator("figcaption span").last().innerText();
  check("Gallery", "lightbox opens on the chosen photo of the filtered set", (await box.isVisible()) && (await count()) === `2 of ${n}`, await count());
  await page.waitForFunction(() => { const i = document.querySelector("dialog[open] img"); return i?.complete && i.naturalWidth; });
  await page.keyboard.press("ArrowRight");
  const right = await count();
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  const left = await count();
  await page.keyboard.press("ArrowLeft");
  check("Gallery", "arrow keys step and wrap", right === `3 of ${n}` && left === `1 of ${n}` && (await count()) === `${n} of ${n}`, { right, left });
  await box.getByRole("button", { name: "Next photo" }).click();
  check("Gallery", "next button works", (await count()) === `1 of ${n}`);
  let outside = false;
  for (let i = 0; i < 6; i++) { await page.keyboard.press("Tab"); outside ||= await page.evaluate(() => document.activeElement !== document.body && !document.activeElement.closest("dialog")); }
  check("Gallery", "focus stays in the lightbox", !outside);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(100);
  check("Gallery", "Escape closes it and focus returns to the card", !(await box.isVisible()) && (await card.evaluate((c) => c === document.activeElement)), await page.evaluate(() => document.activeElement.outerHTML.slice(0, 150)));
  await card.click();
  const y = await page.evaluate(() => scrollY);
  await page.mouse.move(700, 400);
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(300);
  check("Gallery", "wheel doesn't move the page behind the lightbox", (await page.evaluate(() => scrollY)) === y);
  await box.getByRole("button", { name: "Close photo viewer" }).click();
  check("Gallery", "closing the lightbox unlocks the page", await page.waitForFunction(() => getComputedStyle(document.documentElement).overflowY !== "hidden", null, { timeout: 2000 }).then(() => true, () => false));
  check("Gallery", "close button works", !(await box.isVisible()));
}));

task(() => withPage("Blog", "filter and article links", {}, async (page) => {
  await open(page, "/blog/");
  const group = page.getByRole("group", { name: "Filter articles by topic" });
  const articles = () => page.locator("main a[href^='/blog/']").evaluateAll((a) => new Set(a.map((l) => l.pathname)).size);
  const total = await articles();
  check("Blog", "all articles are listed", total === articleRoutes.length, { total, routes: articleRoutes.length });
  let sum = 0;
  const topics = await group.getByRole("button").allInnerTexts();
  for (const t of topics.slice(1)) {
    await group.getByRole("button", { name: t, exact: true }).click();
    const n = await articles();
    sum += n;
    check("Blog", `topic "${t}" filters and says so`, n > 0 && n < total && (await page.locator("main [role=status]").innerText()).startsWith(`${n} `), n);
  }
  check("Blog", "topics add up to all articles", sum === total, { sum, total });

  await open(page, articleRoutes[0]);
  const pager = page.getByRole("navigation", { name: "More articles" }).getByRole("link");
  const visited = new Set();
  for (let i = 0; i < articleRoutes.length; i++) {
    visited.add(new URL(page.url()).pathname);
    const target = await pager.last().evaluate((a) => a.pathname);
    await pager.last().click();
    await page.waitForURL(`**${target}`);
    await page.waitForTimeout(80);
  }
  check("Blog", "next visits every article and comes back", visited.size === articleRoutes.length && new URL(page.url()).pathname === articleRoutes[0], [...visited]);
  const previous = await pager.first().evaluate((a) => a.pathname);
  await pager.first().click();
  await page.waitForURL(`**${previous}`);
  check("Blog", "previous goes back", articleRoutes.includes(previous) && previous !== articleRoutes[0]);
}));

task(() => withPage("Treatments", "next and previous", {}, async (page) => {
  await open(page, "/treatments/carbon-laser/");
  const pager = page.getByRole("navigation", { name: "More treatments" }).getByRole("link");
  const visited = new Set();
  for (let i = 0; i < treatmentRoutes.length; i++) {
    visited.add(new URL(page.url()).pathname);
    const target = await pager.last().evaluate((a) => a.pathname);
    await pager.last().click();
    await page.waitForURL(`**${target}`);
    await page.waitForTimeout(60);
  }
  check("Treatments", "next visits every treatment and comes back", visited.size === treatmentRoutes.length && page.url().endsWith("/treatments/carbon-laser/"), visited.size);
  await pager.first().click();
  await page.waitForURL((u) => !u.pathname.endsWith("/carbon-laser/"));
  check("Treatments", "previous works and opens at the top", (await page.evaluate(() => scrollY)) === 0);
}));

// Pages replaced at the client's request must be gone, and nothing may link to them.
const removed = ["acne", "acne-scars", "pigmentation", "melasma", "eczema", "psoriasis", "fungal-infections", "skin-allergies", "hair-loss", "dandruff-scalp",
  "chemical-peels", "laser-treatments", "skin-rejuvenation", "scar-treatments", "anti-ageing", "skin-brightening", "hair-fall-evaluation", "scalp-treatments", "prp"];
task(async () => {
  const statuses = await Promise.all(removed.map((s) => fetch(`${base}/treatments/${s}/`).then((r) => r.status)));
  check("Treatments", "the 19 old treatment pages return 404", statuses.every((s) => s === 404), statuses);
});
task(() => withPage("Doctor", "profile", {}, async (page) => {
  await open(page, "/doctors/");
  check("Doctor", "one profile, for Dr. Prernaa Suryataley", (await page.locator("main article").count()) === 1 && /Dr\.\sPrernaa Suryataley/.test(await page.locator("main article h2").innerText()));
  await open(page, "/");
  check("Doctor", "homepage shows one doctor", (await page.locator('section[aria-label="Our doctor"] article').count()) === 1);
}));

for (const path of ["/", "/contact/"]) {
  task(() => withPage("Clinic details", path, {}, async (page) => {
    await open(page, path);
    const text = (await page.locator("body").innerText()).replace(/\s+/g, " ");
    for (const detail of ["APEX Speciality Clinic", "084079 85261", "Monday to Friday 12–9 PM", "Saturday 11 AM–9 PM", "Sunday Closed", "Plot 51, Swami Vivekanand Road", "Pune, Maharashtra 411037"]) {
      check("Clinic details", `${path}: shows "${detail}"`, text.includes(detail));
    }
    check("Clinic details", `${path}: no old placeholder details`, !/Your Clinic|\+00 0|hello@example|Add opening hours|Street address/.test(text));
    const map = page.locator('iframe[title="Google map showing APEX Speciality Clinic"]');
    check("Clinic details", `${path}: has the clinic's Google map`, (await map.count()) === 1 && (await map.getAttribute("src")).includes("cid=10960935272857056987"));
  }));
}

// The clinic name, menu and buttons must fit side by side at every width.
task(() => withPage("Header", "fits at every width", {}, async (page) => {
  const bad = [];
  await open(page, "/");
  for (const width of [320, 360, 375, 390, 480, 599, 600, 768, 999, 1000, 1024, 1100, 1179, 1180, 1280, 1319, 1320, 1366, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await painted(page);
    const fit = await page.evaluate(() => {
      const bar = document.querySelector("header > div");
      const boxes = [...bar.children].map((e) => e.getBoundingClientRect()).filter((r) => r.width);
      return {
        gap: Math.min(...boxes.slice(1).map((r, i) => r.left - boxes[i].right)),
        spare: bar.getBoundingClientRect().right - parseFloat(getComputedStyle(bar).paddingRight) - boxes.at(-1).right,
        over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    });
    if (fit.gap < 11 || fit.spare < -1 || fit.over > 0) bad.push({ width, ...fit });
  }
  check("Header", "name, menu and buttons fit from 320 to 1440px", bad.length === 0, bad);
}));

task(() => withPage("Homepage", "concern finder", {}, async (page) => {
  await open(page, "/");
  const group = page.getByRole("group", { name: "What would you like help with?" });
  const section = page.locator('section[aria-labelledby="finder-title"]');
  const buttons = group.getByRole("button");
  const total = await buttons.count();
  check("Homepage", "finder starts on the first concern", total === 7 && (await buttons.first().getAttribute("aria-pressed")) === "true");
  // A treatment listed under two concerns may reuse a photo that is already on screen.
  const early = await section.locator("ul[hidden] img").evaluateAll((l) => {
    const onPage = new Set([...document.images].filter((i) => i.checkVisibility()).map((i) => i.currentSrc));
    return l.filter((i) => i.naturalWidth && !onPage.has(i.currentSrc)).map((i) => i.currentSrc);
  });
  check("Homepage", "finder doesn't download photos for unselected concerns", early.length === 0, early);
  const heights = new Set();
  for (let i = 0; i < total; i++) {
    const button = buttons.nth(i);
    const name = await button.innerText();
    if (i % 2) { await button.focus(); await page.keyboard.press("Enter"); } else await button.click();
    const list = section.getByRole("list", { name, exact: true });
    await list.waitFor({ state: "visible", timeout: 2000 }).catch(() => {});
    const links = await list.locator('a[href^="/treatments/"]').count();
    const shown = await section.locator("ul").evaluateAll((uls) => uls.filter((u) => getComputedStyle(u).visibility === "visible" && u.getClientRects().length).length);
    const status = await section.getByRole("status").innerText();
    heights.add(Math.round((await section.boundingBox()).height));
    check("Homepage", `finder: "${name}" shows only its treatments`, shown === 1 && links > 0 && status.startsWith(`${links} `) && (await group.locator('[aria-pressed="true"]').innerText()) === name, { shown, links, status });
    const photos = await list.locator("img").evaluateAll((l) => Promise.all(l.map(async (i) => { i.loading = "eager"; await i.decode().catch(() => {}); return i.naturalWidth ? i.currentSrc : ""; })));
    check("Homepage", `finder: every "${name}" treatment has its own photo`, photos.length === links && photos.every(Boolean) && new Set(photos).size === links, photos);
  }
  check("Homepage", "finder keeps its height, so the page doesn't jump", heights.size === 1, [...heights]);
  await group.getByRole("button", { name: "Hair fall" }).click();
  await section.getByRole("link", { name: "GFC hair treatment" }).click();
  await page.waitForURL("**/treatments/gfc-hair-treatment/", { timeout: 5000 }).catch(() => {});
  check("Homepage", "finder results open the treatment page", page.url().endsWith("/treatments/gfc-hair-treatment/"), page.url());
}));

task(() => withPage("Homepage", "treatment photo cards", {}, async (page) => {
  await open(page, "/");
  await page.getByRole("link", { name: "Hair and brows", exact: true }).click();
  await page.waitForURL("**/treatments/#hair", { timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(1200);
  const top = await page.locator("#hair-title").evaluate((h) => h.getBoundingClientRect().top);
  check("Homepage", "a category card opens that part of the treatments page", top > 60 && top < 500, { url: page.url(), top });
}));

for (const path of ["/", "/about/", "/treatments/cryotherapy/"]) task(() => withPage("Header", `floating bar on ${path}`, {}, async (page) => {
  await open(page, path);
  await page.evaluate(() => scrollTo({ top: 1500, behavior: "instant" }));
  await painted(page);
  const bar = await page.locator("body > header > div").evaluate((e) => { const r = e.getBoundingClientRect(); return { top: r.top, bg: getComputedStyle(e).backgroundColor, hit: e.contains(document.elementFromPoint(r.left + 60, r.top + 30)), beside: !document.querySelector("body > header").contains(document.elementFromPoint(10, r.top + 30)) }; });
  check("Header", `${path}: bar floats, solid, and doesn't block the page beside it`, bar.top > 0 && bar.top < 40 && bar.hit && bar.beside && !/, 0\)|transparent/.test(bar.bg), bar);
}));

// Every page opens with a plum panel behind the floating bar, and its text must start below the bar.
for (const width of [1440, 390]) task(() => withPage("Layout", `page tops at ${width}`, { viewport: { width, height: 900 } }, async (page) => {
  for (const path of mainRoutes) {
    await open(page, path);
    const top = await page.evaluate(() => {
      const bar = document.querySelector("body > header > div").getBoundingClientRect();
      const panel = document.querySelector("main .dark").getBoundingClientRect();
      const first = document.querySelector("main .dark :is(nav, h1)").getBoundingClientRect();
      return { behind: panel.top < bar.top && panel.left < bar.left && panel.right > bar.right, gap: Math.round(first.top - bar.bottom) };
    });
    check("Layout", `${path} at ${width}: panel sits behind the header, text below it`, top.behind && top.gap >= 8, top);
  }
}));

// Headings must not land under the sticky bars after a jump.
for (const [path, nav, width] of [["/treatments/", "Treatment categories", 1440], ["/treatments/", "Treatment categories", 390], [articleRoutes[0], "In this article", 1440], [articleRoutes[0], "In this article", 390]]) {
  task(() => withPage("Anchors", `${path} at ${width}`, { viewport: { width, height: 844 } }, async (page) => {
    await open(page, path);
    const links = page.getByRole("navigation", { name: nav }).getByRole("link");
    const covered = [];
    for (let i = 0; i < await links.count(); i++) {
      await page.evaluate(() => scrollTo(0, 0));
      await links.nth(i).click();
      await page.waitForTimeout(250);
      const r = await page.evaluate(() => {
        const h = document.getElementById(decodeURIComponent(location.hash.slice(1)))?.querySelector("h2")?.getBoundingClientRect();
        if (!h) return "no target";
        const hit = document.elementFromPoint(h.left + 5, h.top + 3);
        return h.top >= 0 && h.top < innerHeight && hit?.closest("h2") ? "" : `${location.hash} top ${Math.round(h.top)} under ${hit?.outerHTML.slice(0, 80)}`;
      });
      if (r) covered.push(r);
    }
    check("Anchors", `${path} at ${width}: jump links show the heading`, covered.length === 0, covered);
  }));
}

for (const reducedMotion of ["reduce", "no-preference"]) {
  task(() => withPage("Motion", reducedMotion, { reducedMotion, viewport: { width: 1024, height: 768 } }, async (page) => {
    await open(page, "/about/");
    await page.evaluate(() => scrollTo({ top: 2500, behavior: "instant" }));
    const top = page.getByRole("button", { name: "Back to top" });
    await top.waitFor({ state: "visible" });
    await page.waitForTimeout(400);
    // Reads the position two frames after the click: a smooth scroll is still under way.
    const early = await top.evaluate((b) => new Promise((r) => { b.click(); requestAnimationFrame(() => requestAnimationFrame(() => r(scrollY))); }));
    await page.waitForFunction(() => scrollY === 0);
    check("Motion", `back to top reaches the top, ${reducedMotion === "reduce" ? "at once with reduced motion" : "smoothly by default"}`, reducedMotion === "reduce" ? early === 0 : early > 0, early);
    check("Motion", `${reducedMotion}: focus moves to the main content`, (await page.evaluate(() => document.activeElement.id)) === "main");
    await page.waitForTimeout(400);
    check("Motion", `${reducedMotion}: floating buttons hide again`, !(await top.isVisible()));
    if (reducedMotion === "reduce") {
      const running = await page.evaluate(() => [...document.querySelectorAll("[data-reveal]")].filter((e) => getComputedStyle(e).opacity !== "1").length);
      check("Motion", "reveal animation is off with reduced motion", running === 0, running);
    }
  }));
}

// --- Forms ---------------------------------------------------------------------
const day = (offset) => { const d = new Date(); d.setDate(d.getDate() + offset); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-"); };
const formCases = [
  { path: "/contact/", form: "Contact form", first: "name", required: ["name", "email", "message", "consent"], good: { name: "Test Person", email: "test@example.com", phone: "+00 1234567", message: "Hello from the test" }, bad: [["email", "nope@"], ["phone", "abc"]] },
  { path: "/appointment/", form: "Appointment request", first: "name", required: ["name", "phone", "date", "treatment", "consent"], good: { name: "Test Person", phone: "+00 (123) 456-7890", email: "test@example.com", date: day(3), treatment: "botox", message: "Hello from the test" }, bad: [["email", "no at sign"], ["phone", "12345"], ["date", day(-1)]] },
  { path: "/", form: "Contact form", first: "name", required: ["name", "email", "message", "consent"], good: { name: "Test Person", email: "test@example.com", message: "Hello from the test" }, bad: [["phone", "phone"]] },
];
for (const c of formCases) {
  task(() => withPage("Forms", c.path, {}, async (page) => {
    await open(page, c.path);
    const form = page.getByRole("form", { name: c.form });
    await form.scrollIntoViewIfNeeded();
    const field = (n) => form.locator(`[name="${n}"]`);
    const set = async (n, v) => ((await field(n).evaluate((e) => e.tagName)) === "SELECT" ? field(n).selectOption(v) : field(n).fill(v));
    const submit = form.locator('button[type="submit"]');
    const errorOf = (n) => field(n).evaluate((e) => (e.getAttribute("aria-invalid") === "true" ? (e.getAttribute("aria-describedby") ?? "").split(" ").map((id) => document.getElementById(id)).filter((x) => x && /error/.test(x.id)).map((x) => x.textContent).join() : ""));
    const invalid = () => form.locator('[aria-invalid="true"]').evaluateAll((e) => e.map((x) => x.name));

    await page.waitForLoadState("networkidle");
    const sent = [];
    page.on("request", (r) => sent.push(`${r.method()} ${r.url()}`));

    await submit.click();
    check("Forms", `${c.path}: empty submit marks each required field`, (await invalid()).join() === c.required.join(), await invalid());
    const messages = await Promise.all(c.required.map(errorOf));
    check("Forms", `${c.path}: each error has a linked message`, messages.every((m) => m.length > 5), messages);
    check("Forms", `${c.path}: focus goes to the first invalid field`, (await page.evaluate(() => document.activeElement.name)) === c.first);

    for (const [n, v] of Object.entries(c.good)) await set(n, v);
    await field("consent").check();
    check("Forms", `${c.path}: errors clear as fields are fixed`, (await invalid()).length === 0, await invalid());
    for (const [n, v] of c.bad) {
      await set(n, v);
      await submit.click();
      const error = await errorOf(n);
      const shown = /^20\d\d-/.test(v) ? "in the past" : v;
      check("Forms", `${c.path}: rejects ${n} "${shown}"`, error && (await form.getAttribute("aria-busy")) === "false", error);
      // Fails if the error that appears on blur moves the button away before the mouse is released.
      const focused = await page.evaluate(() => document.activeElement.name || document.activeElement.tagName);
      check("Forms", `${c.path}: the click after a bad ${n} submits and moves focus there`, focused === n, `focus is on ${focused}: the click did not reach the button`);
      await set(n, c.good[n] ?? "");
    }

    await submit.click();
    const busy = await form.evaluate((f) => ({ busy: f.getAttribute("aria-busy"), text: f.querySelector('button[type="submit"]').innerText, disabled: f.querySelector('button[type="submit"]').getAttribute("aria-disabled") }));
    check("Forms", `${c.path}: shows a loading state`, busy.busy === "true" && busy.disabled === "true" && /checking/i.test(busy.text), busy);
    const done = page.locator('main [role="status"]', { hasText: "demo" });
    await done.waitFor();
    const text = await done.innerText();
    check("Forms", `${c.path}: success says it is a demo and nothing was sent`, /this is a demo/i.test(text) && /(nothing is booked|nothing was sent)/i.test(text), text);
    check("Forms", `${c.path}: success message gets focus`, await done.evaluate((d) => d === document.activeElement));
    // Link prefetches and images may load meanwhile. Anything else, or anything typed, is a failure.
    const leaks = sent.filter((s) => !/^(HEAD|GET) \S+?(\/|\/maps\?cid=\d+&hl=en&z=16&output=embed|\.txt\?_rsc=[\w-]+|\.webp|\.js)$/.test(s) || /test(%20|\+| )person|test@|1234567|hello/i.test(decodeURIComponent(s)));
    check("Forms", `${c.path}: nothing is sent`, leaks.length === 0, leaks);
    const kept = await page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }) + document.cookie + location.search);
    check("Forms", `${c.path}: nothing typed is stored`, !/Test Person|1234567/.test(kept), kept);
    await done.getByRole("button").click();
    check("Forms", `${c.path}: form can be filled in again, empty`, (await field("name").inputValue()) === "" && (await invalid()).length === 0);
  }));
}

task(() => withPage("Forms", "preselect", {}, async (page) => {
  const value = () => page.locator('form[aria-label="Appointment request"] [name="treatment"]').inputValue();
  await open(page, "/appointment/?treatment=cryotherapy");
  check("Forms", "?treatment=cryotherapy preselects it", (await value()) === "cryotherapy", await value());
  await open(page, "/appointment/?treatment=not-a-treatment");
  check("Forms", "an unknown ?treatment= is ignored", (await value()) === "", await value());
  await open(page, "/treatments/hifu/");
  await page.locator('main a[href*="treatment=hifu"]').first().click();
  await page.waitForURL("**/appointment/**");
  await page.waitForTimeout(300);
  check("Forms", "booking link on a treatment page preselects it", (await value()) === "hifu", await value());
  const min = await page.locator('[name="date"]').getAttribute("min");
  check("Forms", "date picker starts at today", min === day(0), min);
}));

// Before the scripts load, the browser would submit the form itself.
task(() => withPage("Forms", "without JavaScript", { javaScriptEnabled: false }, async (page) => {
  await page.goto(base + "/contact/");
  await page.locator('main [name="name"]').fill("Test Person");
  const submit = page.locator('main form button[type="submit"]');
  if (await submit.isEnabled()) await submit.click();
  await page.waitForTimeout(400);
  check("Forms", "submitting before the scripts load keeps typed details out of the address", !/Test/.test(page.url()), page.url());
}));

// --- Layout details seen by eye ---------------------------------------------------
task(() => withPage("Layout", "homepage", {}, async (page) => {
  for (const width of [1000, 1024, 1100, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await open(page, "/");
    const gaps = await page.evaluate(() => {
      const heading = (t) => [...document.querySelectorAll("h3")].find((h) => h.textContent === t);
      // The larger of the two gaps: the items are stacked when wide, side by side when narrower.
      const box = (t) => heading(t)?.parentElement.getBoundingClientRect();
      const inner = (t) => { const h = heading(t).getBoundingClientRect(), p = heading(t).nextElementSibling.getBoundingClientRect(); return { top: h.top, bottom: p.bottom }; };
      const gap = (a, b) => (box(a) && box(b) ? Math.round(Math.max(inner(b).top - inner(a).bottom, box(b).left - box(a).right)) : null);
      return [gap("Diagnosis before treatment", "Plans you can follow"), gap("Honest expectations", "Care for every skin tone")];
    });
    check("Layout", `"Why choose" cards are at least 16px apart at ${width}`, gaps.every((g) => g >= 16), `gaps ${gaps}`);
  }
}));

// Text over homepage photos: hide it, then compare its colour with the pixels behind each line.
const photoHeadings = ["Not sure what your skin needs?", "Laser and energy", "Peels and facials", "Injectables", "Hair and brows", "Moles, warts and scars"];
for (const width of [1440, 1024, 768, 390]) task(() => withPage("Contrast", `text on photos at ${width}`, { viewport: { width, height: 900 } }, async (page) => {
  await open(page, "/");
  // Load every image first, so nothing moves between measuring the text and the screenshot.
  await loadImages(page);
  for (const name of photoHeadings) {
    const heading = page.locator("main").getByRole("heading", { name, exact: true });
    await heading.evaluate((h) => h.scrollIntoView({ block: "center", behavior: "instant" }));
    await page.waitForTimeout(700);
    await page.addStyleTag({ content: "body>header,body>div{visibility:hidden}" });
    const lines = await heading.evaluate((h) => {
      const parts = [h, ...h.parentElement.querySelectorAll("p")];
      const out = parts.flatMap((e) => {
        const range = document.createRange();
        range.selectNodeContents(e);
        const colour = getComputedStyle(e).color.match(/[\d.]+/g).slice(0, 3).map(Number);
        return [...range.getClientRects()].map((r) => ({ x: r.x, y: r.y, w: r.width, h: r.height, colour, need: e === h ? 3 : 4.5, tag: e.tagName }));
      });
      parts.forEach((e) => { e.style.color = "transparent"; });
      return out;
    });
    await painted(page);
    const png = (await page.screenshot()).toString("base64");
    const worst = await page.evaluate(async ({ png, lines }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${png}`;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.width; canvas.height = image.height;
      const g = canvas.getContext("2d");
      g.drawImage(image, 0, 0);
      const luminance = (c) => c.map((v) => { const s = v / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
      return lines.map((l) => {
        const d = g.getImageData(l.x, l.y, Math.max(1, l.w), Math.max(1, l.h)).data;
        const text = luminance(l.colour);
        const ratios = [];
        for (let k = 0; k < d.length; k += 4) ratios.push((text + 0.05) / (luminance([d[k], d[k + 1], d[k + 2]]) + 0.05));
        ratios.sort((a, b) => a - b);
        // The 5th percentile ignores a few stray bright pixels.
        return { tag: l.tag, need: l.need, ratio: Math.round(ratios[Math.floor(ratios.length * 0.05)] * 100) / 100 };
      });
    }, { png, lines });
    check("Contrast", `"${name}" on its photo at ${width}`, worst.length > 0 && worst.every((l) => l.ratio >= l.need), worst.filter((l) => l.ratio < l.need));
  }
}));

// --- Contrast --------------------------------------------------------------------
const measureContrast = async (scope) => {
  const canvas = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: true });
  const cache = new Map();
  const rgba = (css) => {
    if (!cache.has(css)) {
      canvas.clearRect(0, 0, 1, 1);
      canvas.fillStyle = css;
      canvas.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data;
      cache.set(css, [r, g, b, a / 255]);
    }
    return cache.get(css);
  };
  const over = (top, under) => top.slice(0, 3).map((c, i) => c * top[3] + under[i] * (1 - top[3]));
  const luminance = (c) => c.map((v) => { const s = v / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  const seen = new Map();
  let measured = 0;
  let covered = 0;
  const photo = new Set();
  const root = scope ? document.querySelector(scope) : document.body;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const elements = new Set();
  while (walker.nextNode()) if (walker.currentNode.data.trim()) elements.add(walker.currentNode.parentElement);
  for (const e of elements) {
    if (!e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) || e.closest(".sr-only, .skip-link, option, [inert]")) continue;
    e.scrollIntoView({ block: "center", behavior: "instant" });
    const node = [...e.childNodes].find((n) => n.nodeType === 3 && n.data.trim());
    const range = document.createRange();
    range.selectNodeContents(node);
    const r = range.getClientRects()[0];
    if (!r?.width) continue;
    const stack = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    const index = stack.indexOf(e);
    if (index < 0) { covered++; continue; }
    // Collect layers from the text down to the first solid colour.
    const layers = [];
    let onPhoto = false;
    for (const s of stack.slice(index)) {
      const cs = getComputedStyle(s);
      if (/^(IMG|VIDEO|CANVAS|IFRAME)$/.test(s.tagName) || cs.backgroundImage !== "none") { onPhoto = true; break; }
      const c = rgba(cs.backgroundColor);
      if (c[3] > 0) layers.push(c);
      if (c[3] === 1) break;
    }
    if (onPhoto) { photo.add(e.textContent.trim().slice(0, 40)); continue; }
    let back = [255, 255, 255];
    for (const l of layers.reverse()) back = over(l, back);
    const style = getComputedStyle(e);
    let alpha = 1;
    for (let p = e; p; p = p.parentElement) alpha *= Number(getComputedStyle(p).opacity);
    const ink = rgba(style.color);
    const front = over([...ink.slice(0, 3), ink[3] * alpha], back);
    const [hi, lo] = [luminance(front), luminance(back)].sort((a, b) => b - a);
    const ratio = (hi + 0.05) / (lo + 0.05);
    const size = parseFloat(style.fontSize);
    const need = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
    measured++;
    const key = `${front.map(Math.round)} on ${back.map(Math.round)}`;
    if (ratio < need || !seen.has(key)) seen.set(key, { ratio: Math.round(ratio * 100) / 100, need, ok: ratio >= need, text: e.textContent.trim().slice(0, 40) });
  }
  const pairs = [...seen].map(([key, v]) => ({ key, ...v }));
  return { measured, covered, photo: [...photo], low: pairs.filter((p) => !p.ok), least: Math.min(...pairs.map((p) => p.ratio)) };
};

let contrastTotal = 0;
let least = Infinity;
const photoText = new Set();
const contrast = async (page, name, scope) => {
  // Hover and state transitions would otherwise be measured half way.
  await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important}" });
  const c = await page.evaluate(measureContrast, scope);
  contrastTotal += c.measured;
  least = Math.min(least, c.least);
  c.photo.forEach((t) => photoText.add(t));
  check("Contrast", `${name}: ${c.measured} text elements`, c.measured > 0 && c.low.length === 0, c.low);
};
for (const [width, height] of [[1440, 900], [390, 844]]) {
  for (const half of [0, 1]) {
    task(() => withPage("Contrast", `${width}px, pages ${half + 1}/2`, { viewport: { width, height } }, async (page) => {
      for (const path of mainRoutes.filter((_, i) => i % 2 === half)) {
        await open(page, path);
        await contrast(page, `${path} at ${width}`);
      }
      if (half) return;
      await open(page, "/contact/");
      await page.locator('form button[type="submit"]').click();
      await contrast(page, `form errors at ${width}`, "form");
      await open(page, "/");
      if (width > 1000) {
        await page.locator(toggleSelector).click();
        await contrast(page, "treatments dropdown", "#treatments-menu");
      } else {
        await page.getByRole("button", { name: "Open menu" }).click();
        await page.locator('dialog[open] summary').click();
        await contrast(page, "mobile menu", "dialog[open]");
      }
    }));
  }
}

// --- Tap targets -------------------------------------------------------------------
task(() => withPage("Tap targets", "390px", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, async (page) => {
  const small = () => {
    const out = [];
    for (const e of document.querySelectorAll("a[href], button, summary, input, select, textarea")) {
      if (!e.checkVisibility({ visibilityProperty: true }) || e.closest(".skip-link, [inert]")) continue;
      const modal = document.querySelector("dialog[open]");
      if (modal && !modal.contains(e)) continue;
      const r = e.getBoundingClientRect();
      if (r.width >= 43.5 && r.height >= 43.5) continue;
      // Links inside a sentence or heading are allowed. A checkbox counts with its label.
      if (e.matches("a") && getComputedStyle(e).display === "inline" && e.closest("p, dd, h2, h3")) continue;
      if (e.type === "checkbox") { const l = e.labels[0]?.getBoundingClientRect(); if (l && l.height >= 24) continue; }
      const control = e.matches("button, summary, .btn, input, select, textarea") || Boolean(e.closest("nav"));
      out.push({ control, tiny: Math.min(r.width, r.height) < 24, text: `${e.closest("footer") ? "footer " : e.closest("nav") ? "nav " : ""}${e.tagName.toLowerCase()} "${(e.textContent.trim() || e.name || e.getAttribute("aria-label") || "").slice(0, 30)}" ${Math.round(r.width)}x${Math.round(r.height)}` });
    }
    return out;
  };
  const all = new Map();
  for (const path of mainRoutes) {
    await open(page, path);
    await page.evaluate(() => scrollTo(0, 1500));
    await page.waitForTimeout(80);
    const found = await page.evaluate(small);
    found.forEach((f) => all.set(f.text, { ...f, path: all.get(f.text)?.path ?? path }));
    check("Tap targets", `${path}: nothing under 24px`, !found.some((f) => f.tiny), found.filter((f) => f.tiny).map((f) => f.text));
  }
  await page.getByRole("button", { name: "Open menu" }).tap();
  await page.locator("dialog[open] summary").tap();
  const inMenu = await page.evaluate(small);
  check("Tap targets", "mobile menu: all at least 44px", inMenu.length === 0, inMenu.map((f) => f.text));
  const buttons = [...all.values()].filter((f) => f.control);
  if (buttons.length) note(`Controls under 44px at 390px (${buttons.length}): ${buttons.map((f) => `${f.path} ${f.text}`).join("; ")}`);
  const links = [...all.values()].filter((f) => !f.control);
  if (links.length) note(`Other links under 44px at 390px (${links.length}): ${links.map((f) => `${f.path} ${f.text}`).join("; ")}`);
}));

// --- Run -----------------------------------------------------------------------------
let nextTask = 0;
await Promise.all(Array.from({ length: LIMIT }, async () => { while (nextTask < tasks.length) await tasks[nextTask++](); }));

// Checks across pages
const facts = [...pages];
const duplicates = (key) => facts.filter(([, f], i) => facts.findIndex(([, g]) => g[key] === f[key]) !== i).map(([p, f]) => `${p}: ${f[key]}`);
check("Links", "link prefetch files exist (otherwise a console error on every page)", brokenPrefetches.size === 0, `${brokenPrefetches.size} missing, such as ${[...brokenPrefetches.keys()].slice(0, 3).join(", ")}`);
check("Routes", "titles are unique", duplicates("title").length === 0, duplicates("title"));
check("Routes", "descriptions are unique", duplicates("description").length === 0, duplicates("description"));

const internal = new Map();
const special = new Map();
let linkCount = 0;
for (const [path, f] of facts) {
  for (const l of f.links) {
    linkCount++;
    const url = new URL(l.href);
    if (url.origin === origin) internal.set(url.pathname + url.hash, [...(internal.get(url.pathname + url.hash) ?? []), path]);
    else special.set(l.href, l);
  }
}
const statuses = new Map();
await Promise.all([...new Set([...internal.keys()].map((u) => u.split("#")[0]))].map(async (p) => statuses.set(p, (await fetch(base + p)).status)));
for (const [link, from] of internal) {
  const [path, hash] = link.split("#");
  const target = pages.get(path) ?? pages.get(`${path}/`);
  const ok = statuses.get(path) === 200 && (!hash || target?.ids.includes(decodeURIComponent(hash)));
  check("Links", `${link} resolves`, ok, `status ${statuses.get(path)}, linked from ${[...new Set(from)].slice(0, 3)}`);
}
for (const [href, l] of special) {
  const kind = href.split(":")[0];
  if (kind === "tel") check("Links", href, /^tel:\+\d{7,15}$/.test(href), "not a valid tel: link");
  else if (kind === "mailto") check("Links", href, /^mailto:[^\s@]+@[^\s@]+\.[^\s@?]+$/.test(href), "not a valid mailto: link");
  else if (new URL(href).host === "wa.me") check("Links", "wa.me link: digits only, message, new tab", /^https:\/\/wa\.me\/\d{7,15}\?text=\S+$/.test(href) && l.target === "_blank" && l.rel.includes("noopener"), href);
  else check("Links", `external link ${href} opens safely`, l.target !== "_blank" || l.rel.includes("noopener"), l.rel);
}
for (const kind of ["tel:+918407985261", "https://wa.me/918407985261", "https://www.google.com/maps/dir/"]) check("Links", `site has a ${kind} link`, [...special.keys()].some((h) => h.startsWith(kind)));

const version = browser.version();
await browser.close();

// --- Summary ----------------------------------------------------------------------------
const areas = [...new Set(results.map((r) => r.area))];
console.log(`\n${base}  Chromium ${version}  ${routes.length} routes, ${linkCount} links (${internal.size} different internal targets), ${contrastTotal} text elements measured (lowest contrast ${least})\n`);
for (const a of areas) {
  const rows = results.filter((r) => r.area === a);
  const failed = rows.filter((r) => !r.ok).length;
  console.log(`${failed ? "FAIL" : "ok  "}  ${a.padEnd(14)} ${rows.length - failed}/${rows.length}`);
}
const failures = results.filter((r) => !r.ok);
if (failures.length) {
  console.log("\nFailed:");
  for (const f of failures) console.log(`- [${f.area}] ${f.name}\n    ${f.detail}`);
}
if (photoText.size) note(`Text over photos, check by eye (${photoText.size}): ${[...photoText].join(" | ")}`);
if (notes.length) console.log(`\nNotes:\n${notes.map((n) => `- ${n}`).join("\n")}`);
console.log(`\n${results.length - failures.length} passed, ${failures.length} failed in ${Math.round((Date.now() - started) / 1000)}s`);
process.exitCode = failures.length ? 1 : 0;
