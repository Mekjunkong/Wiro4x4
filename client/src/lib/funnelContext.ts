import { captureFirstTouch, type FirstTouchAttribution } from "./attribution";

/** Source evidence, never an inference from the button's placement. */
export function sourceChannel(attribution: FirstTouchAttribution): string {
  if (attribution.hasGoogleClickId) return "paid";
  if (attribution.utmMedium) return attribution.utmMedium.slice(0, 24);
  if (attribution.referrerHost) {
    return /(^|\.)(google\.[a-z.]+|bing.com|duckduckgo.com|search.yahoo.com)$/.test(
      attribution.referrerHost
    )
      ? "organic"
      : "referral";
  }
  return "direct";
}

/** Reuses the site's existing first-touch record; no form values or raw URLs. */
export function funnelContext() {
  if (typeof window === "undefined" || !window.location) return {};
  let storage;
  try {
    storage = window.localStorage;
  } catch {
    /* best effort */
  }
  const attribution = captureFirstTouch(
    {
      location: {
        pathname: window.location.pathname,
        search: window.location.search,
      },
      referrer: typeof document === "undefined" ? "" : document.referrer,
      language:
        typeof document === "undefined" ? "en" : document.documentElement.lang,
    },
    storage
  );
  return {
    sourceChannel: sourceChannel(attribution),
    ...(attribution.utmSource ? { utmSource: attribution.utmSource } : {}),
    ...(attribution.utmMedium ? { utmMedium: attribution.utmMedium } : {}),
    ...(attribution.utmCampaign
      ? { utmCampaign: attribution.utmCampaign }
      : {}),
  };
}
