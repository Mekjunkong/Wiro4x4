import type { Bi } from "./wiroTourStories";

/** Reviewed decision guidance, not a promise of access, inclusions or fitness. */
export const TOUR_PLANNING: Readonly<
  Record<string, { suitability: Bi; walking: Bi; description: Bi }>
> = {
  "doi-inthanon-roof-of-thailand": {
    suitability: [
      "Mountain scenery, waterfalls and forest walks",
      "נופי הרים, מפלים והליכות ביער",
    ],
    walking: [
      "Confirm trail choice, distance and steps",
      "אשרו את השביל, מרחק ההליכה והמדרגות",
    ],
    description: [
      "Explore Doi Inthanon from Chiang Mai with mountain scenery, forest walks, waterfalls and a village coffee stop. Discuss the Pha Dok Siew trail, summit area and royal pagodas when planning your route. Stops and walking depend on the agreed itinerary and current access.",
      "גלו את דוי אינתנון מצ׳יאנג מאי עם נופי הרים, הליכות ביער, מפלים ועצירת קפה בכפר. בתכנון המסלול אפשר לדון בשביל פה דוק סיו, באזור הפסגה ובפגודות המלכותיות. העצירות וההליכה תלויות במסלול שיסוכם ובתנאי הגישה במועד הטיול.",
    ],
  },
  "mae-kampong-hidden-village": {
    suitability: [
      "Village life, coffee and a gentler pace",
      "חיי כפר, קפה וקצב רגוע יותר",
    ],
    walking: [
      "Village and viewpoint walks; confirm slopes and distance",
      "הליכות בכפר ולתצפית; אשרו שיפועים ומרחק",
    ],
    description: [
      "Explore Mae Kampong village, local tea and coffee, forest scenery and viewpoint walks. Agree the stops, walking distance and pace with WIRO before booking.",
      "גלו את כפר מאה קמפונג, תה וקפה מקומיים, נופי יער והליכות לתצפיות. תאמו עם WIRO את העצירות, מרחק ההליכה והקצב לפני ההזמנה.",
    ],
  },
  "maerim-sticky-waterfalls": {
    suitability: ["An active waterfall day", "יום פעיל במפלים"],
    walking: [
      "Wet surfaces and climbing; discuss your group’s needs",
      "משטחים רטובים וטיפוס; תארו את צורכי הקבוצה",
    ],
    description: [
      "Plan a day around Bua Tong waterfalls and selected Mae Rim stops. Discuss climbing, walking and the canopy walkway when agreeing your route; activities depend on your group and current access.",
      "תכננו יום סביב מפלי בואה טונג ועצירות נבחרות במאה רים. דונו בטיפוס, בהליכה ובגשר הצמרות בעת תיאום המסלול; הפעילויות תלויות בקבוצה ובתנאי הגישה במועד הטיול.",
    ],
  },
  "doi-suthep-pui-beyond-temple": {
    suitability: [
      "Temple, viewpoints and forest trails",
      "מקדש, תצפיות ושבילי יער",
    ],
    walking: [
      "Confirm stairs and whether to include the Monk’s Trail",
      "אשרו מדרגות והאם לכלול את שביל הנזירים",
    ],
    description: [
      "Combine the Doi Suthep temple area with mountain viewpoints, village stops and forest scenery. Discuss the Monk’s Trail, stairs and the amount of walking before confirming your day.",
      "שלבו את אזור מקדש דוי סוטפ עם תצפיות הרים, עצירות בכפרים ונופי יער. דונו בשביל הנזירים, במדרגות ובהיקף ההליכה לפני אישור היום.",
    ],
  },
  "mae-wang-jungle-wilderness": {
    suitability: [
      "A longer day with jungle tracks and river scenery",
      "יום ארוך יותר עם דרכי ג׳ונגל ונופי נהר",
    ],
    walking: [
      "Confirm walking and optional activities for the agreed route",
      "אשרו את ההליכה והפעילויות הנוספות למסלול שיסוכם",
    ],
    description: [
      "Discuss a Mae Wang day with jungle tracks, river scenery and Pha Chor. Confirm current access and any optional activities, operators and extra costs before booking; river crossings and animal encounters are not guaranteed.",
      "תכננו יום במאה וואנג עם דרכי ג׳ונגל, נופי נהר ופה צ׳ור. אשרו גישה עדכנית וכל פעילות נוספת, מפעיל ועלות נוספת לפני ההזמנה; חציית נהרות ומפגשים עם בעלי חיים אינם מובטחים.",
    ],
  },
  "samoeng-loop-mountain-circuit": {
    suitability: [
      "Scenic mountain driving and selected stops",
      "נסיעה נופית בהרים ועצירות נבחרות",
    ],
    walking: [
      "Depends on your selected stops; confirm before booking",
      "תלויה בעצירות שתבחרו; אשרו לפני ההזמנה",
    ],
    description: [
      "Explore a mountain circuit with viewpoints, rural villages and selected farm or market stops. Agree the stops, walking and pickup arrangements with WIRO before booking.",
      "גלו מסלול הרים עם תצפיות, כפרים ועצירות נבחרות בחוות או בשווקים. תאמו עם WIRO את העצירות, ההליכה וסידורי האיסוף לפני ההזמנה.",
    ],
  },
};

export const TOUR_PICKUP: Bi = [
  "Send your hotel or pickup area; confirm collection point and time",
  "שלחו את שם המלון או אזור האיסוף; אשרו את נקודת האיסוף והשעה",
];
export const TOUR_QUOTE_INPUTS: Bi = [
  "Share dates, group size, route, pickup area and guide or meal requirements for a tailored quote",
  "שלחו תאריכים, גודל קבוצה, מסלול, אזור איסוף ודרישות הדרכה או אוכל לקבלת הצעה מותאמת",
];
export const TOUR_ACCESS_NOTE: Bi = [
  "Confirm current access, weather, walking and timing with WIRO before departure. Stops may change with conditions.",
  "אשרו עם WIRO לפני היציאה את תנאי הגישה, מזג האוויר, ההליכה ולוח הזמנים. העצירות עשויות להשתנות בהתאם לתנאים.",
];
export const TOUR_MEAL_NOTE: Bi = [
  "Tell us your dietary and kashrut requirements before booking. Confirm the meal source, arrangements and location with WIRO; a village or cafe stop does not establish kosher certification.",
  "ספרו לנו על דרישות התזונה והכשרות לפני ההזמנה. אשרו עם WIRO את מקור הארוחה, סידורי האוכל והמיקום; עצירה בכפר או בבית קפה אינה מעידה על תעודת כשרות.",
];
export const TOUR_QUOTE_CHECKLIST: readonly Bi[] = [
  ["Vehicle, driver and pickup arrangements", "הרכב, הנהג וסידורי האיסוף"],
  ["Guide language and availability", "שפת ההדרכה וזמינות המדריך"],
  [
    "Entrance fees and any local trail-guide charges",
    "דמי כניסה ועלויות מדריך מקומי בשביל, אם נדרש",
  ],
  [
    "Lunch plan, location and dietary requirements",
    "תכנון ארוחת הצהריים, מיקומה ודרישות תזונתיות",
  ],
  ["Coffee stops, water and snacks", "עצירות קפה, מים וחטיפים"],
];
