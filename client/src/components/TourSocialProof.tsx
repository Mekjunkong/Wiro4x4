import { useLanguage } from "@/contexts/LanguageContext";
import { trackEvent } from "@/lib/analytics";
import { COMPANY_TRIPADVISOR_URL } from "@/const";
import {
  TRIPADVISOR_REVIEWS,
  TRIPADVISOR_REVIEW_SNAPSHOT,
  formatCheckedOn,
} from "@/data/tripadvisorReviews";

/**
 * Checkable proof for the tour page: the Tripadvisor snapshot and one
 * verbatim excerpt linking to its review. Never DB stats or sample reviews
 * (PRODUCT.md claims policy).
 */
export function TourSocialProof({
  tour,
  compact = false,
}: {
  tour?: string;
  compact?: boolean;
}) {
  const { t, language } = useLanguage();
  const review = TRIPADVISOR_REVIEWS[0];
  if (!review) return null;
  const trackProof = () =>
    trackEvent("proof_open", {
      page: window.location.pathname,
      language,
      tour,
      placement: compact ? "tour-booking-proof" : "tour-review",
    });

  if (compact)
    return (
      <div className="wx-proof-compact">
        <p>
          {t(
            "Guest feedback about WIRO, August 2026",
            "משוב אורחים על WIRO, אוגוסט 2026"
          )}
        </p>
        <p dir="ltr">
          “Everything was organized perfectly from beginning to end.”
        </p>
        <a
          href={review.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackProof}
        >
          {review.author} · Tripadvisor ↗
        </a>
        <p>
          {t(
            "General WIRO feedback, not a review of this specific route.",
            "משוב כללי על WIRO, לא ביקורת על המסלול המסוים הזה."
          )}
        </p>
        <p>
          {t(
            `Listing checked ${formatCheckedOn("en", true)}`,
            `העמוד נבדק ב-${formatCheckedOn("he", true)}`
          )}
        </p>
      </div>
    );

  return (
    <figure className="wx-quote">
      <a
        href={COMPANY_TRIPADVISOR_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="wx-rating"
        onClick={trackProof}
      >
        <strong>{TRIPADVISOR_REVIEW_SNAPSHOT.rating}</strong>{" "}
        {t(
          `on Tripadvisor · ${TRIPADVISOR_REVIEW_SNAPSHOT.reviewCount} public reviews ↗`,
          `ב-Tripadvisor · ${TRIPADVISOR_REVIEW_SNAPSHOT.reviewCount} ביקורות ציבוריות ↗`
        )}
      </a>
      <blockquote dir="ltr" cite={review.url}>
        “{review.excerpt}”
      </blockquote>
      <figcaption>
        <a
          href={review.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackProof}
        >
          {review.author}, {review.visited} ↗
        </a>
        <p>
          {t(
            "General feedback about WIRO; meal arrangements must be confirmed separately.",
            "משוב כללי על WIRO; יש לאשר סידורי אוכל בנפרד."
          )}
        </p>
        <p>
          {t(
            `Listing checked ${formatCheckedOn("en", true)}`,
            `העמוד נבדק ב-${formatCheckedOn("he", true)}`
          )}
        </p>
      </figcaption>
    </figure>
  );
}
