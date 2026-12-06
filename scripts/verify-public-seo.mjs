#!/usr/bin/env node
/** Read-only production SEO release gate. GET requests only; never submits leads. */
const base = (process.argv[2] || "https://www.wiro4x4indochina.com").replace(
  /\/$/,
  ""
);
const results = [];
async function get(path) {
  const response = await fetch(base + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(30000),
  });
  return { response, html: await response.text() };
}
function record(name, ok, detail = "") {
  results.push({ name, ok, ...(detail ? { detail } : {}) });
}
const { response: sitemapResponse, html: sitemap } = await get("/sitemap.xml");
record("sitemap responds", sitemapResponse.status === 200);
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  match => match[1]
);
record(
  "sitemap contains public URLs",
  urls.length >= Number(process.env.SEO_MIN_URLS || 55),
  String(urls.length)
);
const pages = new Map();
for (let i = 0; i < urls.length; i += 5) {
  await Promise.all(
    urls.slice(i, i + 5).map(async url => {
      const path = new URL(url).pathname;
      try {
        const { response, html } = await get(path);
        pages.set(path, html);
        const canonical = html.match(
          /<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/
        )?.[1];
        const robots =
          html.match(/<meta\b[^>]*name="robots"[^>]*content="([^"]+)"/)?.[1] ||
          "";
        record(
          path,
          response.status === 200 &&
            canonical === url &&
            !/noindex/i.test(robots),
          `${response.status}, canonical=${canonical}`
        );
      } catch (error) {
        record(path, false, String(error));
      }
    })
  );
}
for (const [path, html] of pages) {
  record(`${path} one heading`, (html.match(/<h1\b/g) || []).length === 1);
  let validJson = true;
  for (const script of html.matchAll(
    /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g
  )) {
    try {
      JSON.parse(script[1]);
    } catch {
      validJson = false;
    }
  }
  record(`${path} structured data syntax`, validJson);
  if (path.startsWith("/he/"))
    record(
      `${path} Hebrew source`,
      /<html[^>]*lang="he"[^>]*dir="rtl"/.test(html)
    );
  const alternatives = [
    ...html.matchAll(/<link\b[^>]*hreflang="(en|he)"[^>]*href="([^"]+)"/g),
  ];
  if (alternatives.some(match => match[1] === "he")) {
    const canonical = html.match(
      /<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/
    )?.[1];
    const valid = alternatives.every(match => {
      const twin = pages.get(new URL(match[2]).pathname);
      return twin && twin.includes(`href="${canonical}"`);
    });
    record(`${path} reciprocal language links`, valid);
  }
}
for (const [path, text] of [
  ["/", "Private 4x4 tours from Chiang Mai."],
  ["/about", "Wiro founded WIRO 4x4"],
  ["/car-rental", "Insurance and excess"],
  [
    "/blog/kosher-dining-guide",
    "Vegetarian does not automatically mean kosher",
  ],
])
  record(`${path} initial content`, pages.get(path)?.includes(text) === true);
const article = pages.get("/blog/kosher-dining-guide") || "";
record(
  "kosher source URL preserved",
  article.includes(
    'href="https://www.chabad.org/library/article_cdo/aid/82691/jewish/Restaurants-Caterers-etc.htm"'
  )
);
record(
  "kosher misleading assurances absent",
  !/always kosher|offer meals that align with kosher dietary laws/.test(article)
);
const rental = pages.get("/car-rental") || "";
record(
  "rental unsupported promises absent",
  !/4\.9\/5|first-class insurance|unlimited mileage|free hotel/i.test(rental)
);
const { response: robotsResponse, html: robots } = await get("/robots.txt");
record(
  "robots sitemap declaration",
  robotsResponse.status === 200 &&
    robots.includes("Sitemap: https://www.wiro4x4indochina.com/sitemap.xml")
);
const { response: missing, html: missingHtml } = await get(
  "/seo-release-check-page-does-not-exist"
);
record(
  "unknown URL returns 404 and noindex",
  missing.status === 404 && missingHtml.includes("noindex")
);
const failures = results.filter(result => !result.ok);
console.log(
  JSON.stringify(
    {
      checkedAt: new Date().toISOString(),
      base,
      urls: urls.length,
      checks: results.length,
      passed: results.length - failures.length,
      failures,
      results,
    },
    null,
    2
  )
);
if (failures.length) process.exitCode = 1;
