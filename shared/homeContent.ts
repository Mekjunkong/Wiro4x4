/** Homepage search and hero copy, shared by React and initial server HTML.
 * Facts are limited to the existing private-tour and inquiry offer in PRODUCT.md.
 */
export const HOME_META = {
  title: "Private Chiang Mai 4x4 Tours | WIRO 4x4",
  description:
    "Plan a private 4x4 tour from Chiang Mai with WIRO. Explore Northern Thailand with Hebrew or English planning and kosher-friendly meal options to confirm.",
} as const;

export const HOME_HERO = {
  en: {
    title: "Private 4x4 tours",
    emphasis: "from Chiang Mai.",
    intro:
      "Explore Northern Thailand by Jeep with a route, pickup and pace planned around your group.",
    planning:
      "Send your dates, group size and pickup area, plus any kosher, Shabbat or Hebrew-guide needs. Confirm availability and arrangements before booking.",
  },
  he: {
    title: "טיולי ג׳יפים פרטיים",
    emphasis: "מצ׳יאנג מאי.",
    intro:
      "גלו את צפון תאילנד בג׳יפ, עם מסלול, איסוף וקצב שמתוכננים סביב הקבוצה שלכם.",
    planning:
      "שלחו תאריכים, מספר מטיילים ואזור איסוף, וציינו צרכי כשרות, שבת או מדריך דובר עברית. אשרו זמינות וסידורים לפני ההזמנה.",
  },
} as const;
