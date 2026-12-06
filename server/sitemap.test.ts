import { describe, it, expect, vi } from "vitest";
import { readFileSync } from "node:fs";
import { generateSitemap, loadSitemapSources } from "./routes/sitemap";

describe("sitemap", () => {
  const commercialPairs = [
    {
      en: "/kosher-tours",
      he: "/he/kosher-tours-chiang-mai",
    },
    {
      en: "/hebrew-guide",
      he: "/he/hebrew-guide-chiang-mai",
    },
    {
      en: "/private-family-tours",
      he: "/he/private-family-tours-chiang-mai",
    },
  ] as const;

  it("generates valid XML with static pages", () => {
    const xml = generateSitemap([], [], [], "https://www.wiro4x4indochina.com");
    expect(xml).toContain('<?xml version="1.0"');
    expect(xml).toContain("<urlset");
    expect(xml).toContain("https://www.wiro4x4indochina.com/");
    expect(xml).not.toContain("https://www.wiro4x4indochina.com/pricing");
    expect(xml).toContain(
      "<loc>https://www.wiro4x4indochina.com/motorcycle-tours</loc>"
    );
    expect(xml).toContain(
      "<loc>https://www.wiro4x4indochina.com/motorcycle-tours/samoeng-loop</loc>"
    );
    expect(xml).toContain(
      "<loc>https://www.wiro4x4indochina.com/motorcycle-tours/mae-hong-son-loop</loc>"
    );
    expect(xml).toContain("https://www.wiro4x4indochina.com/gallery");
    expect(xml).toContain("https://www.wiro4x4indochina.com/packages");
    expect(xml).toContain("https://www.wiro4x4indochina.com/blog");
    expect(xml).toContain("https://www.wiro4x4indochina.com/about");
    expect(xml).toContain("https://www.wiro4x4indochina.com/kosher-tours");
    expect(xml).toContain("https://www.wiro4x4indochina.com/hebrew-guide");
    expect(xml).toContain("https://www.wiro4x4indochina.com/accessible-tours");
    expect(xml).toContain("https://www.wiro4x4indochina.com/faq");
    expect(xml).toContain("https://www.wiro4x4indochina.com/contact");
    expect(
      xml.match(/<loc>https:\/\/www\.wiro4x4indochina\.com\/about<\/loc>/g)
    ).toHaveLength(1);
  });

  it("keeps core tours and fallback articles in the sitemap without the database", () => {
    const xml = generateSitemap([], [], [], "https://www.wiro4x4indochina.com");
    const fallbackPaths = [
      "/tours/doi-inthanon-roof-of-thailand",
      "/tours/mae-kampong-hidden-village",
      "/tours/maerim-sticky-waterfalls",
      "/tours/doi-suthep-pui-beyond-temple",
      "/tours/mae-wang-jungle-wilderness",
      "/tours/samoeng-loop-mountain-circuit",
      "/blog/kosher-dining-guide",
      "/blog/israeli-traveler-tips",
      "/blog/cultural-etiquette",
      "/blog/off-road-adventure-guide",
      "/blog/doi-inthanon-experience",
      "/blog/elephant-sanctuary-guide",
      "/blog/samoeng-loop-guide-chiang-mai",
      "/blog/mae-hong-son-loop-guide-chiang-mai",
      "/blog/mae-kampong-or-samoeng",
      "/blog/chiang-mai-4x4-day-trips-by-interest",
    ];

    for (const path of fallbackPaths) {
      const escapedPath = path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      expect(
        xml.match(
          new RegExp(
            `<loc>https://www\\.wiro4x4indochina\\.com${escapedPath}</loc>`,
            "g"
          )
        ),
        path
      ).toHaveLength(1);
    }
  });

  it("includes tour, package, and blog slugs", () => {
    const tours = [{ slug: "doi-inthanon", updatedAt: "2026-05-10" }];
    const blogs = [{ slug: "kosher-guide", publishedAt: "2026-05-11" }];
    const packages = [{ slug: "weekend-adventure", updatedAt: "2026-05-12" }];
    const xml = generateSitemap(
      tours,
      blogs,
      packages,
      "https://www.wiro4x4indochina.com"
    );
    expect(xml).toContain("/tours/doi-inthanon");
    expect(xml).toContain("/packages/weekend-adventure");
    expect(xml).toContain("/blog/kosher-guide");
  });

  it("keeps the static sitemap available when dynamic content sources fail", async () => {
    const warning = vi.spyOn(console, "warn").mockImplementation(() => {});

    const sources = await loadSitemapSources({
      tours: async () => {
        throw new Error("tour database unavailable");
      },
      blogs: async () => [{ slug: "kosher-guide", publishedAt: "2026-05-11" }],
      packages: async () => {
        throw new Error("package database unavailable");
      },
    });
    const xml = generateSitemap(
      sources.tours,
      sources.blogs,
      sources.packages,
      "https://www.wiro4x4indochina.com"
    );

    expect(xml).toContain("<loc>https://www.wiro4x4indochina.com/</loc>");
    expect(xml).toContain(
      "<loc>https://www.wiro4x4indochina.com/blog/kosher-guide</loc>"
    );
    expect(xml).toContain(
      "<loc>https://www.wiro4x4indochina.com/tours/doi-inthanon-roof-of-thailand</loc>"
    );
    expect(xml).toContain(
      "<loc>https://www.wiro4x4indochina.com/blog/off-road-adventure-guide</loc>"
    );
    expect(warning).toHaveBeenCalledTimes(2);

    warning.mockRestore();
  });

  it("uses accurate lastmod values and omits dynamic lastmod when no date is available", () => {
    const xml = generateSitemap(
      [{ slug: "dated-tour", updatedAt: "2026-05-10T12:30:00.000Z" }],
      [{ slug: "undated-blog" }],
      [],
      "https://www.wiro4x4indochina.com/"
    );

    expect(xml).toContain(
      "<loc>https://www.wiro4x4indochina.com/tours/dated-tour</loc>\n    <lastmod>2026-05-10</lastmod>"
    );
    expect(xml).toContain(
      "<loc>https://www.wiro4x4indochina.com/blog/undated-blog</loc>\n    <changefreq>monthly</changefreq>"
    );
    expect(xml).not.toContain("https://www.wiro4x4indochina.com//");
  });

  it("does not duplicate static package URLs when the same package comes from the database", () => {
    const xml = generateSitemap(
      [],
      [],
      [{ slug: "northern-thailand-3d2n", updatedAt: "2026-05-18" }],
      "https://www.wiro4x4indochina.com"
    );

    const occurrences = xml.match(
      /https:\/\/www\.wiro4x4indochina\.com\/packages\/northern-thailand-3d2n/g
    );
    expect(occurrences).toHaveLength(3);
  });

  it("does not duplicate fallback URLs when the same content comes from the database", () => {
    const xml = generateSitemap(
      [
        {
          slug: "doi-inthanon-roof-of-thailand",
          updatedAt: "2026-07-31",
        },
      ],
      [
        {
          slug: "off-road-adventure-guide",
          publishedAt: "2026-07-31",
        },
      ],
      [],
      "https://www.wiro4x4indochina.com"
    );

    for (const path of [
      "/tours/doi-inthanon-roof-of-thailand",
      "/blog/off-road-adventure-guide",
    ]) {
      const escapedPath = path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      expect(
        xml.match(
          new RegExp(
            `<loc>https://www\\.wiro4x4indochina\\.com${escapedPath}</loc>`,
            "g"
          )
        ),
        path
      ).toHaveLength(1);
    }
  });

  it("includes every commercial canonical once with reciprocal language alternates", () => {
    const xml = generateSitemap([], [], [], "https://www.wiro4x4indochina.com");

    for (const pair of commercialPairs) {
      for (const path of [pair.en, pair.he]) {
        const escapedPath = path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const canonicalMatches = xml.match(
          new RegExp(
            `<loc>https://www\\.wiro4x4indochina\\.com${escapedPath}</loc>`,
            "g"
          )
        );
        expect(canonicalMatches, path).toHaveLength(1);

        const block = xml.match(
          new RegExp(
            `<url>\\s*<loc>https://www\\.wiro4x4indochina\\.com${escapedPath}</loc>[\\s\\S]*?</url>`
          )
        )?.[0];
        expect(block, path).toBeTruthy();
        expect(block).toContain(
          `hreflang="en" href="https://www.wiro4x4indochina.com${pair.en}"`
        );
        expect(block).toContain(
          `hreflang="he" href="https://www.wiro4x4indochina.com${pair.he}"`
        );
        expect(block).toContain(
          `hreflang="x-default" href="https://www.wiro4x4indochina.com${pair.en}"`
        );
      }
    }
  });

  it("rejects traversal and malformed dynamic slugs before they can normalize to private routes", () => {
    const xml = generateSitemap(
      [
        { slug: "../admin" },
        { slug: "../../login" },
        { slug: "tracked?utm_source=referral" },
        { slug: "UPPERCASE" },
        { slug: "has spaces" },
        { slug: "valid-tour" },
      ],
      [
        { slug: "../album/private" },
        { slug: "fragmented#section" },
        { slug: "under_score" },
        { slug: "" },
        { slug: "valid-blog" },
      ],
      [
        { slug: "../booking" },
        { slug: "nested/path" },
        { slug: "kosher&family" },
        { slug: "valid-package" },
      ],
      "https://www.wiro4x4indochina.com"
    );

    for (const invalidSlug of [
      "../admin",
      "../../login",
      "tracked?utm_source=referral",
      "UPPERCASE",
      "has spaces",
      "../album/private",
      "fragmented#section",
      "under_score",
      "../booking",
      "nested/path",
      "kosher&amp;family",
    ]) {
      expect(xml, invalidSlug).not.toContain(invalidSlug);
    }

    for (const path of [
      "/tours/valid-tour",
      "/blog/valid-blog",
      "/packages/valid-package",
    ]) {
      const escapedPath = path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      expect(
        xml.match(
          new RegExp(
            `<loc>https://www\\.wiro4x4indochina\\.com${escapedPath}</loc>`,
            "g"
          )
        ),
        path
      ).toHaveLength(1);
    }
  });

  it("keeps one canonical sitemap directive and relies on the existing root allow rule", () => {
    const robots = readFileSync("client/public/robots.txt", "utf8");

    expect(robots).toContain("User-agent: *\nAllow: /");
    expect(robots.match(/^Sitemap:/gm)).toHaveLength(1);
    expect(robots).toContain(
      "Sitemap: https://www.wiro4x4indochina.com/sitemap.xml"
    );
    expect(robots).not.toContain("Allow: /he/kosher-tours-chiang-mai");
    expect(robots).not.toContain("Allow: /he/hebrew-guide-chiang-mai");
    expect(robots).not.toContain("Allow: /private-family-tours");
    expect(robots).not.toContain("Allow: /he/private-family-tours-chiang-mai");
  });

  it("rejects dynamic slugs that exceed their database field length", () => {
    const xml = generateSitemap(
      [{ slug: "a".repeat(256) }],
      [{ slug: "b".repeat(501) }],
      [{ slug: "c".repeat(256) }],
      "https://www.wiro4x4indochina.com"
    );

    expect(xml).not.toContain("a".repeat(256));
    expect(xml).not.toContain("b".repeat(501));
    expect(xml).not.toContain("c".repeat(256));
  });

  it("routes all page requests (sitemap, package details, catch-all) to the server function on Vercel", () => {
    // The catch-all rewrite must target /api (the Express app with the SEO
    // middleware), NOT /index.html — a static-shell catch-all would bypass
    // meta injection and turn every unknown URL into a soft 404. Static
    // files still win before rewrites, so this covers /sitemap.xml,
    // /packages/:slug, and every other HTML route.
    const vercelConfig = JSON.parse(readFileSync("vercel.json", "utf8")) as {
      rewrites: Array<{ source: string; destination: string }>;
    };

    const catchAll = vercelConfig.rewrites.find(r => r.source === "/(.*)");
    expect(catchAll?.destination).toBe("/api");

    // Every rewrite destination must be the server function — nothing may
    // point at a static shell.
    for (const rewrite of vercelConfig.rewrites) {
      expect(rewrite.destination).toBe("/api");
    }
  });

  it("lists the Hebrew tour pages with reciprocal hreflang", () => {
    const xml = generateSitemap([], [], [], "https://www.wiro4x4indochina.com");
    expect(xml).toContain(
      "<loc>https://www.wiro4x4indochina.com/he/tours/doi-inthanon-roof-of-thailand</loc>"
    );
    const enEntry = xml.slice(
      xml.indexOf(
        "<loc>https://www.wiro4x4indochina.com/tours/doi-inthanon-roof-of-thailand</loc>"
      )
    );
    expect(enEntry.slice(0, enEntry.indexOf("</url>"))).toContain(
      'hreflang="he" href="https://www.wiro4x4indochina.com/he/tours/doi-inthanon-roof-of-thailand"'
    );
  });
});

describe("reviewed article sitemap date", () => {
  it("uses the reviewed date even when an older CMS article is present", () => {
    const xml = generateSitemap(
      [],
      [{ slug: "kosher-dining-guide", publishedAt: "2024-12-07" }],
      [],
      "https://www.wiro4x4indochina.com"
    );
    const entry = xml.match(
      /<url>\s*<loc>https:\/\/www\.wiro4x4indochina\.com\/blog\/kosher-dining-guide<\/loc>([\s\S]*?)<\/url>/
    )?.[1];
    expect(entry).toContain("<lastmod>2026-12-06</lastmod>");
  });
});
