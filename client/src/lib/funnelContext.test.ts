import { describe, it, expect } from "vitest";
import { captureFirstTouch } from "./attribution";
import { sourceChannel } from "./funnelContext";
import { buildTrackedWhatsAppLink } from "./whatsappAttribution";

const environment = {
  location: { pathname: "/tours/doi-inthanon-roof-of-thailand", search: "" },
  now: () => 1,
};
describe("evidence-based funnel source", () => {
  it("never infers organic traffic from a tour button", () => {
    const attribution = captureFirstTouch(environment);
    expect(sourceChannel(attribution)).toBe("direct");
    expect(
      buildTrackedWhatsAppLink({
        sourceCode: "TOUR-DETAIL-EN",
        humanMessage: "Hi",
        attribution,
      }).eventProperties.sourceChannel
    ).toBe("direct");
  });
  it.each([
    "https://www.google.com/search?q=private",
    "https://www.bing.com/search?q=private",
    "https://duckduckgo.com/?q=private",
  ])("recognizes search referrer %s without retaining its query", referrer => {
    const attribution = captureFirstTouch({ ...environment, referrer });
    expect(sourceChannel(attribution)).toBe("organic");
    expect(JSON.stringify(attribution)).not.toContain("q=private");
  });
  it("keeps source evidence across SPA routes using existing storage", () => {
    const record = new Map<string, string>();
    const storage = {
      getItem: (k: string) => record.get(k) ?? null,
      setItem: (k: string, v: string) => {
        record.set(k, v);
      },
    };
    captureFirstTouch(
      { ...environment, referrer: "https://www.google.com/search?q=private" },
      storage
    );
    const next = captureFirstTouch(
      { ...environment, location: { pathname: "/book", search: "" } },
      storage
    );
    expect(sourceChannel(next)).toBe("organic");
    expect(record.size).toBe(1);
  });
});
