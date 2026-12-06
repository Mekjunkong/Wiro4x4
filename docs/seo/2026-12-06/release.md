# WIRO SEO release — 6 December 2026

Owner authorization relayed by Yan: “ok execute to improve”, including deployment of verified SEO changes. Release is sequential with Website Engineer’s messaging work and starts from their final remote main, not the older dirty local main.

## Implemented scope

- Homepage English/Hebrew heading directly names private 4x4 tours from Chiang Mai. Title, snippet, social text, introduction and inquiry requirements share code between initial HTML and React.
- About initial HTML now includes the same biography and practical planning paragraphs as the visible page. Existing business biography is reused; no invented experience number or certification.
- Rental initial HTML now includes practical inquiry details and six rental decision questions. Visible text, metadata and schema no longer promise an unverified rating, unlimited mileage, free delivery, no credit-card/deposit conditions or particular insurance coverage. Vehicle preferences are explicitly not confirmed stock; customers request provider identity and written terms. Existing form fields and destinations are preserved.
- Kosher dining guide rewritten in English and Hebrew around verifiable supervision and preparation questions, with source links, a review date and related planning links. No restaurant list is represented as certified, no fresh-produce blanket assurance, no guarantee of meal availability or allergy handling. Sources: [Chabad restaurants](https://www.chabad.org/library/article_cdo/aid/82691/jewish/Restaurants-Caterers-etc.htm), [Chabad vegan restaurants](https://www.chabad.org/library/article_cdo/aid/547235/jewish/Are-All-Vegan-Restaurants-Kosher.htm), [official center directory](https://www.chabad.org/jewish-centers/).
- Reviewed article takes precedence over older CMS copies in initial HTML and React. Production database rows are not rewritten. Future updates for this one slug must update `shared/blog/kosherDiningGuide.ts`; a CMS edit alone will not replace this reviewed content. Retire that precedence only after the replacement CMS article has been fact-checked in both languages.
- Article structured data and sitemap use the genuine review/modification date while preserving its original publication date.
- Fixed a discovered server markdown bug that stripped `_`, `*` and backticks from link destinations; citations now retain their real URLs. Formatting is applied only to link labels and surrounding text, with escaping and URL scheme restrictions retained.
- Existing privacy-bounded page-view tracking now includes Hebrew tour-detail URLs, About and the corrected dining guide. WhatsApp clicks remain separate from actual conversations or bookings. No new analytics vendor or personal-data collection.
- Added `scripts/verify-public-seo.mjs`: repeatable GET-only release checks over all sitemap URLs, canonicals, indexing directives, one H1, JSON-LD syntax, reciprocal language links, corrected content and a real 404. It does not submit forms or create leads. Run after approved deployments: `node scripts/verify-public-seo.mjs > seo-check.json`.

## Ownership, checkpoints and failure path

Trigger → owner approves SEO release → SEO verifies isolated source/test results → confirm messaging deployment lock is released → publish exact reviewed files on latest remote main → observe Vercel production build → run GET-only live verification and browser checks. A failed build, missing content, wrong canonical/language, stale food assurance or broken inquiry path stops completion; inspect logs, correct the release and retest. Do not replace the messaging release or include unrelated dirty work.

SEO owns content, source checks and measurement definitions. Website Engineer owns messaging destinations and lead delivery. Business owner confirms operational arrangements with guests and supplies verified new business facts. No customer messages or live inquiry submissions are needed for these checks.

## Measurement without invented baselines

The existing Plausible event contract (`commercial_page_view`, `whatsapp_click`, inquiry/booking events) and property allowlist remain in use. Regression tests check classification and exclusion of private routes. Local browser checks do not establish dashboard ingestion. Vercel’s connected observability schema lists Web Analytics, but aggregate queries returned HTTP 400 and the installed shell has no Vercel CLI; no numeric baseline was obtained. This is a failed query, not evidence of zero traffic or an account-permission diagnosis.

To measure search discovery, the specific remaining owner action is to provide a Search Console Performance export for the previous 28 days (queries/pages/countries/devices, clicks, impressions, CTR and position), plus matching organic landing/conversion reports from the analytics dashboard. Do not share passwords or tokens. Existing Search Console verification markup is present; property ownership and reporting data were not checked.

For a 28-day observation window after launch, compare with the preceding comparable window and annotate seasonality and other releases. Report non-brand impressions/clicks and CTR by page/language; organic landing sessions; WhatsApp clicks; actual qualified inquiries; confirmed bookings. Qualified means an actual relevant request with dates, group size and pickup needs. A click does not prove a sent WhatsApp conversation. SEO owns the weekly comparison; the business owner owns qualification and booking status. No traffic or ranking increase is promised, and no automatic schedule was created.

## Verification and release evidence

Preflight: 131 targeted checks passed across ten files, including the messaging lead tests after fast-forwarding the isolated checkout to `a433692`. TypeScript, changed-file lint and full `pnpm run build:frontend` production/serverless build passed; frontend and server bundle were rebuilt again after including the final messaging source. The GET-only verifier passed 182 checks over all 48 built-in fallback sitemap URLs with the database absent (`SEO_MIN_URLS=48`). The production site has 55 URLs because its database contributes additional published articles; the live gate requires at least 55. Local browser checks passed the revised English/Hebrew article, citations, rental questions and About biography. Live deployment verification is performed after publication and captured in the delivery report; a successful compile alone does not mark the release complete.

Limits: this is a targeted public SEO release, not a complete fact-check of every blog article or independent verification of business address, opening hours, rental providers, guide availability or review ratings. Existing Hebrew tour/commercial URLs are retained; no speculative Hebrew homepage, extra language routes, prices or certifications were added. Crawlable HTML is not proof Google has indexed or ranked a page.
