import { describe, it, expect } from "vitest";
import { WIRO_TOUR_CATALOG } from "./wiroTourCatalog";
import { TOUR_PLANNING, TOUR_MEAL_NOTE } from "./tourPlanning";
import { WIRO_TOUR_STORIES } from "./wiroTourStories";
import { tourBody } from "../server/seoPageBody";
import { resolveDynamicMeta } from "../server/seoMiddleware";

describe("reviewed tour decision information", () => {
  it.each(WIRO_TOUR_CATALOG)(
    "covers $slug in both languages and ignores unsafe legacy body",
    tour => {
      const content = TOUR_PLANNING[tour.slug];
      expect(content).toBeDefined();
      for (const [i, lang] of ["en", "he"].entries()) {
        const html = tourBody(
          tour.slug,
          {
            description: "Waterfalls entirely to yourself",
            duration: tour.duration,
          },
          lang as "en" | "he"
        );
        expect(html).toContain(content.walking[i]);
        expect(html).toContain(content.suitability[i]);
        expect(html).toContain(TOUR_MEAL_NOTE[i]);
        expect(html).not.toContain("entirely to yourself");
      }
      expect(WIRO_TOUR_STORIES.find(s => s.slug === tour.slug)?.meal).toEqual(
        TOUR_MEAL_NOTE
      );
    }
  );
  it("overrides old DB guarantees in metadata and crawler body without altering prices", async () => {
    const meta = await resolveDynamicMeta(
      "/tours/doi-inthanon-roof-of-thailand",
      {
        loadTourBySlug: async () =>
          ({
            name: "Doi Inthanon",
            description: "Waterfalls entirely to yourself",
            price: 9999,
            duration: "7-8 hours",
            difficulty: "moderate",
          }) as never,
      }
    );
    expect(JSON.stringify(meta)).not.toContain("entirely to yourself");
    expect(meta?.bodyHtml).toContain("Confirm in your quote");
    expect(meta?.bodyHtml).not.toContain("9999");
  });
});
