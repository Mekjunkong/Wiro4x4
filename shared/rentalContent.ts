/** Inquiry information, not a promise of inventory, prices or partner terms. */
export const RENTAL_META = {
  title: "Car Rental Chiang Mai — Self-Drive Cars & 4x4",
  description:
    "Ask WIRO about car rental in Chiang Mai with Hebrew or English planning. Confirm vehicle availability, insurance, deposit, mileage and pickup terms before booking.",
} as const;
export const RENTAL_CONTENT = {
  intro: {
    en: "Planning to drive around Northern Thailand? Ask WIRO about a car or 4x4 rental for your dates, with Hebrew or English help planning your inquiry.",
    he: "מתכננים לנהוג בצפון תאילנד? שאלו את WIRO על השכרת רכב או 4x4 לתאריכים שלכם, עם עזרה בעברית או באנגלית בתכנון הפנייה.",
  },
  confirmation: {
    en: "Vehicle preferences are a starting point for your inquiry, not confirmed stock. Request a written quote identifying the rental provider, vehicle, total price and terms before booking.",
    he: "העדפות הרכב הן נקודת פתיחה לפנייה ואינן אישור מלאי. בקשו הצעה כתובה עם שם חברת ההשכרה, הרכב, המחיר הכולל והתנאים לפני ההזמנה.",
  },
  questions: [
    {
      title: ["Insurance and excess", "ביטוח והשתתפות עצמית"],
      desc: [
        "Ask which insurance is included, what is excluded and the excess payable after damage or theft.",
        "שאלו איזה ביטוח כלול, מה מוחרג ומה ההשתתפות העצמית במקרה נזק או גניבה.",
      ],
    },
    {
      title: ["Deposit and payment", "פיקדון ותשלום"],
      desc: [
        "Confirm the deposit, accepted payment methods, refund conditions and any prepayment before agreeing.",
        "אשרו את הפיקדון, אמצעי התשלום, תנאי ההחזר וכל תשלום מראש לפני ההסכמה.",
      ],
    },
    {
      title: ["Mileage and permitted routes", "קילומטרים ומסלולים מותרים"],
      desc: [
        "Confirm mileage limits and where the vehicle may be driven. A 4x4 label does not confirm permission for off-road use.",
        "אשרו מגבלת קילומטרים והיכן מותר לנסוע. הכיתוב 4x4 אינו אישור לנהיגת שטח.",
      ],
    },
    {
      title: ["Pickup and return", "איסוף והחזרה"],
      desc: [
        "Share your hotel or airport plans and confirm pickup, return times and any delivery charges.",
        "שתפו פרטי מלון או שדה תעופה ואשרו נקודות ושעות איסוף והחזרה וכל עלות מסירה.",
      ],
    },
    {
      title: ["Driver and vehicle requirements", "דרישות נהג ורכב"],
      desc: [
        "Ask the provider which driving documents, age conditions, transmission and seating options apply to your dates.",
        "שאלו את חברת ההשכרה אילו מסמכי נהיגה, תנאי גיל, תיבת הילוכים ואפשרויות ישיבה חלים בתאריכים שלכם.",
      ],
    },
    {
      title: ["Condition and equipment", "מצב הרכב וציוד"],
      desc: [
        "Confirm the specific vehicle and equipment, inspect its condition at pickup and record any existing damage with the provider.",
        "אשרו את הרכב והציוד הספציפיים, בדקו את מצבו באיסוף ותעדו עם חברת ההשכרה נזק קיים.",
      ],
    },
  ],
} as const;
