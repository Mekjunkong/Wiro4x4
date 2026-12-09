var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// shared/const.ts
var COOKIE_NAME, ONE_YEAR_MS, UNAUTHED_ERR_MSG, NOT_ADMIN_ERR_MSG, COMPANY_WHATSAPP, COMPANY_WHATSAPP_URL, COMPANY_WHATSAPP_DISPLAY, COMPANY_PHONE, COMPANY_TRIPADVISOR_URL, COMPANY_EMAIL, COMPANY_SENDER_EMAIL, COMPANY_NAME, COMPANY_WEBSITE, EMAIL_SENDERS;
var init_const = __esm({
  "shared/const.ts"() {
    "use strict";
    COOKIE_NAME = "app_session_id";
    ONE_YEAR_MS = 1e3 * 60 * 60 * 24 * 365;
    UNAUTHED_ERR_MSG = "Please login (10001)";
    NOT_ADMIN_ERR_MSG = "You do not have required permission (10002)";
    COMPANY_WHATSAPP = "66816401397";
    COMPANY_WHATSAPP_URL = `https://wa.me/${COMPANY_WHATSAPP}`;
    COMPANY_WHATSAPP_DISPLAY = "+66 81 640 1397";
    COMPANY_PHONE = "+66 81 640 1397";
    COMPANY_TRIPADVISOR_URL = "https://www.tripadvisor.com/Attraction_Review-g293917-d8610288-Reviews-Wiro_4x4_Indochina_Adventure_Day_Tours-Chiang_Mai.html";
    COMPANY_EMAIL = "wiro.adventures@gmail.com";
    COMPANY_SENDER_EMAIL = "bookings@wiro4x4indochina.com";
    COMPANY_NAME = "WIRO 4x4 - Kosher Off-Road Adventures";
    COMPANY_WEBSITE = "https://www.wiro4x4indochina.com";
    EMAIL_SENDERS = {
      bookings: "bookings@wiro4x4indochina.com",
      updates: "updates@wiro4x4indochina.com",
      support: "support@wiro4x4indochina.com"
    };
  }
});

// server/db/connection.ts
import { drizzle } from "drizzle-orm/mysql2";
async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}
var _db;
var init_connection = __esm({
  "server/db/connection.ts"() {
    "use strict";
    _db = null;
  }
});

// drizzle/schema.ts
import {
  date,
  index,
  int,
  json,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar
} from "drizzle-orm/mysql-core";
var users, passwordResetTokens, bookings, bookingDrafts, agents, leads, financialRecords, galleryPhotos, reviews, payments, tours, tourPackages, blogPosts, auditLogs, subscribers, scheduledEmails, postTourReviewRequests, customers, customerActivities, chatSessions, chatMessages, settings, invoices, accountingEntries, taxFilings, inventory, tourAvailability, tripPhotoAlbums, tripPhotos, whatsappMessages, postTourReviewEvents;
var init_schema = __esm({
  "drizzle/schema.ts"() {
    "use strict";
    users = mysqlTable("users", {
      id: int("id").autoincrement().primaryKey(),
      email: varchar("email", { length: 320 }).notNull().unique(),
      passwordHash: varchar("passwordHash", { length: 60 }).notNull(),
      name: text("name"),
      role: mysqlEnum("role", ["user", "admin", "owner", "manager", "agent"]).default("user").notNull(),
      createdAt: timestamp("createdAt").defaultNow().notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
      lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull()
    });
    passwordResetTokens = mysqlTable("passwordResetTokens", {
      id: int("id").autoincrement().primaryKey(),
      userId: int("userId").notNull(),
      token: varchar("token", { length: 64 }).notNull().unique(),
      expiresAt: timestamp("expiresAt").notNull(),
      createdAt: timestamp("createdAt").defaultNow().notNull()
    });
    bookings = mysqlTable(
      "bookings",
      {
        id: int("id").autoincrement().primaryKey(),
        // Customer Information
        contactName: varchar("contactName", { length: 255 }).notNull(),
        contactEmail: varchar("contactEmail", { length: 320 }),
        contactPhone: varchar("contactPhone", { length: 50 }).notNull(),
        contactWhatsApp: varchar("contactWhatsApp", { length: 50 }),
        agentName: varchar("agentName", { length: 200 }),
        // Trip Details
        arrivalDate: timestamp("arrivalDate").notNull(),
        departureDate: timestamp("departureDate").notNull(),
        numberOfAdults: int("numberOfAdults").notNull().default(1),
        hasChildren: int("hasChildren").notNull().default(0),
        // boolean as int
        numberOfChildren: int("numberOfChildren"),
        childrenAges: text("childrenAges"),
        // JSON string
        // Services
        includesHotels: int("includesHotels").notNull().default(0),
        hotelPreferences: text("hotelPreferences"),
        includesGuide: int("includesGuide").notNull().default(0),
        includesTrip: int("includesTrip").notNull().default(0),
        includesAttractions: int("includesAttractions").notNull().default(0),
        selectedAttractions: text("selectedAttractions"),
        // JSON array
        includesFood: int("includesFood").notNull().default(0),
        foodPreferences: text("foodPreferences"),
        needsShabbatHotel: int("needsShabbatHotel").notNull().default(0),
        shabbatHotel: varchar("shabbatHotel", { length: 255 }),
        selfDriving4x4: int("selfDriving4x4").notNull().default(0),
        // Logistics
        pickupPoint: varchar("pickupPoint", { length: 255 }).notNull(),
        customPickupLocation: text("customPickupLocation"),
        dropoffPoint: varchar("dropoffPoint", { length: 255 }).notNull(),
        customDropoffLocation: text("customDropoffLocation"),
        suggestedDestinations: text("suggestedDestinations"),
        // JSON array
        // Additional Info
        specialRequests: text("specialRequests"),
        dietaryRestrictions: text("dietaryRestrictions"),
        budget: varchar("budget", { length: 100 }),
        // Booking Status
        status: mysqlEnum("status", [
          "pending",
          "confirmed",
          "in_progress",
          "completed",
          "cancelled"
        ]).default("pending").notNull(),
        totalPrice: int("totalPrice"),
        // in THB
        depositPaid: int("depositPaid").default(0),
        balancePaid: int("balancePaid").default(0),
        // Assignment
        assignedAgentId: int("assignedAgentId"),
        // Automated email tracking
        reminderSentAt: timestamp("reminderSentAt"),
        feedbackSentAt: timestamp("feedbackSentAt"),
        postTourEmailSentAt: timestamp("postTourEmailSentAt"),
        // UTM Tracking
        utmSource: varchar("utmSource", { length: 255 }),
        utmMedium: varchar("utmMedium", { length: 255 }),
        utmCampaign: varchar("utmCampaign", { length: 255 }),
        // Metadata
        source: varchar("source", { length: 100 }).default("website"),
        notes: text("notes"),
        createdAt: timestamp("createdAt").defaultNow().notNull(),
        updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
      },
      (table) => [
        index("idx_bookings_assignedAgentId").on(table.assignedAgentId),
        index("idx_bookings_status_createdAt").on(table.status, table.createdAt)
      ]
    );
    bookingDrafts = mysqlTable("bookingDrafts", {
      id: int("id").autoincrement().primaryKey(),
      contactName: varchar("contactName", { length: 255 }),
      contactEmail: varchar("contactEmail", { length: 320 }),
      contactPhone: varchar("contactPhone", { length: 50 }),
      formData: text("formData"),
      // Full JSON of form state
      tourSlug: varchar("tourSlug", { length: 255 }),
      resumeToken: varchar("resumeToken", { length: 64 }).notNull().unique(),
      status: mysqlEnum("status", ["active", "converted", "expired"]).default("active").notNull(),
      convertedToBookingId: int("convertedToBookingId"),
      createdAt: timestamp("createdAt").defaultNow().notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
    });
    agents = mysqlTable("agents", {
      id: int("id").autoincrement().primaryKey(),
      name: varchar("name", { length: 255 }).notNull(),
      email: varchar("email", { length: 320 }).notNull().unique(),
      phone: varchar("phone", { length: 50 }).notNull(),
      whatsapp: varchar("whatsapp", { length: 50 }),
      specialties: text("specialties"),
      // JSON array: ["kosher tours", "adventure", "cultural"]
      languages: text("languages"),
      // JSON array: ["Hebrew", "English", "Thai"]
      status: mysqlEnum("status", ["active", "inactive", "on_leave"]).default("active").notNull(),
      rating: int("rating").default(5),
      // 1-5 stars
      totalBookings: int("totalBookings").default(0),
      notes: text("notes"),
      createdAt: timestamp("createdAt").defaultNow().notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
    });
    leads = mysqlTable(
      "leads",
      {
        id: int("id").autoincrement().primaryKey(),
        name: varchar("name", { length: 255 }).notNull(),
        email: varchar("email", { length: 320 }),
        phone: varchar("phone", { length: 50 }),
        source: varchar("source", { length: 100 }).default("website"),
        // website, whatsapp, referral, etc.
        sourceCode: varchar("sourceCode", { length: 120 }),
        sourceChannel: varchar("sourceChannel", { length: 24 }),
        landingPage: varchar("landingPage", { length: 240 }),
        language: varchar("language", { length: 2 }),
        utmSource: varchar("utmSource", { length: 64 }),
        utmMedium: varchar("utmMedium", { length: 64 }),
        utmCampaign: varchar("utmCampaign", { length: 64 }),
        interestedTours: text("interestedTours"),
        // JSON array
        message: text("message"),
        travelDate: date("travelDate"),
        groupSize: int("groupSize"),
        estimatedValueThb: int("estimatedValueThb"),
        status: mysqlEnum("status", [
          "new",
          "contacted",
          "quoted",
          "converted",
          "lost"
        ]).default("new").notNull(),
        convertedToBookingId: int("convertedToBookingId"),
        lostReason: text("lostReason"),
        completedAt: timestamp("completedAt"),
        notes: text("notes"),
        score: int("score").default(0),
        // Lead score 0-100
        scoreDetails: text("score_details"),
        // JSON string with scoring breakdown
        lastScoredAt: timestamp("last_scored_at"),
        // when score was last computed
        recoveryEmailSentAt: timestamp("recovery_email_sent_at"),
        createdAt: timestamp("createdAt").defaultNow().notNull(),
        updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
      },
      (table) => [
        index("idx_leads_convertedToBookingId").on(table.convertedToBookingId),
        index("idx_leads_status_createdAt").on(table.status, table.createdAt),
        index("idx_leads_sourceCode").on(table.sourceCode),
        index("idx_leads_completedAt").on(table.completedAt)
      ]
    );
    financialRecords = mysqlTable(
      "financialRecords",
      {
        id: int("id").autoincrement().primaryKey(),
        bookingId: int("bookingId").notNull(),
        type: mysqlEnum("type", ["revenue", "cost", "refund"]).notNull(),
        category: varchar("category", { length: 100 }).notNull(),
        // hotel, guide, vehicle, food, attraction, etc.
        amount: int("amount").notNull(),
        // in THB
        currency: varchar("currency", { length: 10 }).default("THB").notNull(),
        description: text("description"),
        paymentMethod: varchar("paymentMethod", { length: 50 }),
        // cash, bank_transfer, card
        paymentDate: timestamp("paymentDate"),
        notes: text("notes"),
        createdAt: timestamp("createdAt").defaultNow().notNull(),
        updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
      },
      (table) => [index("idx_financialRecords_bookingId").on(table.bookingId)]
    );
    galleryPhotos = mysqlTable("galleryPhotos", {
      id: int("id").autoincrement().primaryKey(),
      title: varchar("title", { length: 255 }).notNull(),
      description: text("description"),
      s3Key: varchar("s3Key", { length: 512 }).notNull(),
      s3Url: varchar("s3Url", { length: 1024 }).notNull(),
      category: mysqlEnum("category", [
        "tours",
        "vehicles",
        "destinations",
        "activities",
        "food",
        "accommodation",
        "other"
      ]).default("other").notNull(),
      sortOrder: int("sortOrder").default(0),
      isPublished: int("isPublished").default(1).notNull(),
      // boolean as int
      isFeatured: int("isFeatured").default(0).notNull(),
      // boolean as int
      // User-submitted photo fields
      uploadedBy: varchar("uploaded_by", { length: 255 }),
      uploadedByEmail: varchar("uploaded_by_email", { length: 255 }),
      isUserSubmitted: int("is_user_submitted").default(0),
      tourDate: varchar("tour_date", { length: 50 }),
      createdAt: timestamp("createdAt").defaultNow().notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
    });
    reviews = mysqlTable("reviews", {
      id: int("id").autoincrement().primaryKey(),
      bookingId: int("bookingId"),
      reviewRequestId: int("reviewRequestId"),
      name: varchar("name", { length: 255 }).notNull(),
      email: varchar("email", { length: 320 }),
      rating: int("rating").notNull(),
      // 1-5
      title: varchar("title", { length: 255 }),
      text: text("text").notNull(),
      source: varchar("source", { length: 50 }).default("website"),
      tourType: varchar("tourType", { length: 100 }),
      travelDate: timestamp("travelDate"),
      isApproved: int("isApproved").default(0).notNull(),
      // boolean as int
      isPublished: int("isPublished").default(0).notNull(),
      // boolean as int
      adminResponse: text("adminResponse"),
      createdAt: timestamp("createdAt").defaultNow().notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
    });
    payments = mysqlTable(
      "payments",
      {
        id: int("id").autoincrement().primaryKey(),
        bookingId: int("bookingId").notNull(),
        type: mysqlEnum("type", ["deposit", "balance", "full", "refund"]).notNull(),
        amount: int("amount").notNull(),
        // in THB
        currency: varchar("currency", { length: 10 }).default("THB").notNull(),
        status: mysqlEnum("status", ["pending", "completed", "failed", "refunded"]).default("pending").notNull(),
        stripeSessionId: varchar("stripeSessionId", { length: 255 }),
        stripePaymentIntentId: varchar("stripePaymentIntentId", { length: 255 }),
        paymentMethod: varchar("paymentMethod", { length: 50 }),
        notes: text("notes"),
        paidAt: timestamp("paidAt"),
        createdAt: timestamp("createdAt").defaultNow().notNull(),
        updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
      },
      (table) => [index("idx_payments_bookingId").on(table.bookingId)]
    );
    tours = mysqlTable("tours", {
      id: int("id").autoincrement().primaryKey(),
      name: varchar("name", { length: 255 }).notNull(),
      nameHe: varchar("nameHe", { length: 255 }).notNull(),
      slug: varchar("slug", { length: 255 }).notNull().unique(),
      description: text("description").notNull(),
      descriptionHe: text("descriptionHe").notNull(),
      duration: varchar("duration", { length: 100 }).notNull(),
      // e.g., "6-8 hours"
      difficulty: mysqlEnum("difficulty", ["easy", "moderate", "challenging"]).default("moderate").notNull(),
      price: int("price").notNull(),
      // THB
      groupMinSize: int("groupMinSize").default(1),
      groupMaxSize: int("groupMaxSize").default(10),
      imageUrl: varchar("imageUrl", { length: 1024 }).notNull(),
      highlights: text("highlights"),
      // JSON array of strings
      highlightsHe: text("highlightsHe"),
      // JSON array of Hebrew strings
      includedItems: text("includedItems"),
      // JSON array: [{en: "...", he: "..."}]
      itinerary: text("itinerary"),
      // JSON array: [{title, titleHe, description, descriptionHe}]
      isKosher: int("isKosher").default(1).notNull(),
      isPrivate: int("isPrivate").default(1).notNull(),
      isShabbatOk: int("isShabbatOk").default(1).notNull(),
      isActive: int("isActive").default(1).notNull(),
      sortOrder: int("sortOrder").default(0),
      createdAt: timestamp("createdAt").defaultNow().notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
    });
    tourPackages = mysqlTable("tourPackages", {
      id: int("id").autoincrement().primaryKey(),
      name: varchar("name", { length: 255 }).notNull(),
      nameHe: varchar("nameHe", { length: 255 }).notNull(),
      slug: varchar("slug", { length: 255 }).notNull().unique(),
      description: text("description"),
      descriptionHe: text("descriptionHe"),
      tourSlugs: text("tourSlugs").notNull(),
      // JSON array of tour slugs
      discountPercent: int("discountPercent"),
      // Override (null = use default tier)
      coverImage: text("coverImage"),
      isPublished: int("isPublished").default(0).notNull(),
      createdAt: timestamp("createdAt").defaultNow().notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
    });
    blogPosts = mysqlTable(
      "blogPosts",
      {
        id: int("id").autoincrement().primaryKey(),
        title: varchar("title", { length: 500 }).notNull(),
        titleHe: varchar("titleHe", { length: 500 }).default(""),
        slug: varchar("slug", { length: 500 }).notNull().unique(),
        excerpt: text("excerpt"),
        excerptHe: text("excerptHe"),
        content: text("content").notNull(),
        contentHe: text("contentHe"),
        coverImage: varchar("coverImage", { length: 1e3 }),
        category: varchar("category", { length: 100 }),
        tags: text("tags"),
        // JSON array
        isPublished: int("isPublished").default(0).notNull(),
        publishedAt: timestamp("publishedAt"),
        author: varchar("author", { length: 255 }).default("WIRO 4x4"),
        createdAt: timestamp("createdAt").defaultNow().notNull(),
        updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
      },
      (table) => [
        index("idx_blogPosts_isPublished_publishedAt").on(
          table.isPublished,
          table.publishedAt
        )
      ]
    );
    auditLogs = mysqlTable(
      "auditLogs",
      {
        id: int("id").autoincrement().primaryKey(),
        userId: int("userId"),
        action: varchar("action", { length: 50 }).notNull(),
        // create, update, delete
        resourceType: varchar("resourceType", { length: 50 }).notNull(),
        // booking, agent, lead, etc.
        resourceId: int("resourceId"),
        oldValue: text("oldValue"),
        // JSON string
        newValue: text("newValue"),
        // JSON string
        createdAt: timestamp("createdAt").defaultNow().notNull()
      },
      (table) => [
        index("idx_auditLogs_userId").on(table.userId),
        index("idx_auditLogs_resourceType_resourceId").on(
          table.resourceType,
          table.resourceId
        )
      ]
    );
    subscribers = mysqlTable("subscribers", {
      id: int("id").autoincrement().primaryKey(),
      email: varchar("email", { length: 320 }).notNull().unique(),
      name: varchar("name", { length: 255 }),
      language: varchar("language", { length: 10 }).default("en"),
      subscribedAt: timestamp("subscribedAt").defaultNow().notNull(),
      isActive: int("isActive").default(1).notNull()
    });
    scheduledEmails = mysqlTable(
      "scheduledEmails",
      {
        id: int("id").autoincrement().primaryKey(),
        type: mysqlEnum("type", [
          "reminder",
          "feedback",
          "lead_alert",
          "daily_summary"
        ]).notNull(),
        targetId: int("targetId"),
        // bookingId or leadId
        targetEmail: varchar("targetEmail", { length: 320 }),
        sentAt: timestamp("sentAt").defaultNow().notNull(),
        status: mysqlEnum("status", ["sent", "failed"]).default("sent").notNull()
      },
      (table) => [
        index("idx_scheduledEmails_type_targetId").on(table.type, table.targetId)
      ]
    );
    postTourReviewRequests = mysqlTable(
      "postTourReviewRequests",
      {
        id: int("id").autoincrement().primaryKey(),
        bookingId: int("bookingId").notNull(),
        phoneNumber: varchar("phoneNumber", { length: 50 }).notNull(),
        customerName: varchar("customerName", { length: 255 }),
        language: mysqlEnum("language", ["en", "he"]).default("en").notNull(),
        status: mysqlEnum("status", [
          "scheduled",
          "sent",
          "opened",
          "clicked",
          "reviewed",
          "failed"
        ]).default("scheduled").notNull(),
        scheduledAt: timestamp("scheduledAt").notNull(),
        sentAt: timestamp("sentAt"),
        openedAt: timestamp("openedAt"),
        clickedAt: timestamp("clickedAt"),
        reviewedAt: timestamp("reviewedAt"),
        rating: int("rating"),
        comments: text("comments"),
        whatsappMessageId: varchar("whatsappMessageId", { length: 255 }),
        reviewUrl: varchar("reviewUrl", { length: 1024 }),
        opsFollowUpUrl: varchar("opsFollowUpUrl", { length: 1024 }),
        escalatedAt: timestamp("escalatedAt"),
        createdAt: timestamp("createdAt").defaultNow().notNull(),
        updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
      },
      (table) => [
        index("idx_postTourReview_bookingId").on(table.bookingId),
        index("idx_postTourReview_status_scheduledAt").on(
          table.status,
          table.scheduledAt
        ),
        index("idx_postTourReview_whatsappMessageId").on(table.whatsappMessageId)
      ]
    );
    customers = mysqlTable(
      "customers",
      {
        id: int("id").autoincrement().primaryKey(),
        name: varchar("name", { length: 255 }).notNull(),
        email: varchar("email", { length: 320 }),
        phone: varchar("phone", { length: 50 }),
        whatsapp: varchar("whatsapp", { length: 50 }),
        language: mysqlEnum("language", ["en", "he"]).default("en"),
        stage: mysqlEnum("stage", [
          "prospect",
          "active",
          "completed",
          "vip",
          "inactive"
        ]).default("prospect").notNull(),
        source: varchar("source", { length: 100 }).default("website"),
        tags: text("tags"),
        // JSON array: ["VIP", "repeat", "kosher-strict"]
        totalSpent: int("totalSpent").default(0),
        totalBookings: int("totalBookings").default(0),
        lastContactAt: timestamp("lastContactAt"),
        notes: text("notes"),
        createdAt: timestamp("createdAt").defaultNow().notNull(),
        updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
      },
      (table) => [
        index("idx_customers_email").on(table.email),
        index("idx_customers_phone").on(table.phone),
        index("idx_customers_stage").on(table.stage)
      ]
    );
    customerActivities = mysqlTable(
      "customerActivities",
      {
        id: int("id").autoincrement().primaryKey(),
        customerId: int("customerId").notNull(),
        type: mysqlEnum("type", [
          "note",
          "call",
          "whatsapp",
          "email",
          "follow_up",
          "status_change"
        ]).notNull(),
        content: text("content").notNull(),
        dueDate: timestamp("dueDate"),
        isCompleted: int("isCompleted").default(0).notNull(),
        createdBy: varchar("createdBy", { length: 255 }),
        createdAt: timestamp("createdAt").defaultNow().notNull()
      },
      (table) => [
        index("idx_customerActivities_customerId").on(table.customerId),
        index("idx_customerActivities_dueDate").on(table.dueDate)
      ]
    );
    chatSessions = mysqlTable(
      "chatSessions",
      {
        id: int("id").autoincrement().primaryKey(),
        visitorId: varchar("visitorId", { length: 64 }).notNull(),
        language: mysqlEnum("language", ["en", "he"]).default("en").notNull(),
        mode: mysqlEnum("mode", ["ai", "human", "closed"]).default("ai").notNull(),
        summary: text("summary"),
        bookingContext: text("bookingContext"),
        // JSON string
        createdAt: timestamp("createdAt").defaultNow().notNull(),
        closedAt: timestamp("closedAt")
      },
      (table) => [index("idx_chatSessions_visitorId").on(table.visitorId)]
    );
    chatMessages = mysqlTable(
      "chatMessages",
      {
        id: int("id").autoincrement().primaryKey(),
        sessionId: int("sessionId").notNull(),
        role: mysqlEnum("role", ["visitor", "ai", "agent"]).notNull(),
        content: text("content").notNull(),
        metadata: text("metadata"),
        // JSON string
        createdAt: timestamp("createdAt").defaultNow().notNull()
      },
      (table) => [index("idx_chatMessages_sessionId").on(table.sessionId)]
    );
    settings = mysqlTable("settings", {
      id: int("id").primaryKey().autoincrement(),
      key: varchar("key", { length: 100 }).notNull().unique(),
      value: json("value").notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow()
    });
    invoices = mysqlTable(
      "invoices",
      {
        id: int("id").autoincrement().primaryKey(),
        invoiceNumber: varchar("invoiceNumber", { length: 50 }).notNull().unique(),
        bookingId: int("bookingId"),
        type: mysqlEnum("type", [
          "tax_invoice",
          "receipt",
          "wht_certificate"
        ]).notNull(),
        customerName: varchar("customerName", { length: 255 }).notNull(),
        customerAddress: text("customerAddress"),
        customerTaxId: varchar("customerTaxId", { length: 50 }),
        currency: varchar("currency", { length: 3 }).notNull().default("THB"),
        subtotal: int("subtotal").notNull(),
        vatAmount: int("vatAmount").default(0),
        whtRate: int("whtRate").default(0),
        whtAmount: int("whtAmount").default(0),
        totalAmount: int("totalAmount").notNull(),
        fxRate: varchar("fxRate", { length: 20 }),
        thbEquivalent: int("thbEquivalent"),
        status: mysqlEnum("status", ["unpaid", "paid", "partial", "cancelled"]).default("unpaid").notNull(),
        paymentMethod: varchar("paymentMethod", { length: 50 }),
        paymentDate: timestamp("paymentDate"),
        lineItems: text("lineItems"),
        issuedAt: timestamp("issuedAt").defaultNow().notNull(),
        notes: text("notes"),
        createdAt: timestamp("createdAt").defaultNow().notNull(),
        updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
      },
      (table) => [
        index("idx_invoices_bookingId").on(table.bookingId),
        index("idx_invoices_status").on(table.status)
      ]
    );
    accountingEntries = mysqlTable(
      "accountingEntries",
      {
        id: int("id").autoincrement().primaryKey(),
        date: timestamp("date").notNull(),
        accountCode: varchar("accountCode", { length: 10 }).notNull(),
        description: text("description").notNull(),
        debit: int("debit").default(0),
        credit: int("credit").default(0),
        currency: varchar("currency", { length: 3 }).notNull().default("THB"),
        originalAmount: int("originalAmount"),
        fxRate: varchar("fxRate", { length: 20 }),
        bookingId: int("bookingId"),
        invoiceId: int("invoiceId"),
        vendorPayee: varchar("vendorPayee", { length: 255 }),
        documentRef: varchar("documentRef", { length: 100 }),
        createdBy: varchar("createdBy", { length: 100 }),
        createdAt: timestamp("createdAt").defaultNow().notNull()
      },
      (table) => [
        index("idx_accountingEntries_accountCode").on(table.accountCode),
        index("idx_accountingEntries_date").on(table.date),
        index("idx_accountingEntries_bookingId").on(table.bookingId)
      ]
    );
    taxFilings = mysqlTable("taxFilings", {
      id: int("id").autoincrement().primaryKey(),
      type: mysqlEnum("type", [
        "vat_pp30",
        "wht_pnd3",
        "wht_pnd53",
        "cit_pnd50",
        "cit_pnd51"
      ]).notNull(),
      period: varchar("period", { length: 20 }).notNull(),
      dueDate: timestamp("dueDate").notNull(),
      outputVat: int("outputVat"),
      inputVat: int("inputVat"),
      netVat: int("netVat"),
      whtTotal: int("whtTotal"),
      taxableIncome: int("taxableIncome"),
      taxAmount: int("taxAmount"),
      status: mysqlEnum("status", ["pending", "prepared", "filed", "late"]).default("pending").notNull(),
      filedAt: timestamp("filedAt"),
      notes: text("notes"),
      createdAt: timestamp("createdAt").defaultNow().notNull()
    });
    inventory = mysqlTable("inventory", {
      id: int("id").autoincrement().primaryKey(),
      name: varchar("name", { length: 255 }).notNull(),
      category: mysqlEnum("category", [
        "vehicle",
        "equipment",
        "supplies"
      ]).notNull(),
      description: text("description"),
      purchaseDate: timestamp("purchaseDate"),
      purchaseCost: int("purchaseCost"),
      currentValue: int("currentValue"),
      usefulLifeMonths: int("usefulLifeMonths"),
      monthlyDepreciation: int("monthlyDepreciation"),
      condition: mysqlEnum("condition", ["new", "good", "fair", "poor", "retired"]).default("good").notNull(),
      quantity: int("quantity").default(1),
      location: varchar("location", { length: 255 }),
      lastMaintenanceDate: timestamp("lastMaintenanceDate"),
      nextMaintenanceDate: timestamp("nextMaintenanceDate"),
      notes: text("notes"),
      createdAt: timestamp("createdAt").defaultNow().notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
    });
    tourAvailability = mysqlTable(
      "tour_availability",
      {
        id: int("id").autoincrement().primaryKey(),
        tourId: int("tour_id").notNull(),
        date: varchar("date", { length: 10 }).notNull(),
        // YYYY-MM-DD
        maxSlots: int("max_slots").default(10).notNull(),
        bookedSlots: int("booked_slots").default(0).notNull(),
        isBlocked: int("is_blocked").default(0).notNull(),
        // boolean as int
        notes: text("notes"),
        // e.g., "Shabbat", "Holiday"
        createdAt: timestamp("created_at").defaultNow().notNull(),
        updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull()
      },
      (table) => [index("idx_tour_date").on(table.tourId, table.date)]
    );
    tripPhotoAlbums = mysqlTable(
      "trip_photo_albums",
      {
        id: int("id").autoincrement().primaryKey(),
        bookingId: int("booking_id").notNull(),
        accessToken: varchar("access_token", { length: 64 }).notNull(),
        title: varchar("title", { length: 255 }),
        message: text("message"),
        // personal message from guide
        isActive: int("is_active").default(1).notNull(),
        expiresAt: timestamp("expires_at"),
        // optional expiry
        viewCount: int("view_count").default(0).notNull(),
        createdAt: timestamp("created_at").defaultNow().notNull(),
        updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull()
      },
      (table) => [index("access_token").on(table.accessToken)]
    );
    tripPhotos = mysqlTable(
      "trip_photos",
      {
        id: int("id").autoincrement().primaryKey(),
        albumId: int("album_id").notNull(),
        s3Key: varchar("s3_key", { length: 512 }),
        s3Url: varchar("s3_url", { length: 1024 }),
        caption: varchar("caption", { length: 255 }),
        sortOrder: int("sort_order").default(0).notNull(),
        createdAt: timestamp("created_at").defaultNow().notNull()
      },
      (table) => [index("idx_album").on(table.albumId)]
    );
    whatsappMessages = mysqlTable(
      "whatsappMessages",
      {
        id: int("id").autoincrement().primaryKey(),
        direction: mysqlEnum("direction", ["incoming", "outgoing"]).notNull(),
        phoneNumber: varchar("phoneNumber", { length: 50 }).notNull(),
        customerName: varchar("customerName", { length: 255 }),
        messageText: text("messageText").notNull(),
        messageType: mysqlEnum("messageType", [
          "text",
          "template",
          "auto-reply"
        ]).notNull(),
        isAutoReply: int("isAutoReply").default(0).notNull(),
        status: mysqlEnum("status", ["sent", "delivered", "read", "failed"]).default("sent").notNull(),
        whatsappMessageId: varchar("whatsappMessageId", { length: 255 }),
        createdAt: timestamp("createdAt").defaultNow().notNull()
      },
      (table) => [
        index("idx_whatsappMessages_phoneNumber").on(table.phoneNumber),
        index("idx_whatsappMessages_direction_createdAt").on(
          table.direction,
          table.createdAt
        )
      ]
    );
    postTourReviewEvents = mysqlTable(
      "postTourReviewEvents",
      {
        id: int("id").autoincrement().primaryKey(),
        bookingId: int("bookingId"),
        channel: mysqlEnum("channel", ["whatsapp"]).notNull().default("whatsapp"),
        state: mysqlEnum("state", [
          "request_sent",
          "response_received",
          "follow_up_sent"
        ]).notNull(),
        guestReference: varchar("guestReference", { length: 255 }).notNull(),
        guestPhone: varchar("guestPhone", { length: 50 }),
        guestName: varchar("guestName", { length: 255 }),
        externalMessageId: varchar("externalMessageId", { length: 255 }),
        dedupeKey: varchar("dedupeKey", { length: 255 }).notNull().unique(),
        metadata: json("metadata"),
        createdAt: timestamp("createdAt").defaultNow().notNull()
      },
      (table) => [
        index("idx_postTourReviewEvents_bookingId_state").on(
          table.bookingId,
          table.state
        ),
        index("idx_postTourReviewEvents_guestReference").on(table.guestReference),
        index("idx_postTourReviewEvents_externalMessageId").on(
          table.externalMessageId
        )
      ]
    );
  }
});

// server/db/users.ts
import { eq } from "drizzle-orm";
import { desc, inArray } from "drizzle-orm";
async function getUserById(id) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function getUserByEmail(email) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function createUser(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(users).values({
    email: data.email,
    passwordHash: data.passwordHash,
    name: data.name ?? null,
    role: data.role ?? "user",
    lastSignedIn: /* @__PURE__ */ new Date()
  });
  return result[0].insertId;
}
async function updateUserPassword(userId, passwordHash) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(users).set({ passwordHash }).where(eq(users.id, userId));
}
async function updateLastSignedIn(userId) {
  const db = await getDb();
  if (!db) return;
  await db.update(users).set({ lastSignedIn: /* @__PURE__ */ new Date() }).where(eq(users.id, userId));
}
async function getAllAdminUsers() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(users).where(inArray(users.role, ["admin", "owner", "manager", "agent"])).orderBy(desc(users.createdAt));
}
async function updateUserRole(userId, role) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(users).set({ role }).where(eq(users.id, userId));
}
async function removeAdminAccess(userId) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(users).set({ role: "user" }).where(eq(users.id, userId));
}
var init_users = __esm({
  "server/db/users.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/bookings.ts
import { eq as eq2, and, sql, inArray as inArray2, lte } from "drizzle-orm";
import { desc as desc2 } from "drizzle-orm";
async function createBooking(booking) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(bookings).values(booking);
  return result;
}
async function getAllBookings() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(bookings).orderBy(desc2(bookings.createdAt));
}
async function getBookingById(id) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(bookings).where(eq2(bookings.id, id)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function updateBooking(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(bookings).set(data).where(eq2(bookings.id, id));
}
async function deleteBooking(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(bookings).where(eq2(bookings.id, id));
}
async function getAllBookingsPaginated(page = 1, pageSize = 20) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const items = await db.select().from(bookings).orderBy(desc2(bookings.createdAt)).limit(pageSize).offset(offset);
  const countResult = await db.select({ count: sql`count(*)` }).from(bookings);
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
async function bulkDeleteBookings(ids) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(bookings).where(inArray2(bookings.id, ids));
}
async function getBookingsNeedingReminder() {
  const db = await getDb();
  if (!db) return [];
  const now = /* @__PURE__ */ new Date();
  const in24h = new Date(now.getTime() + 24 * 60 * 60 * 1e3);
  const in48h = new Date(now.getTime() + 48 * 60 * 60 * 1e3);
  return await db.select().from(bookings).where(
    and(
      eq2(bookings.status, "confirmed"),
      sql`${bookings.reminderSentAt} IS NULL`,
      sql`${bookings.arrivalDate} >= ${in24h}`,
      sql`${bookings.arrivalDate} <= ${in48h}`
    )
  );
}
async function getBookingsNeedingFeedback() {
  const db = await getDb();
  if (!db) return [];
  const now = /* @__PURE__ */ new Date();
  const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1e3);
  const twoDaysAgo = new Date(now.getTime() - 48 * 60 * 60 * 1e3);
  return await db.select().from(bookings).where(
    and(
      sql`${bookings.feedbackSentAt} IS NULL`,
      sql`${bookings.departureDate} <= ${oneDayAgo}`,
      sql`${bookings.departureDate} >= ${twoDaysAgo}`,
      sql`${bookings.status} IN ('completed', 'confirmed', 'in_progress')`
    )
  );
}
async function markReminderSent(bookingId) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(bookings).set({ reminderSentAt: /* @__PURE__ */ new Date() }).where(eq2(bookings.id, bookingId));
}
async function markFeedbackSent(bookingId) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(bookings).set({ feedbackSentAt: /* @__PURE__ */ new Date() }).where(eq2(bookings.id, bookingId));
}
async function getPendingBookingCount() {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: sql`count(*)` }).from(bookings).where(eq2(bookings.status, "pending"));
  return Number(result[0]?.count ?? 0);
}
async function getUpcomingTourCount(withinHours = 48) {
  const db = await getDb();
  if (!db) return 0;
  const now = /* @__PURE__ */ new Date();
  const cutoff = new Date(now.getTime() + withinHours * 60 * 60 * 1e3);
  const result = await db.select({ count: sql`count(*)` }).from(bookings).where(
    and(
      sql`${bookings.arrivalDate} >= ${now}`,
      sql`${bookings.arrivalDate} <= ${cutoff}`,
      sql`${bookings.status} IN ('confirmed', 'in_progress')`
    )
  );
  return Number(result[0]?.count ?? 0);
}
async function getBookingsByAgentId(agentId) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(bookings).where(eq2(bookings.assignedAgentId, agentId)).orderBy(desc2(bookings.createdAt));
}
async function getAgentBookingsInDateRange(agentId, startDate, endDate) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(bookings).where(
    and(
      eq2(bookings.assignedAgentId, agentId),
      sql`${bookings.status} IN ('confirmed', 'in_progress')`,
      sql`${bookings.arrivalDate} <= ${endDate}`,
      sql`${bookings.departureDate} >= ${startDate}`
    )
  );
}
async function getEligiblePostTourBookings(limit = 10) {
  const db = await getDb();
  if (!db) return [];
  const now = /* @__PURE__ */ new Date();
  const twoDaysAgo = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1e3);
  return await db.select().from(bookings).where(
    and(
      eq2(bookings.status, "completed"),
      lte(bookings.departureDate, twoDaysAgo),
      sql`${bookings.postTourEmailSentAt} IS NULL`,
      sql`${bookings.contactEmail} IS NOT NULL`,
      sql`${bookings.contactEmail} != ''`
    )
  ).orderBy(desc2(bookings.departureDate)).limit(limit);
}
async function getEligiblePostTourCount() {
  const db = await getDb();
  if (!db) return 0;
  const now = /* @__PURE__ */ new Date();
  const twoDaysAgo = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1e3);
  const result = await db.select({ count: sql`count(*)` }).from(bookings).where(
    and(
      eq2(bookings.status, "completed"),
      lte(bookings.departureDate, twoDaysAgo),
      sql`${bookings.postTourEmailSentAt} IS NULL`,
      sql`${bookings.contactEmail} IS NOT NULL`,
      sql`${bookings.contactEmail} != ''`
    )
  );
  return Number(result[0]?.count ?? 0);
}
async function markPostTourEmailSent(bookingId) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(bookings).set({ postTourEmailSentAt: /* @__PURE__ */ new Date() }).where(eq2(bookings.id, bookingId));
}
async function getAlbumByBookingId(bookingId) {
  const db = await getDb();
  if (!db) return null;
  const results = await db.select().from(tripPhotoAlbums).where(
    and(
      eq2(tripPhotoAlbums.bookingId, bookingId),
      eq2(tripPhotoAlbums.isActive, 1)
    )
  ).limit(1);
  return results[0] ?? null;
}
var init_bookings = __esm({
  "server/db/bookings.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/agents.ts
import { eq as eq3, sql as sql2 } from "drizzle-orm";
import { desc as desc3 } from "drizzle-orm";
async function createAgent(agent) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(agents).values(agent);
}
async function getAllAgents() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(agents).orderBy(desc3(agents.totalBookings));
}
async function getAgentById(id) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(agents).where(eq3(agents.id, id)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function updateAgent(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(agents).set(data).where(eq3(agents.id, id));
}
async function deleteAgent(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(agents).where(eq3(agents.id, id));
}
async function getAgentPerformanceStats() {
  const db = await getDb();
  if (!db) return [];
  const result = await db.select({
    id: agents.id,
    name: agents.name,
    status: agents.status,
    rating: agents.rating,
    totalBookings: sql2`COUNT(${bookings.id})`,
    completedBookings: sql2`SUM(CASE WHEN ${bookings.status} = 'completed' THEN 1 ELSE 0 END)`,
    activeBookings: sql2`SUM(CASE WHEN ${bookings.status} IN ('confirmed', 'in_progress') THEN 1 ELSE 0 END)`
  }).from(agents).leftJoin(bookings, eq3(bookings.assignedAgentId, agents.id)).groupBy(agents.id, agents.name, agents.status, agents.rating);
  return result.map((r) => ({
    ...r,
    rating: r.rating ?? 5,
    totalBookings: Number(r.totalBookings),
    completedBookings: Number(r.completedBookings ?? 0),
    activeBookings: Number(r.activeBookings ?? 0)
  }));
}
var init_agents = __esm({
  "server/db/agents.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/leads.ts
import { eq as eq4, sql as sql3, inArray as inArray3 } from "drizzle-orm";
import { desc as desc4 } from "drizzle-orm";
async function createLead(lead) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(leads).values(lead);
}
async function getAllLeads() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(leads).orderBy(desc4(leads.createdAt));
}
async function getLeadById(id) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(leads).where(eq4(leads.id, id)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function updateLead(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(leads).set(data).where(eq4(leads.id, id));
}
async function deleteLead(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(leads).where(eq4(leads.id, id));
}
async function getAllLeadsPaginated(page = 1, pageSize = 20) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const items = await db.select().from(leads).orderBy(desc4(leads.createdAt)).limit(pageSize).offset(offset);
  const countResult = await db.select({ count: sql3`count(*)` }).from(leads);
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
async function bulkDeleteLeads(ids) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(leads).where(inArray3(leads.id, ids));
}
async function getNewLeadCount(withinHours = 24) {
  const db = await getDb();
  if (!db) return 0;
  const cutoff = new Date(Date.now() - withinHours * 60 * 60 * 1e3);
  const result = await db.select({ count: sql3`count(*)` }).from(leads).where(sql3`${leads.createdAt} >= ${cutoff}`);
  return Number(result[0]?.count ?? 0);
}
async function getStaleNewLeads() {
  const db = await getDb();
  if (!db) return [];
  const cutoff = new Date(Date.now() - 48 * 60 * 60 * 1e3);
  return await db.select().from(leads).where(sql3`${leads.status} = 'new' AND ${leads.updatedAt} < ${cutoff}`);
}
async function getLeadSlaBreaches(slaMinutes = 10) {
  const db = await getDb();
  if (!db) return [];
  const cutoff = new Date(Date.now() - slaMinutes * 60 * 1e3);
  return await db.select().from(leads).where(sql3`${leads.status} = 'new' AND ${leads.createdAt} < ${cutoff}`).orderBy(desc4(leads.createdAt));
}
async function getColdContactedLeads() {
  const db = await getDb();
  if (!db) return [];
  const cutoff = new Date(Date.now() - 5 * 24 * 60 * 60 * 1e3);
  return await db.select().from(leads).where(
    sql3`${leads.status} IN ('contacted', 'quoted') AND ${leads.updatedAt} < ${cutoff}`
  ).orderBy(desc4(leads.updatedAt));
}
async function getAbandonedLeads(hoursAgo = 24) {
  const db = await getDb();
  if (!db) return [];
  const cutoff = new Date(Date.now() - hoursAgo * 60 * 60 * 1e3);
  return await db.select().from(leads).where(sql3`${leads.status} = 'new' AND ${leads.createdAt} < ${cutoff}`).orderBy(desc4(leads.createdAt));
}
async function markRecoveryEmailSent(leadId) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(leads).set({ recoveryEmailSentAt: /* @__PURE__ */ new Date() }).where(eq4(leads.id, leadId));
}
async function updateLeadScore(leadId, score, scoreDetails) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(leads).set({
    score: Math.max(0, Math.min(100, Math.round(score))),
    ...scoreDetails !== void 0 ? { scoreDetails } : {},
    lastScoredAt: /* @__PURE__ */ new Date()
  }).where(eq4(leads.id, leadId));
}
async function getLeadsByScore(minScore) {
  const db = await getDb();
  if (!db) return [];
  if (minScore !== void 0 && minScore > 0) {
    return await db.select().from(leads).where(sql3`${leads.score} >= ${minScore}`).orderBy(desc4(leads.score));
  }
  return await db.select().from(leads).orderBy(desc4(leads.score));
}
async function getAllLeadsPaginatedByScore(page = 1, pageSize = 20) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const items = await db.select().from(leads).orderBy(desc4(leads.score), desc4(leads.createdAt)).limit(pageSize).offset(offset);
  const countResult = await db.select({ count: sql3`count(*)` }).from(leads);
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
var init_leads = __esm({
  "server/db/leads.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/financial.ts
import { eq as eq5, sql as sql4 } from "drizzle-orm";
import { desc as desc5 } from "drizzle-orm";
async function createFinancialRecord(record) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(financialRecords).values(record);
}
async function getFinancialRecordsByBookingId(bookingId) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(financialRecords).where(eq5(financialRecords.bookingId, bookingId));
}
async function getAllFinancialRecords() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(financialRecords).orderBy(desc5(financialRecords.createdAt));
}
async function updateFinancialRecord(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(financialRecords).set(data).where(eq5(financialRecords.id, id));
}
async function deleteFinancialRecord(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(financialRecords).where(eq5(financialRecords.id, id));
}
async function getFinancialStats() {
  const db = await getDb();
  if (!db)
    return { totalRevenue: 0, totalCosts: 0, totalRefunds: 0, netProfit: 0 };
  const all = await db.select().from(financialRecords);
  const revenue = all.filter((r) => r.type === "revenue").reduce((sum3, r) => sum3 + r.amount, 0);
  const costs = all.filter((r) => r.type === "cost").reduce((sum3, r) => sum3 + r.amount, 0);
  const refunds = all.filter((r) => r.type === "refund").reduce((sum3, r) => sum3 + r.amount, 0);
  return {
    totalRevenue: revenue,
    totalCosts: costs,
    totalRefunds: refunds,
    netProfit: revenue - costs - refunds
  };
}
async function getAllFinancialRecordsPaginated(page = 1, pageSize = 20) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const items = await db.select().from(financialRecords).orderBy(desc5(financialRecords.createdAt)).limit(pageSize).offset(offset);
  const countResult = await db.select({ count: sql4`count(*)` }).from(financialRecords);
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
async function generateDefaultFinancialRecords(bookingId) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const booking = await getBookingById(bookingId);
  if (!booking) throw new Error("Booking not found");
  const existing = await getFinancialRecordsByBookingId(bookingId);
  if (existing.length > 0) return existing;
  const allRecords = await db.select().from(financialRecords);
  const costRecords = allRecords.filter((r) => r.type === "cost");
  function avgCostByCategory(category) {
    const matching = costRecords.filter((r) => r.category === category);
    if (matching.length === 0) return 0;
    return Math.round(
      matching.reduce((sum3, r) => sum3 + r.amount, 0) / matching.length
    );
  }
  const records = [];
  const guests = booking.numberOfAdults + (booking.numberOfChildren ?? 0);
  if (booking.totalPrice) {
    records.push({
      bookingId,
      type: "revenue",
      category: "tour_package",
      amount: booking.totalPrice,
      currency: "THB",
      description: `Tour package for ${guests} guests`
    });
  }
  if (booking.includesGuide) {
    const avg = avgCostByCategory("guide_salary");
    records.push({
      bookingId,
      type: "cost",
      category: "guide_salary",
      amount: avg || 2e3,
      currency: "THB",
      description: "Guide salary (estimated)"
    });
  }
  if (booking.includesHotels) {
    const avg = avgCostByCategory("hotel_cost");
    records.push({
      bookingId,
      type: "cost",
      category: "hotel_cost",
      amount: avg || 3e3,
      currency: "THB",
      description: `Hotel cost for ${guests} guests (estimated)`
    });
  }
  if (booking.includesFood) {
    const avg = avgCostByCategory("food_cost");
    records.push({
      bookingId,
      type: "cost",
      category: "food_cost",
      amount: avg || 1500,
      currency: "THB",
      description: `Kosher food for ${guests} guests (estimated)`
    });
  }
  if (booking.includesTrip) {
    const avg = avgCostByCategory("vehicle_rental");
    records.push({
      bookingId,
      type: "cost",
      category: "vehicle_rental",
      amount: avg || 2500,
      currency: "THB",
      description: "4x4 vehicle rental (estimated)"
    });
  }
  for (const record of records) {
    await db.insert(financialRecords).values(record);
  }
  return records;
}
async function getFinancialStatsByTour() {
  const db = await getDb();
  if (!db) return [];
  const rows = await db.select({
    bookingId: financialRecords.bookingId,
    type: financialRecords.type,
    amount: financialRecords.amount,
    suggestedDestinations: bookings.suggestedDestinations
  }).from(financialRecords).innerJoin(bookings, eq5(financialRecords.bookingId, bookings.id));
  const tourMap = /* @__PURE__ */ new Map();
  for (const row of rows) {
    let tourNames = [];
    if (row.suggestedDestinations) {
      try {
        const parsed = JSON.parse(row.suggestedDestinations);
        tourNames = Array.isArray(parsed) ? parsed : [String(parsed)];
      } catch {
        tourNames = [row.suggestedDestinations];
      }
    }
    if (tourNames.length === 0) {
      tourNames = ["Unassigned"];
    }
    for (const tourName of tourNames) {
      const name = tourName.trim() || "Unassigned";
      if (!tourMap.has(name)) {
        tourMap.set(name, {
          totalRevenue: 0,
          totalCosts: 0,
          totalRefunds: 0,
          netProfit: 0,
          bookingIds: /* @__PURE__ */ new Set()
        });
      }
      const entry = tourMap.get(name);
      entry.bookingIds.add(row.bookingId);
      if (row.type === "revenue") entry.totalRevenue += row.amount;
      else if (row.type === "cost") entry.totalCosts += row.amount;
      else if (row.type === "refund") entry.totalRefunds += row.amount;
    }
  }
  return Array.from(tourMap.entries()).map(([tourName, stats]) => ({
    tourName,
    totalRevenue: stats.totalRevenue,
    totalCosts: stats.totalCosts,
    totalRefunds: stats.totalRefunds,
    netProfit: stats.totalRevenue - stats.totalCosts - stats.totalRefunds,
    bookingCount: stats.bookingIds.size
  }));
}
async function getFinancialStatsByAgent() {
  const db = await getDb();
  if (!db) return [];
  const rows = await db.select({
    bookingId: financialRecords.bookingId,
    type: financialRecords.type,
    amount: financialRecords.amount,
    assignedAgentId: bookings.assignedAgentId,
    agentName: agents.name
  }).from(financialRecords).innerJoin(bookings, eq5(financialRecords.bookingId, bookings.id)).leftJoin(agents, eq5(bookings.assignedAgentId, agents.id));
  const agentMap = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const agentName = row.agentName ?? "Unassigned";
    if (!agentMap.has(agentName)) {
      agentMap.set(agentName, {
        totalRevenue: 0,
        totalCosts: 0,
        totalRefunds: 0,
        netProfit: 0,
        bookingIds: /* @__PURE__ */ new Set()
      });
    }
    const entry = agentMap.get(agentName);
    entry.bookingIds.add(row.bookingId);
    if (row.type === "revenue") entry.totalRevenue += row.amount;
    else if (row.type === "cost") entry.totalCosts += row.amount;
    else if (row.type === "refund") entry.totalRefunds += row.amount;
  }
  return Array.from(agentMap.entries()).map(([agentName, stats]) => ({
    agentName,
    totalRevenue: stats.totalRevenue,
    totalCosts: stats.totalCosts,
    totalRefunds: stats.totalRefunds,
    netProfit: stats.totalRevenue - stats.totalCosts - stats.totalRefunds,
    bookingCount: stats.bookingIds.size
  }));
}
var init_financial = __esm({
  "server/db/financial.ts"() {
    "use strict";
    init_connection();
    init_schema();
    init_bookings();
  }
});

// server/db/gallery.ts
import { eq as eq6, sql as sql5, and as and2 } from "drizzle-orm";
import { desc as desc6 } from "drizzle-orm";
async function createGalleryPhoto(photo) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(galleryPhotos).values(photo);
}
async function getAllPublishedPhotos(limit) {
  const db = await getDb();
  if (!db) return [];
  const query = db.select().from(galleryPhotos).where(eq6(galleryPhotos.isPublished, 1)).orderBy(galleryPhotos.sortOrder, desc6(galleryPhotos.createdAt));
  if (limit) {
    return await query.limit(limit);
  }
  return await query;
}
async function getFeaturedPhotos(limit = 8) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(galleryPhotos).where(
    and2(eq6(galleryPhotos.isPublished, 1), eq6(galleryPhotos.isFeatured, 1))
  ).orderBy(desc6(galleryPhotos.createdAt)).limit(limit);
}
async function getAllGalleryPhotos() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(galleryPhotos).orderBy(galleryPhotos.sortOrder, desc6(galleryPhotos.createdAt));
}
async function updateGalleryPhoto(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(galleryPhotos).set(data).where(eq6(galleryPhotos.id, id));
}
async function deleteGalleryPhoto(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(galleryPhotos).where(eq6(galleryPhotos.id, id));
}
async function getPublishedPhotosPaginated(page = 1, pageSize = 20, category) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const conditions = [eq6(galleryPhotos.isPublished, 1)];
  if (category && category !== "all") {
    conditions.push(eq6(galleryPhotos.category, category));
  }
  const whereClause = conditions.length === 1 ? conditions[0] : and2(...conditions);
  const items = await db.select().from(galleryPhotos).where(whereClause).orderBy(galleryPhotos.sortOrder, desc6(galleryPhotos.createdAt)).limit(pageSize).offset(offset);
  const countResult = await db.select({ count: sql5`count(*)` }).from(galleryPhotos).where(whereClause);
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
async function getAllGalleryPhotosPaginated(page = 1, pageSize = 20) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const items = await db.select().from(galleryPhotos).orderBy(galleryPhotos.sortOrder, desc6(galleryPhotos.createdAt)).limit(pageSize).offset(offset);
  const countResult = await db.select({ count: sql5`count(*)` }).from(galleryPhotos);
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
var init_gallery = __esm({
  "server/db/gallery.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/reviews.ts
import { eq as eq7, and as and3, sql as sql6, inArray as inArray4 } from "drizzle-orm";
import { desc as desc7 } from "drizzle-orm";
async function createReview(review) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(reviews).values(review);
}
async function getApprovedReviews() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(reviews).where(and3(eq7(reviews.isApproved, 1), eq7(reviews.isPublished, 1))).orderBy(desc7(reviews.createdAt));
}
async function getAllReviews() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(reviews).orderBy(desc7(reviews.createdAt));
}
async function getReviewById(id) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(reviews).where(eq7(reviews.id, id)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function updateReview(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(reviews).set(data).where(eq7(reviews.id, id));
}
async function deleteReview(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(reviews).where(eq7(reviews.id, id));
}
async function getReviewStats() {
  const db = await getDb();
  if (!db) return { totalReviews: 0, averageRating: 0, approvedCount: 0 };
  const all = await db.select().from(reviews);
  const approved = all.filter((r) => r.isApproved === 1);
  const avgRating = all.length > 0 ? all.reduce((sum3, r) => sum3 + r.rating, 0) / all.length : 0;
  return {
    totalReviews: all.length,
    averageRating: Math.round(avgRating * 10) / 10,
    approvedCount: approved.length
  };
}
async function getAllReviewsPaginated(page = 1, pageSize = 20) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const items = await db.select().from(reviews).orderBy(desc7(reviews.createdAt)).limit(pageSize).offset(offset);
  const countResult = await db.select({ count: sql6`count(*)` }).from(reviews);
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
async function bulkApproveReviews(ids) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(reviews).set({ isApproved: 1, isPublished: 1 }).where(inArray4(reviews.id, ids));
}
async function getPendingReviewCount() {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: sql6`count(*)` }).from(reviews).where(eq7(reviews.isApproved, 0));
  return Number(result[0]?.count ?? 0);
}
async function bulkDeleteReviews(ids) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(reviews).where(inArray4(reviews.id, ids));
}
var init_reviews = __esm({
  "server/db/reviews.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/payments.ts
import { eq as eq8, and as and4, sql as sql7 } from "drizzle-orm";
import { desc as desc8 } from "drizzle-orm";
async function createPayment(payment) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(payments).values(payment);
}
async function getPaymentsByBookingId(bookingId) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(payments).where(eq8(payments.bookingId, bookingId)).orderBy(desc8(payments.createdAt));
}
async function getAllPayments() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(payments).orderBy(desc8(payments.createdAt));
}
async function getPaymentStats() {
  const db = await getDb();
  if (!db) return { totalPayments: 0, totalAmount: 0, completedAmount: 0 };
  const all = await db.select().from(payments);
  const completed = all.filter((p) => p.status === "completed");
  return {
    totalPayments: all.length,
    totalAmount: all.reduce((sum3, p) => sum3 + p.amount, 0),
    completedAmount: completed.reduce((sum3, p) => sum3 + p.amount, 0)
  };
}
async function getPaymentById(id) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(payments).where(eq8(payments.id, id)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function getPaymentBySessionId(sessionId) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(payments).where(eq8(payments.stripeSessionId, sessionId)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function getAllPendingPayments() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(payments).where(eq8(payments.status, "pending")).orderBy(payments.createdAt);
}
async function updatePayment(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(payments).set(data).where(eq8(payments.id, id));
}
async function getBookingTotalPaid(bookingId) {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ total: sql7`COALESCE(SUM(${payments.amount}), 0)` }).from(payments).where(
    and4(eq8(payments.bookingId, bookingId), eq8(payments.status, "completed"))
  );
  return Number(result[0]?.total ?? 0);
}
var init_payments = __esm({
  "server/db/payments.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/tours.ts
import { eq as eq9, sql as sql8 } from "drizzle-orm";
import { desc as desc9 } from "drizzle-orm";
async function createTour(tour) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(tours).values(tour);
}
async function getAllActiveTours() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(tours).where(eq9(tours.isActive, 1)).orderBy(tours.sortOrder, desc9(tours.createdAt));
}
async function getAllTours() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(tours).orderBy(tours.sortOrder, desc9(tours.createdAt));
}
async function getTourById(id) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(tours).where(eq9(tours.id, id)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function getTourBySlug(slug) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(tours).where(eq9(tours.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function updateTour(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(tours).set(data).where(eq9(tours.id, id));
}
async function deleteTour(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(tours).where(eq9(tours.id, id));
}
async function getAllToursPaginated(page = 1, pageSize = 20) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const items = await db.select().from(tours).orderBy(tours.sortOrder, desc9(tours.createdAt)).limit(pageSize).offset(offset);
  const countResult = await db.select({ count: sql8`count(*)` }).from(tours);
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
var init_tours = __esm({
  "server/db/tours.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/packages.ts
import { eq as eq10, desc as desc10 } from "drizzle-orm";
async function createTourPackage(pkg) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(tourPackages).values(pkg);
}
async function getPublishedTourPackages() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(tourPackages).where(eq10(tourPackages.isPublished, 1)).orderBy(desc10(tourPackages.createdAt));
}
async function getAllTourPackages() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(tourPackages).orderBy(desc10(tourPackages.createdAt));
}
async function getTourPackageBySlug(slug) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(tourPackages).where(eq10(tourPackages.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function updateTourPackage(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(tourPackages).set(data).where(eq10(tourPackages.id, id));
}
async function deleteTourPackage(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(tourPackages).where(eq10(tourPackages.id, id));
}
var init_packages = __esm({
  "server/db/packages.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/blog.ts
import { eq as eq11, sql as sql9, and as and5, lte as lte2 } from "drizzle-orm";
import { desc as desc11 } from "drizzle-orm";
async function createBlogPost(post) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(blogPosts).values(post);
}
async function getAllPublishedBlogPosts() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(blogPosts).where(
    and5(eq11(blogPosts.isPublished, 1), lte2(blogPosts.publishedAt, sql9`NOW()`))
  ).orderBy(desc11(blogPosts.publishedAt), desc11(blogPosts.createdAt));
}
async function getAllBlogPosts() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(blogPosts).orderBy(desc11(blogPosts.createdAt));
}
async function getBlogPostById(id) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(blogPosts).where(eq11(blogPosts.id, id)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function getBlogPostBySlug(slug) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(blogPosts).where(eq11(blogPosts.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
function withCurrentWhatsApp(post) {
  if (!post.content) return post;
  const content = post.content.replace(
    OLD_WHATSAPP,
    (match) => /^\d+$/.test(match) ? COMPANY_WHATSAPP : COMPANY_WHATSAPP_DISPLAY
  );
  return content === post.content ? post : { ...post, content };
}
async function getPublishedBlogPostBySlug(slug) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(blogPosts).where(
    and5(
      eq11(blogPosts.slug, slug),
      eq11(blogPosts.isPublished, 1),
      lte2(blogPosts.publishedAt, sql9`NOW()`)
    )
  ).limit(1);
  return result.length > 0 ? withCurrentWhatsApp(result[0]) : void 0;
}
async function updateBlogPost(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(blogPosts).set(data).where(eq11(blogPosts.id, id));
}
async function deleteBlogPost(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(blogPosts).where(eq11(blogPosts.id, id));
}
async function getAllBlogPostsPaginated(page = 1, pageSize = 20) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const items = await db.select().from(blogPosts).orderBy(desc11(blogPosts.createdAt)).limit(pageSize).offset(offset);
  const countResult = await db.select({ count: sql9`count(*)` }).from(blogPosts);
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
var OLD_WHATSAPP;
var init_blog = __esm({
  "server/db/blog.ts"() {
    "use strict";
    init_connection();
    init_schema();
    init_const();
    OLD_WHATSAPP = /(?:\+?66[\s-]?)?0?92[\s-]?989[\s-]?4495|66929894495/g;
  }
});

// server/db/subscribers.ts
import { eq as eq12 } from "drizzle-orm";
import { desc as desc12 } from "drizzle-orm";
async function createSubscriber(sub) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(subscribers).values(sub);
}
async function getSubscriberByEmail(email) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(subscribers).where(eq12(subscribers.email, email)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function getAllActiveSubscribers() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(subscribers).where(eq12(subscribers.isActive, 1)).orderBy(desc12(subscribers.subscribedAt));
}
async function getAllSubscribers() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(subscribers).orderBy(desc12(subscribers.subscribedAt));
}
async function deactivateSubscriber(email) {
  const db = await getDb();
  if (!db) return;
  await db.update(subscribers).set({ isActive: 0 }).where(eq12(subscribers.email, email));
}
var init_subscribers = __esm({
  "server/db/subscribers.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/chat.ts
import { eq as eq13, and as and6, sql as sql10 } from "drizzle-orm";
import { desc as desc13 } from "drizzle-orm";
async function createChatSession(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const [result] = await db.insert(chatSessions).values({ visitorId: data.visitorId, language: data.language }).$returningId();
  return result.id;
}
async function getChatSessionByVisitorId(visitorId) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(chatSessions).where(
    and6(
      eq13(chatSessions.visitorId, visitorId),
      sql10`${chatSessions.mode} != 'closed'`
    )
  ).orderBy(desc13(chatSessions.createdAt), desc13(chatSessions.id)).limit(1);
  return result.length > 0 ? result[0] : null;
}
async function getChatMessagesBySessionId(sessionId) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(chatMessages).where(eq13(chatMessages.sessionId, sessionId)).orderBy(chatMessages.createdAt);
}
async function addChatMessage(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const [result] = await db.insert(chatMessages).values({
    sessionId: data.sessionId,
    role: data.role,
    content: data.content,
    metadata: data.metadata ?? null
  }).$returningId();
  return result.id;
}
async function updateChatSessionMode(id, mode) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(chatSessions).set({ mode }).where(eq13(chatSessions.id, id));
}
async function updateChatSessionSummary(id, summary) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(chatSessions).set({ summary }).where(eq13(chatSessions.id, id));
}
async function updateChatSessionBookingContext(id, bookingContext) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(chatSessions).set({ bookingContext }).where(eq13(chatSessions.id, id));
}
async function closeChatSession(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(chatSessions).set({ mode: "closed", closedAt: /* @__PURE__ */ new Date() }).where(eq13(chatSessions.id, id));
}
async function getAllChatSessionsPaginated(page = 1, pageSize = 20) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const items = await db.select().from(chatSessions).orderBy(desc13(chatSessions.createdAt)).limit(pageSize).offset(offset);
  const countResult = await db.select({ count: sql10`count(*)` }).from(chatSessions);
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
var init_chat = __esm({
  "server/db/chat.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/customers.ts
import { eq as eq14 } from "drizzle-orm";
import { desc as desc14, sql as sql11 } from "drizzle-orm";
async function createCustomer(customer) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(customers).values(customer);
  return result;
}
async function getAllCustomers() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(customers).orderBy(desc14(customers.updatedAt));
}
async function getAllCustomersPaginated(page = 1, pageSize = 20) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const items = await db.select().from(customers).orderBy(desc14(customers.updatedAt)).limit(pageSize).offset(offset);
  const countResult = await db.select({ count: sql11`count(*)` }).from(customers);
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
async function getCustomerById(id) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(customers).where(eq14(customers.id, id)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function getCustomerByEmail(email) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(customers).where(eq14(customers.email, email)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function getCustomerByPhone(phone) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(customers).where(eq14(customers.phone, phone)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function updateCustomer(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(customers).set(data).where(eq14(customers.id, id));
}
async function deleteCustomer(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(customerActivities).where(eq14(customerActivities.customerId, id));
  return await db.delete(customers).where(eq14(customers.id, id));
}
async function getCustomersByStage(stage) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(customers).where(eq14(customers.stage, stage)).orderBy(desc14(customers.updatedAt));
}
async function createCustomerActivity(activity) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(customerActivities).values(activity);
}
async function getActivitiesByCustomerId(customerId) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(customerActivities).where(eq14(customerActivities.customerId, customerId)).orderBy(desc14(customerActivities.createdAt));
}
async function completeActivity(activityId) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(customerActivities).set({ isCompleted: 1 }).where(eq14(customerActivities.id, activityId));
}
async function getPendingFollowUps() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(customerActivities).where(eq14(customerActivities.type, "follow_up")).orderBy(customerActivities.dueDate);
}
async function getOverdueTasks() {
  const db = await getDb();
  if (!db) return [];
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1e3);
  return await db.select().from(customerActivities).where(
    sql11`${customerActivities.dueDate} IS NOT NULL AND ${customerActivities.dueDate} <= ${tomorrow} AND ${customerActivities.isCompleted} = 0`
  );
}
async function getCustomerPipelineStats() {
  const db = await getDb();
  if (!db) return { prospect: 0, active: 0, completed: 0, vip: 0, inactive: 0 };
  const all = await db.select().from(customers);
  return {
    prospect: all.filter((c) => c.stage === "prospect").length,
    active: all.filter((c) => c.stage === "active").length,
    completed: all.filter((c) => c.stage === "completed").length,
    vip: all.filter((c) => c.stage === "vip").length,
    inactive: all.filter((c) => c.stage === "inactive").length
  };
}
async function getCustomerTimeline(email, phone) {
  const db = await getDb();
  if (!db) return [];
  const timeline = [];
  const seenIds = /* @__PURE__ */ new Set();
  if (email) {
    const matchedLeads = await db.select().from(leads).where(eq14(leads.email, email));
    for (const lead of matchedLeads) {
      const key = `lead-${lead.id}`;
      if (!seenIds.has(key)) {
        seenIds.add(key);
        timeline.push({
          date: lead.createdAt,
          type: "lead",
          title: `Lead created (${lead.source})`,
          detail: lead.message ?? "",
          source: "leads"
        });
      }
    }
  }
  if (phone) {
    const phoneLeads = await db.select().from(leads).where(eq14(leads.phone, phone));
    for (const lead of phoneLeads) {
      const key = `lead-${lead.id}`;
      if (!seenIds.has(key)) {
        seenIds.add(key);
        timeline.push({
          date: lead.createdAt,
          type: "lead",
          title: `Lead created (${lead.source})`,
          detail: lead.message ?? "",
          source: "leads"
        });
      }
    }
  }
  if (email) {
    const matchedBookings = await db.select().from(bookings).where(eq14(bookings.contactEmail, email));
    for (const booking of matchedBookings) {
      const key = `booking-${booking.id}`;
      if (!seenIds.has(key)) {
        seenIds.add(key);
        timeline.push({
          date: booking.createdAt,
          type: "booking",
          title: `Booking #${booking.id} \u2014 ${booking.status}`,
          detail: `${booking.numberOfAdults} adults, ${booking.arrivalDate.toLocaleDateString()} - ${booking.departureDate.toLocaleDateString()}`,
          source: "bookings"
        });
      }
    }
  }
  if (phone) {
    const phoneBookings = await db.select().from(bookings).where(eq14(bookings.contactPhone, phone));
    for (const booking of phoneBookings) {
      const key = `booking-${booking.id}`;
      if (!seenIds.has(key)) {
        seenIds.add(key);
        timeline.push({
          date: booking.createdAt,
          type: "booking",
          title: `Booking #${booking.id} \u2014 ${booking.status}`,
          detail: `${booking.numberOfAdults} adults, ${booking.arrivalDate.toLocaleDateString()} - ${booking.departureDate.toLocaleDateString()}`,
          source: "bookings"
        });
      }
    }
  }
  if (email) {
    const matchedReviews = await db.select().from(reviews).where(eq14(reviews.email, email));
    for (const review of matchedReviews) {
      timeline.push({
        date: review.createdAt,
        type: "review",
        title: `Review \u2014 ${review.rating}/5 stars`,
        detail: review.text.substring(0, 100),
        source: "reviews"
      });
    }
  }
  timeline.sort((a, b) => b.date.getTime() - a.date.getTime());
  return timeline;
}
async function findOrCreateCustomer(data) {
  const db = await getDb();
  if (!db) return null;
  if (data.email) {
    const existing = await getCustomerByEmail(data.email);
    if (existing) return existing.id;
  }
  if (data.phone) {
    const existing = await getCustomerByPhone(data.phone);
    if (existing) return existing.id;
  }
  try {
    const result = await db.insert(customers).values({
      name: data.name,
      email: data.email ?? null,
      phone: data.phone ?? null,
      source: data.source ?? "website",
      stage: "prospect"
    });
    const insertId = result[0]?.insertId;
    return insertId ?? null;
  } catch {
    if (data.email) {
      const existing = await getCustomerByEmail(data.email);
      if (existing) return existing.id;
    }
    if (data.phone) {
      const existing = await getCustomerByPhone(data.phone);
      if (existing) return existing.id;
    }
    return null;
  }
}
var init_customers = __esm({
  "server/db/customers.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/audit.ts
import { eq as eq15, and as and7, gte, sql as sql12 } from "drizzle-orm";
async function logAdminAction(log) {
  const db = await getDb();
  if (!db) return;
  try {
    await db.insert(auditLogs).values(log);
  } catch (err) {
    console.error("[Audit] Failed to log action:", err);
  }
}
async function hasRecentAuditLog(input) {
  const db = await getDb();
  if (!db) return false;
  const resourceCondition = input.resourceId == null ? sql12`${auditLogs.resourceId} IS NULL` : eq15(auditLogs.resourceId, input.resourceId);
  const result = await db.select({ id: auditLogs.id }).from(auditLogs).where(
    and7(
      eq15(auditLogs.action, input.action),
      eq15(auditLogs.resourceType, input.resourceType),
      resourceCondition,
      gte(auditLogs.createdAt, input.since)
    )
  ).limit(1);
  return result.length > 0;
}
async function createScheduledEmail(record) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(scheduledEmails).values(record);
}
async function hasScheduledEmailBeenSent(type, targetId) {
  const db = await getDb();
  if (!db) return false;
  const result = await db.select().from(scheduledEmails).where(
    and7(
      eq15(scheduledEmails.type, type),
      eq15(scheduledEmails.targetId, targetId),
      eq15(scheduledEmails.status, "sent")
    )
  ).limit(1);
  return result.length > 0;
}
var init_audit = __esm({
  "server/db/audit.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/postTourReviewRequests.ts
import { and as and8, desc as desc15, eq as eq16, gte as gte2, lte as lte3, sql as sql13 } from "drizzle-orm";
async function getPostTourReviewRequestByBookingId(bookingId) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(postTourReviewRequests).where(eq16(postTourReviewRequests.bookingId, bookingId)).limit(1);
  return result[0] ?? null;
}
async function createPostTourReviewRequest(request) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const [result] = await db.insert(postTourReviewRequests).values(request).$returningId();
  return result.id;
}
async function getDuePostTourReviewRequests(limit = 25) {
  const db = await getDb();
  if (!db) return [];
  const now = /* @__PURE__ */ new Date();
  return await db.select().from(postTourReviewRequests).where(
    and8(
      eq16(postTourReviewRequests.status, "scheduled"),
      lte3(postTourReviewRequests.scheduledAt, now)
    )
  ).orderBy(postTourReviewRequests.scheduledAt).limit(limit);
}
async function getRecentPostTourReviewRequests(limit = 20) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(postTourReviewRequests).orderBy(desc15(postTourReviewRequests.updatedAt)).limit(limit);
}
async function markPostTourReviewRequestSent(requestId, whatsappMessageId, reviewUrl) {
  const db = await getDb();
  if (!db) return;
  await db.update(postTourReviewRequests).set({
    status: "sent",
    sentAt: /* @__PURE__ */ new Date(),
    whatsappMessageId,
    reviewUrl
  }).where(eq16(postTourReviewRequests.id, requestId));
}
async function markPostTourReviewRequestFailed(requestId) {
  const db = await getDb();
  if (!db) return;
  await db.update(postTourReviewRequests).set({ status: "failed" }).where(eq16(postTourReviewRequests.id, requestId));
}
async function markPostTourReviewOpenedByMessageId(whatsappMessageId) {
  const db = await getDb();
  if (!db) return;
  const rows = await db.select().from(postTourReviewRequests).where(eq16(postTourReviewRequests.whatsappMessageId, whatsappMessageId)).limit(1);
  const row = rows[0];
  if (!row) return;
  await db.update(postTourReviewRequests).set({
    openedAt: row.openedAt ?? /* @__PURE__ */ new Date(),
    status: row.status === "reviewed" || row.status === "clicked" ? row.status : "opened"
  }).where(eq16(postTourReviewRequests.id, row.id));
}
async function markPostTourReviewClicked(requestId) {
  const db = await getDb();
  if (!db) return;
  const rows = await db.select().from(postTourReviewRequests).where(eq16(postTourReviewRequests.id, requestId)).limit(1);
  const row = rows[0];
  if (!row) return;
  await db.update(postTourReviewRequests).set({
    clickedAt: row.clickedAt ?? /* @__PURE__ */ new Date(),
    status: row.status === "reviewed" ? "reviewed" : "clicked"
  }).where(eq16(postTourReviewRequests.id, row.id));
}
async function markPostTourReviewReviewed(input) {
  const db = await getDb();
  if (!db) return null;
  let row = null;
  if (input.requestId) {
    const rows = await db.select().from(postTourReviewRequests).where(eq16(postTourReviewRequests.id, input.requestId)).limit(1);
    row = rows[0] ?? null;
  }
  if (!row && input.bookingId) {
    row = await getPostTourReviewRequestByBookingId(input.bookingId);
  }
  if (!row) return null;
  const isLowRating = input.rating <= 4;
  const followUpUrl = `https://www.wiro4x4indochina.com/admin?tab=reviews&reviewRequestId=${row.id}`;
  await db.update(postTourReviewRequests).set({
    status: "reviewed",
    reviewedAt: row.reviewedAt ?? /* @__PURE__ */ new Date(),
    rating: input.rating,
    comments: input.comments,
    opsFollowUpUrl: isLowRating ? followUpUrl : row.opsFollowUpUrl,
    escalatedAt: isLowRating ? row.escalatedAt ?? /* @__PURE__ */ new Date() : row.escalatedAt
  }).where(eq16(postTourReviewRequests.id, row.id));
  return {
    id: row.id,
    bookingId: row.bookingId,
    isLowRating,
    followUpUrl
  };
}
async function getWeeklyPostTourReviewMetrics() {
  const db = await getDb();
  const now = /* @__PURE__ */ new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1e3);
  if (!db) {
    return {
      windowStart: weekAgo.toISOString(),
      windowEnd: now.toISOString(),
      volume: 0,
      completedTours: 0,
      reviewed: 0,
      completionRate: 0,
      lowRatingExceptions: 0
    };
  }
  const baseWhere = and8(
    eq16(bookings.status, "completed"),
    gte2(bookings.departureDate, weekAgo),
    lte3(bookings.departureDate, now)
  );
  const [completedRow] = await db.select({ count: sql13`count(*)` }).from(bookings).where(baseWhere);
  const joinWhere = and8(
    baseWhere,
    eq16(postTourReviewRequests.bookingId, bookings.id)
  );
  const [sentRow] = await db.select({ count: sql13`count(*)` }).from(postTourReviewRequests).innerJoin(bookings, eq16(postTourReviewRequests.bookingId, bookings.id)).where(and8(joinWhere, sql13`${postTourReviewRequests.sentAt} IS NOT NULL`));
  const [reviewedRow] = await db.select({ count: sql13`count(*)` }).from(postTourReviewRequests).innerJoin(bookings, eq16(postTourReviewRequests.bookingId, bookings.id)).where(
    and8(joinWhere, sql13`${postTourReviewRequests.reviewedAt} IS NOT NULL`)
  );
  const [lowRatingRow] = await db.select({ count: sql13`count(*)` }).from(postTourReviewRequests).innerJoin(bookings, eq16(postTourReviewRequests.bookingId, bookings.id)).where(
    and8(
      joinWhere,
      sql13`${postTourReviewRequests.reviewedAt} IS NOT NULL`,
      sql13`${postTourReviewRequests.rating} <= 4`
    )
  );
  const completedTours = Number(completedRow?.count ?? 0);
  const reviewed = Number(reviewedRow?.count ?? 0);
  return {
    windowStart: weekAgo.toISOString(),
    windowEnd: now.toISOString(),
    volume: Number(sentRow?.count ?? 0),
    completedTours,
    reviewed,
    completionRate: completedTours > 0 ? Math.round(reviewed / completedTours * 100) : 0,
    lowRatingExceptions: Number(lowRatingRow?.count ?? 0)
  };
}
var init_postTourReviewRequests = __esm({
  "server/db/postTourReviewRequests.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/settings.ts
import { eq as eq17 } from "drizzle-orm";
async function getSetting(key) {
  const db = await getDb();
  if (!db) return null;
  const [row] = await db.select().from(settings).where(eq17(settings.key, key));
  return row?.value ?? null;
}
async function getAllSettings() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(settings);
}
async function upsertSetting(key, value) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const existing = await getSetting(key);
  if (existing !== null) {
    await db.update(settings).set({ value }).where(eq17(settings.key, key));
  } else {
    await db.insert(settings).values({ key, value });
  }
}
async function deleteSetting(key) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(settings).where(eq17(settings.key, key));
}
var init_settings = __esm({
  "server/db/settings.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/stats.ts
import { eq as eq18, and as and9, sql as sql14, desc as desc16, gte as gte3 } from "drizzle-orm";
import { count } from "drizzle-orm";
async function getPublicStats() {
  const db = await getDb();
  if (!db) return { totalBookings: 0, totalReviews: 0, totalTours: 0 };
  const [bookingCount] = await db.select({ value: count() }).from(bookings).where(sql14`${bookings.status} IN ('confirmed', 'completed')`);
  const [reviewCount] = await db.select({ value: count() }).from(reviews).where(and9(eq18(reviews.isApproved, 1), gte3(reviews.rating, 4)));
  const [tourCount] = await db.select({ value: count() }).from(tours).where(eq18(tours.isActive, 1));
  return {
    totalBookings: bookingCount?.value ?? 0,
    totalReviews: reviewCount?.value ?? 0,
    totalTours: tourCount?.value ?? 0
  };
}
async function getRecentBookings(limit = 5) {
  const db = await getDb();
  if (!db) return [];
  const rows = await db.select({
    contactName: bookings.contactName,
    tourName: sql14`COALESCE(${bookings.suggestedDestinations}, 'Off-Road Adventure')`.as(
      "tourName"
    ),
    createdAt: bookings.createdAt
  }).from(bookings).where(sql14`${bookings.status} IN ('confirmed', 'completed')`).orderBy(desc16(bookings.createdAt)).limit(limit);
  return rows.map((r) => ({
    firstName: r.contactName.split(" ")[0],
    tourName: r.tourName,
    createdAt: r.createdAt
  }));
}
var init_stats = __esm({
  "server/db/stats.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/bookingDrafts.ts
import { eq as eq19 } from "drizzle-orm";
import { desc as desc17 } from "drizzle-orm";
async function createBookingDraft(data) {
  const db = await getDb();
  if (!db) return null;
  const [result] = await db.insert(bookingDrafts).values(data);
  return result.insertId;
}
async function getBookingDraftByToken(token) {
  const db = await getDb();
  if (!db) return null;
  const [draft] = await db.select().from(bookingDrafts).where(eq19(bookingDrafts.resumeToken, token)).limit(1);
  return draft ?? null;
}
async function listActiveBookingDrafts() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(bookingDrafts).where(eq19(bookingDrafts.status, "active")).orderBy(desc17(bookingDrafts.createdAt));
}
async function updateBookingDraftStatus(id, status, convertedToBookingId) {
  const db = await getDb();
  if (!db) return;
  await db.update(bookingDrafts).set({ status, ...convertedToBookingId ? { convertedToBookingId } : {} }).where(eq19(bookingDrafts.id, id));
}
var init_bookingDrafts = __esm({
  "server/db/bookingDrafts.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/accounting.ts
import { eq as eq20, desc as desc18, and as and10, gte as gte4, lte as lte4, sql as sql15 } from "drizzle-orm";
async function createInvoice(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(invoices).values(data);
}
async function getAllInvoicesPaginated(page = 1, pageSize = 20) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const items = await db.select().from(invoices).orderBy(desc18(invoices.issuedAt)).limit(pageSize).offset(offset);
  const countResult = await db.select({ count: sql15`count(*)` }).from(invoices);
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
async function getInvoiceById(id) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(invoices).where(eq20(invoices.id, id)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function updateInvoiceStatus(id, status, paymentDate, paymentMethod) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const updateData = { status };
  if (paymentDate) updateData.paymentDate = paymentDate;
  if (paymentMethod) updateData.paymentMethod = paymentMethod;
  return await db.update(invoices).set(updateData).where(eq20(invoices.id, id));
}
async function getNextInvoiceSequence(prefix, yearMonth) {
  const db = await getDb();
  if (!db) return 1;
  const pattern = `${prefix}-${yearMonth}-%`;
  const result = await db.select({ count: sql15`count(*)` }).from(invoices).where(sql15`${invoices.invoiceNumber} LIKE ${pattern}`);
  return Number(result[0]?.count ?? 0) + 1;
}
async function createAccountingEntry(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(accountingEntries).values(data);
}
async function getAccountingEntriesPaginated(page = 1, pageSize = 20, filters) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const conditions = [];
  if (filters?.accountCode) {
    conditions.push(eq20(accountingEntries.accountCode, filters.accountCode));
  }
  if (filters?.startDate) {
    conditions.push(gte4(accountingEntries.date, new Date(filters.startDate)));
  }
  if (filters?.endDate) {
    conditions.push(lte4(accountingEntries.date, new Date(filters.endDate)));
  }
  const whereClause = conditions.length > 0 ? and10(...conditions) : void 0;
  const itemsQuery = db.select().from(accountingEntries).orderBy(desc18(accountingEntries.date)).limit(pageSize).offset(offset);
  const countQuery = db.select({ count: sql15`count(*)` }).from(accountingEntries);
  const items = whereClause ? await itemsQuery.where(whereClause) : await itemsQuery;
  const countResult = whereClause ? await countQuery.where(whereClause) : await countQuery;
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
async function getTrialBalance() {
  const db = await getDb();
  if (!db) return [];
  const result = await db.select({
    accountCode: accountingEntries.accountCode,
    totalDebit: sql15`SUM(${accountingEntries.debit})`,
    totalCredit: sql15`SUM(${accountingEntries.credit})`
  }).from(accountingEntries).groupBy(accountingEntries.accountCode);
  return result;
}
async function createTaxFiling(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(taxFilings).values(data);
}
async function getAllTaxFilingsPaginated(page = 1, pageSize = 20) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const items = await db.select().from(taxFilings).orderBy(desc18(taxFilings.dueDate)).limit(pageSize).offset(offset);
  const countResult = await db.select({ count: sql15`count(*)` }).from(taxFilings);
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
async function updateTaxFilingStatus(id, status, filedAt) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const updateData = { status };
  if (filedAt) updateData.filedAt = filedAt;
  return await db.update(taxFilings).set(updateData).where(eq20(taxFilings.id, id));
}
async function getUpcomingFilings() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(taxFilings).where(
    and10(eq20(taxFilings.status, "pending"), gte4(taxFilings.dueDate, /* @__PURE__ */ new Date()))
  ).orderBy(taxFilings.dueDate);
}
var init_accounting = __esm({
  "server/db/accounting.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/inventory.ts
import { eq as eq21, desc as desc19, sql as sql16 } from "drizzle-orm";
async function createInventoryItem(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(inventory).values(data);
}
async function getAllInventoryPaginated(page = 1, pageSize = 20) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const items = await db.select().from(inventory).orderBy(desc19(inventory.createdAt)).limit(pageSize).offset(offset);
  const countResult = await db.select({ count: sql16`count(*)` }).from(inventory);
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
async function getInventoryById(id) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(inventory).where(eq21(inventory.id, id)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function updateInventoryItem(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(inventory).set(data).where(eq21(inventory.id, id));
}
async function deleteInventoryItem(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(inventory).where(eq21(inventory.id, id));
}
async function getInventoryNeedingMaintenance(withinDays = 7) {
  const db = await getDb();
  if (!db) return [];
  const cutoff = new Date(Date.now() + withinDays * 24 * 60 * 60 * 1e3);
  return await db.select().from(inventory).where(
    sql16`${inventory.nextMaintenanceDate} IS NOT NULL AND ${inventory.nextMaintenanceDate} <= ${cutoff} AND ${inventory.condition} != 'retired'`
  );
}
async function getInventorySummary() {
  const db = await getDb();
  if (!db) return [];
  const result = await db.select({
    category: inventory.category,
    count: sql16`COUNT(*)`,
    totalCurrentValue: sql16`SUM(${inventory.currentValue})`,
    totalPurchaseCost: sql16`SUM(${inventory.purchaseCost})`
  }).from(inventory).groupBy(inventory.category);
  return result;
}
var init_inventory = __esm({
  "server/db/inventory.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/availability.ts
import { eq as eq22, and as and11, gte as gte5, lte as lte5 } from "drizzle-orm";
async function getTourAvailabilityByRange(tourId, startDate, endDate) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(tourAvailability).where(
    and11(
      eq22(tourAvailability.tourId, tourId),
      gte5(tourAvailability.date, startDate),
      lte5(tourAvailability.date, endDate)
    )
  ).orderBy(tourAvailability.date);
}
async function upsertTourAvailability(tourId, date2, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const existing = await db.select().from(tourAvailability).where(
    and11(eq22(tourAvailability.tourId, tourId), eq22(tourAvailability.date, date2))
  ).limit(1);
  if (existing.length > 0) {
    return await db.update(tourAvailability).set(data).where(eq22(tourAvailability.id, existing[0].id));
  } else {
    return await db.insert(tourAvailability).values({
      tourId,
      date: date2,
      maxSlots: data.maxSlots ?? 10,
      bookedSlots: data.bookedSlots ?? 0,
      isBlocked: data.isBlocked ?? 0,
      notes: data.notes ?? null
    });
  }
}
async function bulkUpdateTourAvailability(tourId, dates, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const results = [];
  for (const date2 of dates) {
    const result = await upsertTourAvailability(tourId, date2, data);
    results.push(result);
  }
  return results;
}
var init_availability = __esm({
  "server/db/availability.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/tripPhotos.ts
import { eq as eq23, sql as sql17, desc as desc20 } from "drizzle-orm";
async function createTripPhotoAlbum(album) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(tripPhotoAlbums).values(album);
}
async function getTripPhotoAlbumsByBookingId(bookingId) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(tripPhotoAlbums).where(eq23(tripPhotoAlbums.bookingId, bookingId)).orderBy(desc20(tripPhotoAlbums.createdAt));
}
async function getTripPhotoAlbumByToken(token) {
  const db = await getDb();
  if (!db) return null;
  const results = await db.select().from(tripPhotoAlbums).where(eq23(tripPhotoAlbums.accessToken, token)).limit(1);
  return results[0] ?? null;
}
async function getTripPhotoAlbumById(id) {
  const db = await getDb();
  if (!db) return null;
  const results = await db.select().from(tripPhotoAlbums).where(eq23(tripPhotoAlbums.id, id)).limit(1);
  return results[0] ?? null;
}
async function getAllTripPhotoAlbums() {
  const db = await getDb();
  if (!db) return [];
  return await db.select({
    album: tripPhotoAlbums,
    bookingContactName: bookings.contactName,
    bookingContactEmail: bookings.contactEmail
  }).from(tripPhotoAlbums).leftJoin(bookings, eq23(tripPhotoAlbums.bookingId, bookings.id)).orderBy(desc20(tripPhotoAlbums.createdAt));
}
async function updateTripPhotoAlbum(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(tripPhotoAlbums).set(data).where(eq23(tripPhotoAlbums.id, id));
}
async function incrementAlbumViewCount(id) {
  const db = await getDb();
  if (!db) return;
  await db.update(tripPhotoAlbums).set({ viewCount: sql17`${tripPhotoAlbums.viewCount} + 1` }).where(eq23(tripPhotoAlbums.id, id));
}
async function deleteTripPhotoAlbum(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(tripPhotos).where(eq23(tripPhotos.albumId, id));
  return await db.delete(tripPhotoAlbums).where(eq23(tripPhotoAlbums.id, id));
}
async function createTripPhoto(photo) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(tripPhotos).values(photo);
}
async function getTripPhotosByAlbumId(albumId) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(tripPhotos).where(eq23(tripPhotos.albumId, albumId)).orderBy(tripPhotos.sortOrder, desc20(tripPhotos.createdAt));
}
async function deleteTripPhoto(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(tripPhotos).where(eq23(tripPhotos.id, id));
}
async function getTripPhotoById(id) {
  const db = await getDb();
  if (!db) return null;
  const results = await db.select().from(tripPhotos).where(eq23(tripPhotos.id, id)).limit(1);
  return results[0] ?? null;
}
async function getAlbumPhotoCount(albumId) {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: sql17`count(*)` }).from(tripPhotos).where(eq23(tripPhotos.albumId, albumId));
  return result[0]?.count ?? 0;
}
var init_tripPhotos = __esm({
  "server/db/tripPhotos.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/whatsapp.ts
import { eq as eq24, desc as desc21, sql as sql18, and as and12, gte as gte6 } from "drizzle-orm";
async function createWhatsAppMessage(msg) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const [result] = await db.insert(whatsappMessages).values(msg).$returningId();
  return result.id;
}
async function getAllWhatsAppMessagesPaginated(page = 1, pageSize = 20, phoneFilter) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const conditions = phoneFilter ? eq24(whatsappMessages.phoneNumber, phoneFilter) : void 0;
  const items = await db.select().from(whatsappMessages).where(conditions).orderBy(desc21(whatsappMessages.createdAt)).limit(pageSize).offset(offset);
  const countQuery = phoneFilter ? db.select({ count: sql18`count(*)` }).from(whatsappMessages).where(eq24(whatsappMessages.phoneNumber, phoneFilter)) : db.select({ count: sql18`count(*)` }).from(whatsappMessages);
  const countResult = await countQuery;
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
async function getWhatsAppMessageStats() {
  const db = await getDb();
  if (!db) {
    return {
      totalMessages: 0,
      incomingMessages: 0,
      outgoingMessages: 0,
      autoReplies: 0,
      uniqueContacts: 0,
      messagesToday: 0,
      autoRepliesToday: 0
    };
  }
  const todayStart = /* @__PURE__ */ new Date();
  todayStart.setHours(0, 0, 0, 0);
  const [totalResult] = await db.select({ count: sql18`count(*)` }).from(whatsappMessages);
  const [incomingResult] = await db.select({ count: sql18`count(*)` }).from(whatsappMessages).where(eq24(whatsappMessages.direction, "incoming"));
  const [outgoingResult] = await db.select({ count: sql18`count(*)` }).from(whatsappMessages).where(eq24(whatsappMessages.direction, "outgoing"));
  const [autoReplyResult] = await db.select({ count: sql18`count(*)` }).from(whatsappMessages).where(eq24(whatsappMessages.isAutoReply, 1));
  const [uniqueContactsResult] = await db.select({
    count: sql18`count(distinct ${whatsappMessages.phoneNumber})`
  }).from(whatsappMessages);
  const [todayResult] = await db.select({ count: sql18`count(*)` }).from(whatsappMessages).where(gte6(whatsappMessages.createdAt, todayStart));
  const [autoReplyTodayResult] = await db.select({ count: sql18`count(*)` }).from(whatsappMessages).where(
    and12(
      eq24(whatsappMessages.isAutoReply, 1),
      gte6(whatsappMessages.createdAt, todayStart)
    )
  );
  return {
    totalMessages: Number(totalResult?.count ?? 0),
    incomingMessages: Number(incomingResult?.count ?? 0),
    outgoingMessages: Number(outgoingResult?.count ?? 0),
    autoReplies: Number(autoReplyResult?.count ?? 0),
    uniqueContacts: Number(uniqueContactsResult?.count ?? 0),
    messagesToday: Number(todayResult?.count ?? 0),
    autoRepliesToday: Number(autoReplyTodayResult?.count ?? 0)
  };
}
async function getRecentFailedWhatsAppMessages(withinHours = 24) {
  const db = await getDb();
  if (!db) return [];
  const cutoff = new Date(Date.now() - withinHours * 60 * 60 * 1e3);
  return await db.select().from(whatsappMessages).where(
    and12(
      eq24(whatsappMessages.status, "failed"),
      gte6(whatsappMessages.createdAt, cutoff)
    )
  ).orderBy(desc21(whatsappMessages.createdAt)).limit(20);
}
async function updateWhatsAppMessageStatus(whatsappMessageId, status) {
  const db = await getDb();
  if (!db) return;
  await db.update(whatsappMessages).set({ status }).where(eq24(whatsappMessages.whatsappMessageId, whatsappMessageId));
}
var init_whatsapp = __esm({
  "server/db/whatsapp.ts"() {
    "use strict";
    init_connection();
    init_schema();
  }
});

// server/db/postTourReviewEvents.ts
import { and as and13, desc as desc22, eq as eq25 } from "drizzle-orm";
function isDuplicateKeyError(error) {
  const e = error;
  return e?.code === "ER_DUP_ENTRY" || e?.errno === 1062 || typeof e?.message === "string" && e.message.includes("Duplicate entry");
}
function normalizePhone(phone) {
  if (!phone) return null;
  const normalized = phone.replace(/[^0-9+]/g, "").trim();
  return normalized.length > 0 ? normalized : null;
}
function buildPostTourReviewDedupeKey(input) {
  const { state, bookingId, guestReference, externalMessageId } = input;
  if (externalMessageId) return `${state}:wa:${externalMessageId}`;
  if (state === "request_sent" && bookingId)
    return `${state}:booking:${bookingId}`;
  return `${state}:guest:${guestReference}`;
}
function buildGuestReference(input) {
  if (input.bookingId) return `booking:${input.bookingId}`;
  const phone = normalizePhone(input.phone);
  return phone ? `phone:${phone}` : "unknown";
}
async function createPostTourReviewEvent(event) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  try {
    const [result] = await db.insert(postTourReviewEvents).values(event).$returningId();
    return { created: true, id: result?.id ?? null };
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      return { created: false, id: null };
    }
    throw error;
  }
}
async function getLatestPostTourRequestEventByPhone(phone) {
  const db = await getDb();
  if (!db) return null;
  const normalizedPhone = normalizePhone(phone);
  if (!normalizedPhone) return null;
  const rows = await db.select().from(postTourReviewEvents).where(
    and13(
      eq25(postTourReviewEvents.channel, "whatsapp"),
      eq25(postTourReviewEvents.state, "request_sent"),
      eq25(postTourReviewEvents.guestPhone, normalizedPhone)
    )
  ).orderBy(desc22(postTourReviewEvents.createdAt)).limit(1);
  return rows[0] ?? null;
}
var init_postTourReviewEvents = __esm({
  "server/db/postTourReviewEvents.ts"() {
    "use strict";
    init_schema();
    init_connection();
  }
});

// server/db/analytics.ts
import { sql as sql19, eq as eq26, count as count2, sum, desc as desc23, gte as gte7, and as and14, asc } from "drizzle-orm";
async function getAnalyticsOverview() {
  const db = await getDb();
  if (!db)
    return {
      totalRevenue: 0,
      totalBookings: 0,
      bookingsThisMonth: 0,
      bookingsLastMonth: 0,
      totalLeads: 0,
      leadsThisMonth: 0,
      convertedLeads: 0,
      activeSubscribers: 0,
      avgRating: 0,
      totalReviews: 0
    };
  const now = /* @__PURE__ */ new Date();
  const firstOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const firstOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const [revenueRow] = await db.select({ total: sum(financialRecords.amount) }).from(financialRecords).where(eq26(financialRecords.type, "revenue"));
  const [totalBookingsRow] = await db.select({ value: count2() }).from(bookings);
  const [bookingsThisMonthRow] = await db.select({ value: count2() }).from(bookings).where(gte7(bookings.createdAt, firstOfThisMonth));
  const [bookingsLastMonthRow] = await db.select({ value: count2() }).from(bookings).where(
    and14(
      gte7(bookings.createdAt, firstOfLastMonth),
      sql19`${bookings.createdAt} < ${firstOfThisMonth}`
    )
  );
  const [totalLeadsRow] = await db.select({ value: count2() }).from(leads);
  const [leadsThisMonthRow] = await db.select({ value: count2() }).from(leads).where(gte7(leads.createdAt, firstOfThisMonth));
  const [convertedLeadsRow] = await db.select({ value: count2() }).from(leads).where(eq26(leads.status, "converted"));
  const [subsRow] = await db.select({ value: count2() }).from(subscribers).where(eq26(subscribers.isActive, 1));
  const [ratingRow] = await db.select({
    avg: sql19`COALESCE(AVG(${reviews.rating}), 0)`.as("avg"),
    total: count2()
  }).from(reviews).where(eq26(reviews.isApproved, 1));
  return {
    totalRevenue: Number(revenueRow?.total ?? 0),
    totalBookings: totalBookingsRow?.value ?? 0,
    bookingsThisMonth: bookingsThisMonthRow?.value ?? 0,
    bookingsLastMonth: bookingsLastMonthRow?.value ?? 0,
    totalLeads: totalLeadsRow?.value ?? 0,
    leadsThisMonth: leadsThisMonthRow?.value ?? 0,
    convertedLeads: convertedLeadsRow?.value ?? 0,
    activeSubscribers: subsRow?.value ?? 0,
    avgRating: Math.round((Number(ratingRow?.avg ?? 0) + Number.EPSILON) * 10) / 10,
    totalReviews: ratingRow?.total ?? 0
  };
}
async function getRevenueByMonth() {
  const db = await getDb();
  if (!db) return [];
  const twelveMonthsAgo = /* @__PURE__ */ new Date();
  twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 11);
  twelveMonthsAgo.setDate(1);
  twelveMonthsAgo.setHours(0, 0, 0, 0);
  const rows = await db.select({
    month: sql19`DATE_FORMAT(${financialRecords.createdAt}, '%Y-%m')`.as(
      "month"
    ),
    total: sum(financialRecords.amount)
  }).from(financialRecords).where(
    and14(
      eq26(financialRecords.type, "revenue"),
      gte7(financialRecords.createdAt, twelveMonthsAgo)
    )
  ).groupBy(sql19`DATE_FORMAT(${financialRecords.createdAt}, '%Y-%m')`).orderBy(sql19`month`);
  const result = [];
  const now = /* @__PURE__ */ new Date();
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const found = rows.find((r) => r.month === key);
    result.push({ month: key, total: Number(found?.total ?? 0) });
  }
  return result;
}
async function getBookingsByMonth() {
  const db = await getDb();
  if (!db) return [];
  const twelveMonthsAgo = /* @__PURE__ */ new Date();
  twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 11);
  twelveMonthsAgo.setDate(1);
  twelveMonthsAgo.setHours(0, 0, 0, 0);
  const rows = await db.select({
    month: sql19`DATE_FORMAT(${bookings.createdAt}, '%Y-%m')`.as(
      "month"
    ),
    total: count2()
  }).from(bookings).where(gte7(bookings.createdAt, twelveMonthsAgo)).groupBy(sql19`DATE_FORMAT(${bookings.createdAt}, '%Y-%m')`).orderBy(sql19`month`);
  const result = [];
  const now = /* @__PURE__ */ new Date();
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const found = rows.find((r) => r.month === key);
    result.push({ month: key, total: found?.total ?? 0 });
  }
  return result;
}
async function getLeadFunnel() {
  const db = await getDb();
  if (!db) return { new: 0, contacted: 0, quoted: 0, converted: 0, lost: 0 };
  const rows = await db.select({
    status: leads.status,
    total: count2()
  }).from(leads).groupBy(leads.status);
  const funnel = {
    new: 0,
    contacted: 0,
    quoted: 0,
    converted: 0,
    lost: 0
  };
  for (const row of rows) {
    if (row.status in funnel) {
      funnel[row.status] = row.total;
    }
  }
  return funnel;
}
function percentage(numerator, denominator) {
  if (denominator === 0) return 0;
  return Math.round(numerator / denominator * 1e3) / 10;
}
function attributionMetricSelection() {
  return {
    leads: count2(),
    confirmed: sql19`SUM(CASE WHEN ${leads.status} = 'converted' THEN 1 ELSE 0 END)`.as(
      "confirmed"
    ),
    completed: sql19`SUM(CASE WHEN ${leads.completedAt} IS NOT NULL OR ${bookings.status} = 'completed' THEN 1 ELSE 0 END)`.as(
      "completed"
    ),
    estimatedConfirmedValueThb: sql19`COALESCE(SUM(CASE WHEN ${leads.status} = 'converted' THEN COALESCE(${leads.estimatedValueThb}, 0) ELSE 0 END), 0)`.as(
      "estimatedConfirmedValueThb"
    )
  };
}
function buildAttributionQueries(db) {
  const normalizedSourceCode = sql19`COALESCE(NULLIF(TRIM(${leads.sourceCode}), ''), 'Unknown')`;
  const normalizedSourceChannel = sql19`COALESCE(NULLIF(TRIM(${leads.sourceChannel}), ''), 'Unknown')`;
  const sourceCode = normalizedSourceCode.as("normalized_source_code");
  const sourceChannel = normalizedSourceChannel.as("normalized_source_channel");
  const sourceQuery = db.select({
    sourceCode,
    sourceChannel,
    ...attributionMetricSelection()
  }).from(leads).leftJoin(bookings, eq26(leads.convertedToBookingId, bookings.id)).groupBy(normalizedSourceCode, normalizedSourceChannel).orderBy(
    desc23(count2()),
    asc(normalizedSourceCode),
    asc(normalizedSourceChannel)
  ).limit(100);
  const summaryQuery = db.select(attributionMetricSelection()).from(leads).leftJoin(bookings, eq26(leads.convertedToBookingId, bookings.id));
  const lossReason = sql19`COALESCE(NULLIF(TRIM(${leads.lostReason}), ''), 'Unknown')`.as(
    "reason"
  );
  const lossQuery = db.select({
    reason: lossReason,
    count: count2()
  }).from(leads).where(eq26(leads.status, "lost")).groupBy(lossReason).orderBy(desc23(count2()), asc(lossReason)).limit(50);
  const funnelQuery = db.select({
    status: leads.status,
    count: count2()
  }).from(leads).groupBy(leads.status).orderBy(asc(leads.status));
  return { sourceQuery, summaryQuery, lossQuery, funnelQuery };
}
async function getAttributionAnalytics() {
  const db = await getDb();
  if (!db) {
    return {
      summary: {
        leads: 0,
        confirmed: 0,
        completed: 0,
        leadToConfirmedRate: 0,
        confirmedToCompletedRate: 0,
        estimatedConfirmedValueThb: 0
      },
      sources: [],
      lossReasons: [],
      funnel: { ...EMPTY_FUNNEL }
    };
  }
  const { sourceQuery, summaryQuery, lossQuery, funnelQuery } = buildAttributionQueries(db);
  const [sourceRows, summaryRows, lossRows, funnelRows] = await Promise.all([
    sourceQuery,
    summaryQuery,
    lossQuery,
    funnelQuery
  ]);
  const sources = sourceRows.map((row) => {
    const leadCount = Number(row.leads ?? 0);
    const confirmed = Number(row.confirmed ?? 0);
    const completed = Number(row.completed ?? 0);
    return {
      sourceCode: row.sourceCode || "Unknown",
      sourceChannel: row.sourceChannel || "Unknown",
      leads: leadCount,
      confirmed,
      completed,
      leadToConfirmedRate: percentage(confirmed, leadCount),
      confirmedToCompletedRate: percentage(completed, confirmed),
      estimatedConfirmedValueThb: Number(row.estimatedConfirmedValueThb ?? 0)
    };
  }).sort(
    (a, b) => b.leads - a.leads || a.sourceCode.localeCompare(b.sourceCode) || a.sourceChannel.localeCompare(b.sourceChannel)
  );
  const lossReasons = lossRows.map((row) => ({
    reason: row.reason || "Unknown",
    count: Number(row.count ?? 0)
  })).sort((a, b) => b.count - a.count || a.reason.localeCompare(b.reason));
  const funnel = { ...EMPTY_FUNNEL };
  for (const row of funnelRows) {
    if (row.status in funnel) {
      funnel[row.status] = Number(row.count ?? 0);
    }
  }
  const summaryRow = summaryRows[0];
  const totals = {
    leads: Number(summaryRow?.leads ?? 0),
    confirmed: Number(summaryRow?.confirmed ?? 0),
    completed: Number(summaryRow?.completed ?? 0),
    estimatedConfirmedValueThb: Number(
      summaryRow?.estimatedConfirmedValueThb ?? 0
    )
  };
  return {
    summary: {
      ...totals,
      leadToConfirmedRate: percentage(totals.confirmed, totals.leads),
      confirmedToCompletedRate: percentage(totals.completed, totals.confirmed)
    },
    sources,
    lossReasons,
    funnel
  };
}
async function getTopTours(limit = 5) {
  const db = await getDb();
  if (!db) return [];
  const rows = await db.select({
    tourName: sql19`COALESCE(${bookings.suggestedDestinations}, 'General Tour')`.as(
      "tourName"
    ),
    bookingCount: count2(),
    revenue: sql19`COALESCE(SUM(${bookings.totalPrice}), 0)`.as(
      "revenue"
    )
  }).from(bookings).groupBy(sql19`tourName`).orderBy(desc23(count2())).limit(limit);
  return rows.map((r) => ({
    tourName: r.tourName,
    bookingCount: r.bookingCount,
    revenue: Number(r.revenue)
  }));
}
async function getRecentActivity(limit = 10) {
  const db = await getDb();
  if (!db) return [];
  const recentBookings = await db.select({
    id: bookings.id,
    name: bookings.contactName,
    type: sql19`'booking'`.as("type"),
    status: bookings.status,
    createdAt: bookings.createdAt
  }).from(bookings).orderBy(desc23(bookings.createdAt)).limit(limit);
  const recentLeads = await db.select({
    id: leads.id,
    name: leads.name,
    type: sql19`'lead'`.as("type"),
    status: leads.status,
    createdAt: leads.createdAt
  }).from(leads).orderBy(desc23(leads.createdAt)).limit(limit);
  const combined = [...recentBookings, ...recentLeads].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ).slice(0, limit);
  return combined;
}
var EMPTY_FUNNEL;
var init_analytics = __esm({
  "server/db/analytics.ts"() {
    "use strict";
    init_connection();
    init_schema();
    EMPTY_FUNNEL = {
      new: 0,
      contacted: 0,
      quoted: 0,
      converted: 0,
      lost: 0
    };
  }
});

// server/db/pagination.ts
import { sql as sql20 } from "drizzle-orm";
async function paginatedQuery(table, orderBy, page = 1, pageSize = 20) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };
  const offset = (page - 1) * pageSize;
  const orderByArr = Array.isArray(orderBy) ? orderBy : [orderBy];
  const items = await db.select().from(table).orderBy(...orderByArr).limit(pageSize).offset(offset);
  const countResult = await db.select({ count: sql20`count(*)` }).from(table);
  const total = Number(countResult[0]?.count ?? 0);
  return { items, total };
}
var init_pagination = __esm({
  "server/db/pagination.ts"() {
    "use strict";
    init_connection();
  }
});

// server/db/index.ts
var db_exports = {};
__export(db_exports, {
  addChatMessage: () => addChatMessage,
  buildGuestReference: () => buildGuestReference,
  buildPostTourReviewDedupeKey: () => buildPostTourReviewDedupeKey,
  bulkApproveReviews: () => bulkApproveReviews,
  bulkDeleteBookings: () => bulkDeleteBookings,
  bulkDeleteLeads: () => bulkDeleteLeads,
  bulkDeleteReviews: () => bulkDeleteReviews,
  bulkUpdateTourAvailability: () => bulkUpdateTourAvailability,
  closeChatSession: () => closeChatSession,
  completeActivity: () => completeActivity,
  createAccountingEntry: () => createAccountingEntry,
  createAgent: () => createAgent,
  createBlogPost: () => createBlogPost,
  createBooking: () => createBooking,
  createBookingDraft: () => createBookingDraft,
  createChatSession: () => createChatSession,
  createCustomer: () => createCustomer,
  createCustomerActivity: () => createCustomerActivity,
  createFinancialRecord: () => createFinancialRecord,
  createGalleryPhoto: () => createGalleryPhoto,
  createInventoryItem: () => createInventoryItem,
  createInvoice: () => createInvoice,
  createLead: () => createLead,
  createPayment: () => createPayment,
  createPostTourReviewEvent: () => createPostTourReviewEvent,
  createPostTourReviewRequest: () => createPostTourReviewRequest,
  createReview: () => createReview,
  createScheduledEmail: () => createScheduledEmail,
  createSubscriber: () => createSubscriber,
  createTaxFiling: () => createTaxFiling,
  createTour: () => createTour,
  createTourPackage: () => createTourPackage,
  createTripPhoto: () => createTripPhoto,
  createTripPhotoAlbum: () => createTripPhotoAlbum,
  createUser: () => createUser,
  createWhatsAppMessage: () => createWhatsAppMessage,
  deactivateSubscriber: () => deactivateSubscriber,
  deleteAgent: () => deleteAgent,
  deleteBlogPost: () => deleteBlogPost,
  deleteBooking: () => deleteBooking,
  deleteCustomer: () => deleteCustomer,
  deleteFinancialRecord: () => deleteFinancialRecord,
  deleteGalleryPhoto: () => deleteGalleryPhoto,
  deleteInventoryItem: () => deleteInventoryItem,
  deleteLead: () => deleteLead,
  deleteReview: () => deleteReview,
  deleteSetting: () => deleteSetting,
  deleteTour: () => deleteTour,
  deleteTourPackage: () => deleteTourPackage,
  deleteTripPhoto: () => deleteTripPhoto,
  deleteTripPhotoAlbum: () => deleteTripPhotoAlbum,
  findOrCreateCustomer: () => findOrCreateCustomer,
  generateDefaultFinancialRecords: () => generateDefaultFinancialRecords,
  getAbandonedLeads: () => getAbandonedLeads,
  getAccountingEntriesPaginated: () => getAccountingEntriesPaginated,
  getActivitiesByCustomerId: () => getActivitiesByCustomerId,
  getAgentBookingsInDateRange: () => getAgentBookingsInDateRange,
  getAgentById: () => getAgentById,
  getAgentPerformanceStats: () => getAgentPerformanceStats,
  getAlbumByBookingId: () => getAlbumByBookingId,
  getAlbumPhotoCount: () => getAlbumPhotoCount,
  getAllActiveSubscribers: () => getAllActiveSubscribers,
  getAllActiveTours: () => getAllActiveTours,
  getAllAdminUsers: () => getAllAdminUsers,
  getAllAgents: () => getAllAgents,
  getAllBlogPosts: () => getAllBlogPosts,
  getAllBlogPostsPaginated: () => getAllBlogPostsPaginated,
  getAllBookings: () => getAllBookings,
  getAllBookingsPaginated: () => getAllBookingsPaginated,
  getAllChatSessionsPaginated: () => getAllChatSessionsPaginated,
  getAllCustomers: () => getAllCustomers,
  getAllCustomersPaginated: () => getAllCustomersPaginated,
  getAllFinancialRecords: () => getAllFinancialRecords,
  getAllFinancialRecordsPaginated: () => getAllFinancialRecordsPaginated,
  getAllGalleryPhotos: () => getAllGalleryPhotos,
  getAllGalleryPhotosPaginated: () => getAllGalleryPhotosPaginated,
  getAllInventoryPaginated: () => getAllInventoryPaginated,
  getAllInvoicesPaginated: () => getAllInvoicesPaginated,
  getAllLeads: () => getAllLeads,
  getAllLeadsPaginated: () => getAllLeadsPaginated,
  getAllLeadsPaginatedByScore: () => getAllLeadsPaginatedByScore,
  getAllPayments: () => getAllPayments,
  getAllPendingPayments: () => getAllPendingPayments,
  getAllPublishedBlogPosts: () => getAllPublishedBlogPosts,
  getAllPublishedPhotos: () => getAllPublishedPhotos,
  getAllReviews: () => getAllReviews,
  getAllReviewsPaginated: () => getAllReviewsPaginated,
  getAllSettings: () => getAllSettings,
  getAllSubscribers: () => getAllSubscribers,
  getAllTaxFilingsPaginated: () => getAllTaxFilingsPaginated,
  getAllTourPackages: () => getAllTourPackages,
  getAllTours: () => getAllTours,
  getAllToursPaginated: () => getAllToursPaginated,
  getAllTripPhotoAlbums: () => getAllTripPhotoAlbums,
  getAllWhatsAppMessagesPaginated: () => getAllWhatsAppMessagesPaginated,
  getAnalyticsOverview: () => getAnalyticsOverview,
  getApprovedReviews: () => getApprovedReviews,
  getBlogPostById: () => getBlogPostById,
  getBlogPostBySlug: () => getBlogPostBySlug,
  getBookingById: () => getBookingById,
  getBookingDraftByToken: () => getBookingDraftByToken,
  getBookingTotalPaid: () => getBookingTotalPaid,
  getBookingsByAgentId: () => getBookingsByAgentId,
  getBookingsByMonth: () => getBookingsByMonth,
  getBookingsNeedingFeedback: () => getBookingsNeedingFeedback,
  getBookingsNeedingReminder: () => getBookingsNeedingReminder,
  getChatMessagesBySessionId: () => getChatMessagesBySessionId,
  getChatSessionByVisitorId: () => getChatSessionByVisitorId,
  getColdContactedLeads: () => getColdContactedLeads,
  getCustomerByEmail: () => getCustomerByEmail,
  getCustomerById: () => getCustomerById,
  getCustomerByPhone: () => getCustomerByPhone,
  getCustomerPipelineStats: () => getCustomerPipelineStats,
  getCustomerTimeline: () => getCustomerTimeline,
  getCustomersByStage: () => getCustomersByStage,
  getDb: () => getDb,
  getDuePostTourReviewRequests: () => getDuePostTourReviewRequests,
  getEligiblePostTourBookings: () => getEligiblePostTourBookings,
  getEligiblePostTourCount: () => getEligiblePostTourCount,
  getFeaturedPhotos: () => getFeaturedPhotos,
  getFinancialRecordsByBookingId: () => getFinancialRecordsByBookingId,
  getFinancialStats: () => getFinancialStats,
  getFinancialStatsByAgent: () => getFinancialStatsByAgent,
  getFinancialStatsByTour: () => getFinancialStatsByTour,
  getInventoryById: () => getInventoryById,
  getInventoryNeedingMaintenance: () => getInventoryNeedingMaintenance,
  getInventorySummary: () => getInventorySummary,
  getInvoiceById: () => getInvoiceById,
  getLatestPostTourRequestEventByPhone: () => getLatestPostTourRequestEventByPhone,
  getLeadById: () => getLeadById,
  getLeadFunnel: () => getLeadFunnel,
  getLeadSlaBreaches: () => getLeadSlaBreaches,
  getLeadsByScore: () => getLeadsByScore,
  getNewLeadCount: () => getNewLeadCount,
  getNextInvoiceSequence: () => getNextInvoiceSequence,
  getOverdueTasks: () => getOverdueTasks,
  getPaymentById: () => getPaymentById,
  getPaymentBySessionId: () => getPaymentBySessionId,
  getPaymentStats: () => getPaymentStats,
  getPaymentsByBookingId: () => getPaymentsByBookingId,
  getPendingBookingCount: () => getPendingBookingCount,
  getPendingFollowUps: () => getPendingFollowUps,
  getPendingReviewCount: () => getPendingReviewCount,
  getPostTourReviewRequestByBookingId: () => getPostTourReviewRequestByBookingId,
  getPublicStats: () => getPublicStats,
  getPublishedBlogPostBySlug: () => getPublishedBlogPostBySlug,
  getPublishedPhotosPaginated: () => getPublishedPhotosPaginated,
  getPublishedTourPackages: () => getPublishedTourPackages,
  getRecentActivity: () => getRecentActivity,
  getRecentBookings: () => getRecentBookings,
  getRecentFailedWhatsAppMessages: () => getRecentFailedWhatsAppMessages,
  getRevenueByMonth: () => getRevenueByMonth,
  getReviewById: () => getReviewById,
  getReviewStats: () => getReviewStats,
  getSetting: () => getSetting,
  getStaleNewLeads: () => getStaleNewLeads,
  getSubscriberByEmail: () => getSubscriberByEmail,
  getTopTours: () => getTopTours,
  getTourAvailabilityByRange: () => getTourAvailabilityByRange,
  getTourById: () => getTourById,
  getTourBySlug: () => getTourBySlug,
  getTourPackageBySlug: () => getTourPackageBySlug,
  getTrialBalance: () => getTrialBalance,
  getTripPhotoAlbumById: () => getTripPhotoAlbumById,
  getTripPhotoAlbumByToken: () => getTripPhotoAlbumByToken,
  getTripPhotoAlbumsByBookingId: () => getTripPhotoAlbumsByBookingId,
  getTripPhotoById: () => getTripPhotoById,
  getTripPhotosByAlbumId: () => getTripPhotosByAlbumId,
  getUpcomingFilings: () => getUpcomingFilings,
  getUpcomingTourCount: () => getUpcomingTourCount,
  getUserByEmail: () => getUserByEmail,
  getUserById: () => getUserById,
  getWeeklyPostTourReviewMetrics: () => getWeeklyPostTourReviewMetrics,
  getWhatsAppMessageStats: () => getWhatsAppMessageStats,
  hasRecentAuditLog: () => hasRecentAuditLog,
  hasScheduledEmailBeenSent: () => hasScheduledEmailBeenSent,
  incrementAlbumViewCount: () => incrementAlbumViewCount,
  listActiveBookingDrafts: () => listActiveBookingDrafts,
  logAdminAction: () => logAdminAction,
  markFeedbackSent: () => markFeedbackSent,
  markPostTourEmailSent: () => markPostTourEmailSent,
  markPostTourReviewClicked: () => markPostTourReviewClicked,
  markPostTourReviewOpenedByMessageId: () => markPostTourReviewOpenedByMessageId,
  markPostTourReviewRequestFailed: () => markPostTourReviewRequestFailed,
  markPostTourReviewRequestSent: () => markPostTourReviewRequestSent,
  markPostTourReviewReviewed: () => markPostTourReviewReviewed,
  markRecoveryEmailSent: () => markRecoveryEmailSent,
  markReminderSent: () => markReminderSent,
  paginatedQuery: () => paginatedQuery,
  removeAdminAccess: () => removeAdminAccess,
  updateAgent: () => updateAgent,
  updateBlogPost: () => updateBlogPost,
  updateBooking: () => updateBooking,
  updateBookingDraftStatus: () => updateBookingDraftStatus,
  updateChatSessionBookingContext: () => updateChatSessionBookingContext,
  updateChatSessionMode: () => updateChatSessionMode,
  updateChatSessionSummary: () => updateChatSessionSummary,
  updateCustomer: () => updateCustomer,
  updateFinancialRecord: () => updateFinancialRecord,
  updateGalleryPhoto: () => updateGalleryPhoto,
  updateInventoryItem: () => updateInventoryItem,
  updateInvoiceStatus: () => updateInvoiceStatus,
  updateLastSignedIn: () => updateLastSignedIn,
  updateLead: () => updateLead,
  updateLeadScore: () => updateLeadScore,
  updatePayment: () => updatePayment,
  updateReview: () => updateReview,
  updateTaxFilingStatus: () => updateTaxFilingStatus,
  updateTour: () => updateTour,
  updateTourPackage: () => updateTourPackage,
  updateTripPhotoAlbum: () => updateTripPhotoAlbum,
  updateUserPassword: () => updateUserPassword,
  updateUserRole: () => updateUserRole,
  updateWhatsAppMessageStatus: () => updateWhatsAppMessageStatus,
  upsertSetting: () => upsertSetting,
  upsertTourAvailability: () => upsertTourAvailability
});
var init_db = __esm({
  "server/db/index.ts"() {
    "use strict";
    init_connection();
    init_users();
    init_bookings();
    init_agents();
    init_leads();
    init_financial();
    init_gallery();
    init_reviews();
    init_payments();
    init_tours();
    init_packages();
    init_blog();
    init_subscribers();
    init_chat();
    init_customers();
    init_audit();
    init_postTourReviewRequests();
    init_settings();
    init_stats();
    init_bookingDrafts();
    init_accounting();
    init_inventory();
    init_availability();
    init_tripPhotos();
    init_whatsapp();
    init_postTourReviewEvents();
    init_analytics();
    init_pagination();
  }
});

// server/_core/ownerContacts.ts
var OWNER_WHATSAPP_RECIPIENTS;
var init_ownerContacts = __esm({
  "server/_core/ownerContacts.ts"() {
    "use strict";
    init_const();
    OWNER_WHATSAPP_RECIPIENTS = [
      COMPANY_WHATSAPP,
      "66929894495"
    ];
  }
});

// server/_core/notification.ts
import { TRPCError } from "@trpc/server";
async function notifyOwner(payload) {
  const { title, content } = payload;
  if (!title?.trim() || !content?.trim()) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification title and content are required."
    });
  }
  if (!isWhatsAppConfigured()) {
    console.warn(
      "[Notification] WhatsApp owner alerts unavailable: configure WHATSAPP_API_TOKEN and WHATSAPP_PHONE_NUMBER_ID. Inquiries remain in the admin inbox."
    );
    return false;
  }
  try {
    const text2 = [`WIRO 4x4: ${title.trim()}`, "", content.trim()].join("\n");
    const characters = Array.from(text2);
    const chunks = [];
    for (let offset = 0; offset < characters.length; offset += 4e3) {
      chunks.push(characters.slice(offset, offset + 4e3).join(""));
    }
    let allAccepted = true;
    for (const recipient of OWNER_WHATSAPP_RECIPIENTS) {
      for (const chunk of chunks) {
        const messageId = await sendWhatsAppMessage(`+${recipient}`, chunk);
        if (!messageId) {
          allAccepted = false;
          console.warn(
            `[Notification] WhatsApp owner alert not accepted for contact ending ${recipient.slice(-4)}. Check the admin inbox and sender/recipient configuration.`
          );
        }
      }
    }
    return allAccepted;
  } catch (error) {
    console.error("[Notification] WhatsApp owner alert failed:", error);
    return false;
  }
}
var init_notification = __esm({
  "server/_core/notification.ts"() {
    "use strict";
    init_ownerContacts();
    init_whatsappService();
  }
});

// server/eliNotify.ts
var eliNotify_exports = {};
__export(eliNotify_exports, {
  notifyBookingConfirmed: () => notifyBookingConfirmed,
  notifyBookingReminder: () => notifyBookingReminder,
  notifyChatMessage: () => notifyChatMessage,
  notifyCompetitorReport: () => notifyCompetitorReport,
  notifyLowRatingReviewEscalation: () => notifyLowRatingReviewEscalation,
  notifyNewLead: () => notifyNewLead,
  notifyNewReview: () => notifyNewReview,
  notifyUpsellSent: () => notifyUpsellSent,
  notifyWhatsAppMessage: () => notifyWhatsAppMessage,
  sendDailyBrief: () => sendDailyBrief
});
async function sendOwnerAlert(content) {
  return notifyOwner({ title: "WIRO event", content });
}
async function notifyNewLead(lead) {
  const tours2 = lead.interestedTours ? `
\u{1F5FA}\uFE0F Tour: ${lead.interestedTours}` : "";
  const phone = lead.phone ? `
\u{1F4F1} Phone: ${lead.phone}` : "";
  const msg = lead.message ? `
\u{1F4AC} "${lead.message}"` : "";
  const src = lead.source ? ` (via ${lead.source})` : "";
  return await sendOwnerAlert(
    `\u{1F514} *New Inquiry!*${src}

\u{1F464} *${lead.name}*
\u{1F4E7} ${lead.email}${phone}${tours2}${msg}

\u26A1 Reply now: https://wiro4x4indochina.com/admin`
  );
}
async function notifyBookingConfirmed(booking) {
  return await sendOwnerAlert(
    `\u2705 *Booking Confirmed!*

\u{1F464} ${booking.name}
\u{1F5FA}\uFE0F ${booking.tourName ?? "Tour"}
\u{1F4C5} ${booking.date ?? "TBD"}
\u{1F465} ${booking.pax ?? "?"} pax
` + (booking.totalAmount ? `\u{1F4B0} \u0E3F${booking.totalAmount.toLocaleString()}
` : "") + `
\u{1F4CB} View: https://wiro4x4indochina.com/admin`
  );
}
async function notifyChatMessage(msg) {
  const intent = msg.userMessage.toLowerCase();
  const isBooking = [
    "book",
    "price",
    "cost",
    "available",
    "reserve",
    "tour",
    "\u0E23\u0E32\u0E04\u0E32",
    "\u0E08\u0E2D\u0E07",
    "\u0E27\u0E48\u0E32\u0E07",
    "\u05DB\u05DE\u05D4",
    "\u05DC\u05D4\u05D6\u05DE\u05D9\u05DF",
    "\u05D6\u05DE\u05D9\u05DF"
  ].some((k) => intent.includes(k));
  if (!isBooking) return false;
  return await sendOwnerAlert(
    `\u{1F4AC} *Chat \u2014 Booking Intent*

\u{1F310} Language: ${msg.language ?? "EN"}
\u{1F4AD} "${msg.userMessage.slice(0, 120)}"

\u{1F440} Live chat: https://wiro4x4indochina.com/admin`
  );
}
async function notifyNewReview(review) {
  const stars = "\u2B50".repeat(Math.min(review.rating, 5));
  return await sendOwnerAlert(
    `${stars} *New Review \u2014 ${review.platform ?? "Google"}*

\u{1F464} ${review.author}
${review.text ? `\u{1F4AC} "${review.text.slice(0, 100)}"` : ""}

Reply: https://wiro4x4indochina.com/admin`
  );
}
async function notifyLowRatingReviewEscalation(input) {
  return await sendOwnerAlert(
    `\u{1F6A8} *Low Rating Review Escalation*

\u{1F3AB} Booking #${input.bookingId}
\u{1F9FE} Request #${input.reviewRequestId}
\u{1F464} ${input.reviewerName}
\u2B50 Rating: ${input.rating}/5
\u{1F4AC} "${input.text.slice(0, 220)}"

\u{1F517} Follow-up: ${input.followUpUrl}`
  );
}
async function notifyBookingReminder(wa) {
  const time = new Date(wa.reminderTime).toLocaleString("en-GB", {
    timeZone: "Asia/Bangkok",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  });
  return await sendOwnerAlert(
    `\u23F0 *Pre-Tour Reminder \u2014 Departure in ~24h*

\u{1F3AB} Booking #${wa.bookingId}
\u{1F550} Reminder time: ${time} BKK

\u{1F4CB} Action: Confirm vehicle, guide & guest readiness
\u{1F517} https://wiro4x4indochina.com/admin`
  );
}
async function notifyUpsellSent(wa) {
  const emailLine = wa.customerEmail ? `
\u{1F4E7} ${wa.customerEmail}` : "";
  return await sendOwnerAlert(
    `\u{1F4E7} *Post-Tour Upsell Sent*

\u{1F3AB} Booking #${wa.bookingId}
\u{1F464} ${wa.customerName}${emailLine}

\u2705 Upsell email delivered 3 days after completion`
  );
}
async function notifyCompetitorReport(report) {
  return await sendOwnerAlert(
    `\u{1F3C1} *Competitor Monitor*

${report.slice(0, 4e3)}`
  );
}
async function notifyWhatsAppMessage(wa) {
  const langLabel = {
    he: "\u{1F1EE}\u{1F1F1} Hebrew",
    en: "\u{1F1EC}\u{1F1E7} English",
    th: "\u{1F1F9}\u{1F1ED} Thai"
  };
  const displayName = wa.name ? `${wa.name} (+${wa.phoneNumber})` : `+${wa.phoneNumber}`;
  return await sendOwnerAlert(
    `\u{1F4F1} *WhatsApp from* ${displayName}
\u{1F310} Language: ${langLabel[wa.language] ?? wa.language}

\u{1F4AC} "${wa.message}"

\u{1F4DD} *Draft reply:*
${wa.draftReply}

\u2705 Send: https://wiro4x4indochina.com/admin/whatsapp`
  );
}
async function sendDailyBrief(stats) {
  const today = (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Asia/Bangkok"
  });
  return await sendOwnerAlert(
    `\u2600\uFE0F *Good morning, Mek!*
\u{1F4C5} ${today}

\u{1F4CB} Pending inquiries: *${stats.pendingLeads}*
\u{1F3AB} Bookings this month: *${stats.bookingsThisMonth}*
\u{1F4B0} Revenue MTD: *\u0E3F${stats.revenue.toLocaleString()}*
` + (stats.weather ? `\u{1F324}\uFE0F ${stats.weather}
` : "") + `
${stats.pendingLeads > 0 ? `\u26A0\uFE0F *${stats.pendingLeads} inquiry(s) waiting!*` : "\u2705 All caught up!"}

\u{1F5A5}\uFE0F Dashboard: https://monitoring-dashboard-iota.vercel.app`
  );
}
var init_eliNotify = __esm({
  "server/eliNotify.ts"() {
    "use strict";
    init_notification();
  }
});

// server/postTourReviewService.ts
var postTourReviewService_exports = {};
__export(postTourReviewService_exports, {
  getConfiguredPostTourReviewDelayMinutes: () => getConfiguredPostTourReviewDelayMinutes,
  getPostTourReviewEntry: () => getPostTourReviewEntry,
  getRecentPostTourReviewEntries: () => getRecentPostTourReviewEntries,
  getWeeklyPostTourReviewMetric: () => getWeeklyPostTourReviewMetric,
  handlePostTourReviewReply: () => handlePostTourReviewReply,
  processDuePostTourReviewRequests: () => processDuePostTourReviewRequests,
  processPendingPostTourReviewRequests: () => processPendingPostTourReviewRequests,
  recordPostTourReviewClickByToken: () => recordPostTourReviewClickByToken,
  recordPostTourReviewEvent: () => recordPostTourReviewEvent,
  recordPostTourReviewOpenedByMessageId: () => recordPostTourReviewOpenedByMessageId,
  schedulePostTourReviewForBooking: () => schedulePostTourReviewForBooking,
  schedulePostTourReviewRequest: () => schedulePostTourReviewRequest,
  trackPostTourReviewLinkClick: () => trackPostTourReviewLinkClick,
  trackPostTourReviewMessageOpened: () => trackPostTourReviewMessageOpened,
  trackPostTourReviewSubmission: () => trackPostTourReviewSubmission,
  updatePostTourReviewDelayMinutes: () => updatePostTourReviewDelayMinutes
});
import { and as and16, desc as desc24, eq as eq28, gte as gte8, lte as lte6, sql as sql21 } from "drizzle-orm";
function toEntry(row) {
  return {
    id: row.id,
    bookingId: row.bookingId,
    customerName: row.customerName,
    contactWhatsApp: row.phoneNumber,
    contactEmail: null,
    language: row.language,
    scheduledAt: row.scheduledAt.toISOString(),
    sentAt: row.sentAt ? row.sentAt.toISOString() : null,
    openedAt: row.openedAt ? row.openedAt.toISOString() : null,
    clickedAt: row.clickedAt ? row.clickedAt.toISOString() : null,
    reviewedAt: row.reviewedAt ? row.reviewedAt.toISOString() : null,
    rating: row.rating ?? null,
    comments: row.comments ?? null,
    escalatedAt: row.escalatedAt ? row.escalatedAt.toISOString() : null,
    opsFollowUpUrl: row.opsFollowUpUrl ?? null,
    followUpPath: row.opsFollowUpUrl ?? null,
    whatsappMessageId: row.whatsappMessageId ?? null,
    reviewToken: String(row.id),
    source: row.sentAt ? "whatsapp" : "fallback_log",
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString()
  };
}
function clampDelayMinutes(delay) {
  return Math.max(MIN_DELAY_MINUTES, Math.min(MAX_DELAY_MINUTES, delay));
}
function normalizeWhatsApp(raw) {
  if (!raw) return null;
  const digits = raw.replace(/[^\d]/g, "");
  return digits.length > 0 ? digits : null;
}
function detectLanguage(text2) {
  return text2 && HEBREW_REGEX.test(text2) ? "he" : "en";
}
function buildReviewMessage(entry) {
  const reviewUrl = `https://www.wiro4x4indochina.com/reviews?reviewRequestId=${entry.id}&bookingId=${entry.bookingId}&src=whatsapp_post_tour`;
  const hebrew = [
    `\u05E9\u05DC\u05D5\u05DD ${entry.customerName ?? "\u05D7\u05D1\u05E8\u05D9\u05DD"}, \u05EA\u05D5\u05D3\u05D4 \u05E9\u05D8\u05D9\u05D9\u05DC\u05EA\u05DD \u05D0\u05D9\u05EA\u05E0\u05D5 \u05D1-WIRO 4x4!`,
    `\u05E0\u05E9\u05DE\u05D7 \u05DC\u05D3\u05D9\u05E8\u05D5\u05D2 \u05E7\u05E6\u05E8 (\u05D3\u05E7\u05D4): ${reviewUrl}`,
    `\u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05D4\u05D9\u05D4 \u05E4\u05D7\u05D5\u05EA \u05DE\u05DE\u05D5\u05E9\u05DC\u05DD, \u05D4\u05E9\u05D9\u05D1\u05D5 \u05DB\u05D0\u05DF \u05D5\u05E0\u05D7\u05D6\u05D5\u05E8 \u05D0\u05DC\u05D9\u05DB\u05DD \u05D0\u05D9\u05E9\u05D9\u05EA.`
  ].join("\n");
  const english = [
    `Hi ${entry.customerName ?? "there"}, thanks for touring with WIRO 4x4!`,
    `We'd love your quick 1-minute review: ${reviewUrl}`,
    `If anything was less than perfect, reply here and we'll follow up personally.`
  ].join("\n");
  return entry.language === "he" ? `${hebrew}

English:
${english}` : english;
}
function parseReviewReply(text2) {
  const trimmed = text2.trim();
  if (!trimmed) return { rating: null, comments: null };
  const stars = (trimmed.match(/⭐/g) ?? []).length;
  if (stars >= 1 && stars <= 5) {
    const comments2 = trimmed.replace(/⭐+/g, "").trim();
    return { rating: stars, comments: comments2 || null };
  }
  const ratingMatch = trimmed.match(/\b([1-5])(?:\s*\/\s*5)?\b/);
  if (!ratingMatch) return { rating: null, comments: null };
  const rating = Number(ratingMatch[1]);
  const comments = trimmed.replace(ratingMatch[0], "").replace(/^[-:,.\s]+/, "").trim();
  return { rating, comments: comments || null };
}
async function getConfiguredPostTourReviewDelayMinutes() {
  const raw = await getSetting(REVIEW_DELAY_SETTING_KEY);
  const value = typeof raw === "number" ? raw : Number(raw);
  if (!Number.isFinite(value)) return DEFAULT_DELAY_MINUTES;
  return clampDelayMinutes(Math.round(value));
}
async function updatePostTourReviewDelayMinutes(delayMinutes) {
  const clamped = clampDelayMinutes(Math.round(delayMinutes));
  await upsertSetting(REVIEW_DELAY_SETTING_KEY, clamped);
  return clamped;
}
async function schedulePostTourReviewRequest(params) {
  const existing = await getPostTourReviewRequestByBookingId(params.bookingId);
  if (existing) return toEntry(existing);
  const phone = normalizeWhatsApp(params.contactWhatsApp);
  if (!phone) {
    throw new Error(
      `Booking #${params.bookingId} has no WhatsApp/phone; cannot schedule review`
    );
  }
  const completedAt = typeof params.completedAt === "string" ? new Date(params.completedAt) : params.completedAt;
  const delayMinutes = params.delayMinutes !== void 0 ? clampDelayMinutes(params.delayMinutes) : await getConfiguredPostTourReviewDelayMinutes();
  const scheduledAt = new Date(completedAt.getTime() + delayMinutes * 6e4);
  await createPostTourReviewRequest({
    bookingId: params.bookingId,
    phoneNumber: phone,
    customerName: params.customerName,
    language: detectLanguage(params.customerName),
    scheduledAt,
    status: "scheduled"
  });
  const created = await getPostTourReviewRequestByBookingId(params.bookingId);
  if (!created) {
    throw new Error("Post-tour review request scheduling failed");
  }
  return toEntry(created);
}
async function schedulePostTourReviewForBooking(params) {
  const booking = await getBookingById(params.bookingId);
  if (!booking) {
    throw new Error(`Booking #${params.bookingId} not found`);
  }
  return await schedulePostTourReviewRequest({
    bookingId: booking.id,
    customerName: booking.contactName,
    contactWhatsApp: booking.contactWhatsApp ?? booking.contactPhone,
    contactEmail: booking.contactEmail,
    completedAt: params.completedAt ?? /* @__PURE__ */ new Date(),
    delayMinutes: params.delayMinutes
  });
}
async function processDuePostTourReviewRequests() {
  const due = await getDuePostTourReviewRequests(50);
  let sent = 0;
  for (const row of due) {
    const entry = toEntry(row);
    const message = buildReviewMessage(entry);
    const guestReference = buildGuestReference({
      bookingId: entry.bookingId,
      phone: entry.contactWhatsApp
    });
    if (!isWhatsAppConfigured()) {
      await markPostTourReviewRequestFailed(entry.id);
      continue;
    }
    const messageId = await sendWhatsAppMessage(entry.contactWhatsApp, message);
    try {
      await createWhatsAppMessage({
        direction: "outgoing",
        phoneNumber: entry.contactWhatsApp,
        customerName: entry.customerName,
        messageText: message,
        messageType: "text",
        isAutoReply: 0,
        status: messageId ? "sent" : "failed",
        whatsappMessageId: messageId
      });
    } catch (err) {
      console.error("[PostTourReview] Failed to log outgoing WhatsApp:", err);
    }
    if (messageId) {
      const reviewUrl = `https://www.wiro4x4indochina.com/reviews?reviewRequestId=${entry.id}&bookingId=${entry.bookingId}&src=whatsapp_post_tour`;
      await markPostTourReviewRequestSent(entry.id, messageId, reviewUrl);
      sent += 1;
      await createPostTourReviewEvent({
        bookingId: entry.bookingId,
        channel: "whatsapp",
        state: "request_sent",
        guestReference,
        guestPhone: entry.contactWhatsApp,
        guestName: entry.customerName,
        externalMessageId: messageId,
        dedupeKey: buildPostTourReviewDedupeKey({
          state: "request_sent",
          bookingId: entry.bookingId,
          guestReference,
          externalMessageId: messageId
        }),
        metadata: { reviewUrl }
      });
    } else {
      await markPostTourReviewRequestFailed(entry.id);
    }
  }
  const pending = (await getDuePostTourReviewRequests(1e3)).length;
  return {
    processed: due.length,
    sent,
    pending
  };
}
async function recordPostTourReviewOpenedByMessageId(whatsappMessageId) {
  await markPostTourReviewOpenedByMessageId(whatsappMessageId);
  const db = await getDb();
  if (!db) return null;
  const rows = await db.select().from(postTourReviewRequests).where(eq28(postTourReviewRequests.whatsappMessageId, whatsappMessageId)).limit(1);
  return rows[0] ? toEntry(rows[0]) : null;
}
async function trackPostTourReviewMessageOpened(whatsappMessageId) {
  return await recordPostTourReviewOpenedByMessageId(whatsappMessageId);
}
async function recordPostTourReviewClickByToken(token) {
  const id = Number(token);
  if (!Number.isFinite(id) || id <= 0) return null;
  await markPostTourReviewClicked(id);
  const db = await getDb();
  if (!db) return null;
  const rows = await db.select().from(postTourReviewRequests).where(eq28(postTourReviewRequests.id, id)).limit(1);
  return rows[0] ? toEntry(rows[0]) : null;
}
async function trackPostTourReviewLinkClick(reviewRequestId) {
  await markPostTourReviewClicked(reviewRequestId);
}
async function trackPostTourReviewSubmission(input) {
  const result = await markPostTourReviewReviewed({
    requestId: input.reviewRequestId,
    bookingId: input.bookingId,
    rating: input.rating,
    comments: input.text
  });
  if (!result || !result.isLowRating) return;
  await notifyLowRatingReviewEscalation({
    reviewRequestId: result.id,
    bookingId: result.bookingId,
    reviewerName: input.reviewerName,
    rating: input.rating,
    text: input.text,
    followUpUrl: result.followUpUrl
  });
}
async function recordPostTourReviewEvent(input) {
  const existing = await getPostTourReviewRequestByBookingId(input.bookingId);
  if (!existing) return null;
  if (input.event === "opened") {
    if (!existing.whatsappMessageId) return toEntry(existing);
    return await recordPostTourReviewOpenedByMessageId(
      existing.whatsappMessageId
    );
  }
  if (input.event === "clicked") {
    await markPostTourReviewClicked(existing.id);
    const latest2 = await getPostTourReviewRequestByBookingId(input.bookingId);
    return latest2 ? toEntry(latest2) : null;
  }
  await trackPostTourReviewSubmission({
    reviewRequestId: existing.id,
    bookingId: input.bookingId,
    rating: input.rating ?? 5,
    text: input.comments ?? "",
    reviewerName: existing.customerName ?? "Guest"
  });
  const latest = await getPostTourReviewRequestByBookingId(input.bookingId);
  return latest ? toEntry(latest) : null;
}
async function handlePostTourReviewReply(input) {
  const phone = normalizeWhatsApp(input.from);
  if (!phone) return { handled: false };
  const parsed = parseReviewReply(input.text);
  if (parsed.rating === null) return { handled: false };
  const db = await getDb();
  if (!db) return { handled: false };
  const rows = await db.select().from(postTourReviewRequests).where(
    and16(
      eq28(postTourReviewRequests.phoneNumber, phone),
      sql21`${postTourReviewRequests.sentAt} IS NOT NULL`
    )
  ).orderBy(desc24(postTourReviewRequests.updatedAt)).limit(1);
  const row = rows[0];
  if (!row) return { handled: false };
  await trackPostTourReviewSubmission({
    reviewRequestId: row.id,
    bookingId: row.bookingId,
    rating: parsed.rating,
    text: parsed.comments ?? "",
    reviewerName: row.customerName ?? "Guest"
  });
  const latest = await getPostTourReviewRequestByBookingId(row.bookingId);
  if (!latest) return { handled: true };
  const replyText = detectLanguage(input.text) === "he" ? "\u05EA\u05D5\u05D3\u05D4 \u05E8\u05D1\u05D4 \u05E2\u05DC \u05D4\u05DE\u05E9\u05D5\u05D1! \u05E7\u05D9\u05D1\u05DC\u05E0\u05D5 \u05D0\u05EA \u05D4\u05D3\u05D9\u05E8\u05D5\u05D2 \u05D5\u05E0\u05DE\u05E9\u05D9\u05DA \u05DC\u05D4\u05E9\u05EA\u05E4\u05E8." : "Thank you for the feedback. We received your rating and appreciate it.";
  return { handled: true, replyText, entry: toEntry(latest) };
}
async function getPostTourReviewEntry(bookingId) {
  const row = await getPostTourReviewRequestByBookingId(bookingId);
  return row ? toEntry(row) : null;
}
async function getRecentPostTourReviewEntries(limit = 20) {
  const rows = await getRecentPostTourReviewRequests(limit);
  return rows.map(toEntry);
}
async function getWeeklyPostTourReviewMetric(referenceDate) {
  const stats = await getWeeklyPostTourReviewMetrics();
  const weekStart = referenceDate ? new Date(referenceDate.getTime() - 6 * 24 * 60 * 60 * 1e3).toISOString() : stats.windowStart;
  const weekEnd = referenceDate ? new Date(referenceDate).toISOString() : stats.windowEnd;
  const db = await getDb();
  let lowRatingExceptions = [];
  if (db) {
    const rows = await db.select().from(postTourReviewRequests).where(
      and16(
        sql21`${postTourReviewRequests.reviewedAt} IS NOT NULL`,
        sql21`${postTourReviewRequests.rating} <= 4`,
        gte8(postTourReviewRequests.reviewedAt, new Date(stats.windowStart)),
        lte6(postTourReviewRequests.reviewedAt, new Date(stats.windowEnd))
      )
    ).orderBy(desc24(postTourReviewRequests.reviewedAt));
    lowRatingExceptions = rows.map((row) => ({
      bookingId: row.bookingId,
      customerName: row.customerName ?? "Guest",
      rating: row.rating ?? 0,
      comments: row.comments ?? null,
      reviewedAt: row.reviewedAt ? row.reviewedAt.toISOString() : null,
      followUpPath: row.opsFollowUpUrl ?? null
    }));
  }
  return {
    weekStart,
    weekEnd,
    toursCompleted: stats.completedTours,
    requestsSent: stats.volume,
    reviewed: stats.reviewed,
    completionRate: stats.completionRate,
    lowRatingCount: stats.lowRatingExceptions,
    lowRatingExceptions
  };
}
var HEBREW_REGEX, REVIEW_DELAY_SETTING_KEY, MIN_DELAY_MINUTES, MAX_DELAY_MINUTES, DEFAULT_DELAY_MINUTES, processPendingPostTourReviewRequests;
var init_postTourReviewService = __esm({
  "server/postTourReviewService.ts"() {
    "use strict";
    init_schema();
    init_db();
    init_postTourReviewRequests();
    init_whatsapp();
    init_eliNotify();
    init_whatsappService();
    HEBREW_REGEX = /[\u0590-\u05FF]/;
    REVIEW_DELAY_SETTING_KEY = "post_tour_review_delay_minutes";
    MIN_DELAY_MINUTES = 30;
    MAX_DELAY_MINUTES = 60;
    DEFAULT_DELAY_MINUTES = 45;
    processPendingPostTourReviewRequests = processDuePostTourReviewRequests;
  }
});

// server/_core/llm.ts
var llm_exports = {};
__export(llm_exports, {
  invokeLLM: () => invokeLLM
});
import OpenAI from "openai";
function getOpenAIClient() {
  if (!openaiClient) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY is not configured");
    }
    openaiClient = new OpenAI({ apiKey });
  }
  return openaiClient;
}
async function invokeLLM(params) {
  const openai = getOpenAIClient();
  const { messages, tools, maxTokens, max_tokens } = params;
  const resolvedMaxTokens = maxTokens || max_tokens || 4096;
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: messages.map(normalizeMessage),
      tools: tools?.length ? tools : void 0,
      max_tokens: resolvedMaxTokens
    });
    return response;
  } catch (error) {
    if (error.status === 429) {
      await new Promise((resolve) => setTimeout(resolve, 2e3));
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: messages.map(normalizeMessage),
        tools: tools?.length ? tools : void 0,
        max_tokens: resolvedMaxTokens
      });
      return response;
    } else if (error.status === 401) {
      throw new Error("OpenAI API key invalid or missing");
    } else if (error.status >= 500) {
      throw new Error(
        "AI service temporarily unavailable. Please try again later."
      );
    }
    console.error("[LLM] OpenAI error:", error);
    throw new Error("Failed to generate content. Please try again.");
  }
}
var ensureArray, normalizeContentPart, normalizeMessage, openaiClient;
var init_llm = __esm({
  "server/_core/llm.ts"() {
    "use strict";
    ensureArray = (value) => Array.isArray(value) ? value : [value];
    normalizeContentPart = (part) => {
      if (typeof part === "string") {
        return { type: "text", text: part };
      }
      if (part.type === "text") {
        return part;
      }
      if (part.type === "image_url") {
        return part;
      }
      if (part.type === "file_url") {
        return part;
      }
      throw new Error("Unsupported message content part");
    };
    normalizeMessage = (message) => {
      const { role, name, tool_call_id } = message;
      if (role === "tool" || role === "function") {
        const content = ensureArray(message.content).map((part) => typeof part === "string" ? part : JSON.stringify(part)).join("\n");
        return {
          role,
          name,
          tool_call_id,
          content
        };
      }
      const contentParts = ensureArray(message.content).map(normalizeContentPart);
      if (contentParts.length === 1 && contentParts[0].type === "text") {
        return {
          role,
          name,
          content: contentParts[0].text
        };
      }
      return {
        role,
        name,
        content: contentParts
      };
    };
    openaiClient = null;
  }
});

// server/whatsappService.ts
function getConfig() {
  const token = process.env.WHATSAPP_API_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN || "";
  return { token, phoneNumberId, verifyToken };
}
function isWhatsAppConfigured() {
  const { token, phoneNumberId } = getConfig();
  return !!(token && phoneNumberId);
}
function detectLanguage2(text2) {
  return HEBREW_REGEX2.test(text2) ? "he" : "en";
}
async function sendWhatsAppMessage(to, text2) {
  const { token, phoneNumberId } = getConfig();
  if (!token || !phoneNumberId) {
    console.warn("[WhatsApp] API not configured \u2014 skipping sendMessage");
    return null;
  }
  try {
    const response = await fetch(
      `${WHATSAPP_API_BASE}/${phoneNumberId}/messages`,
      {
        method: "POST",
        signal: AbortSignal.timeout(1e4),
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to,
          type: "text",
          text: { body: text2 }
        })
      }
    );
    if (!response.ok) {
      const errBody = await response.text();
      console.error("[WhatsApp] Send failed:", response.status, errBody);
      return null;
    }
    const data = await response.json();
    return data.messages?.[0]?.id ?? null;
  } catch (err) {
    console.error("[WhatsApp] Send error:", err);
    return null;
  }
}
function getAutoReply(messageText) {
  const normalizedText = messageText.toLowerCase().trim();
  const lang = detectLanguage2(messageText);
  for (const rule of AUTO_REPLY_RULES) {
    for (const keyword of rule.keywords) {
      if (normalizedText.includes(keyword.toLowerCase())) {
        return {
          reply: lang === "he" ? rule.replyHe : rule.replyEn,
          isAutoReply: true
        };
      }
    }
  }
  return {
    reply: lang === "he" ? DEFAULT_REPLY_HE : DEFAULT_REPLY_EN,
    isAutoReply: true
  };
}
async function handleIncomingMessage(message) {
  const { from, name, text: text2, messageId } = message;
  let matchedPostTourBookingId = null;
  let guestReference = buildGuestReference({ phone: from });
  try {
    const latestRequest = await getLatestPostTourRequestEventByPhone(from);
    if (latestRequest?.bookingId) {
      matchedPostTourBookingId = latestRequest.bookingId;
      guestReference = buildGuestReference({
        bookingId: latestRequest.bookingId,
        phone: from
      });
    }
    await createPostTourReviewEvent({
      bookingId: matchedPostTourBookingId,
      channel: "whatsapp",
      state: "response_received",
      guestReference,
      guestPhone: from,
      guestName: name ?? null,
      externalMessageId: messageId ?? null,
      dedupeKey: buildPostTourReviewDedupeKey({
        state: "response_received",
        bookingId: matchedPostTourBookingId,
        guestReference,
        externalMessageId: messageId ?? null
      }),
      metadata: {
        inboundTextPreview: text2.slice(0, 240)
      }
    });
  } catch (err) {
    console.error("[WhatsApp] Failed to track post-tour response event:", err);
  }
  try {
    await createWhatsAppMessage({
      direction: "incoming",
      phoneNumber: from,
      customerName: name ?? null,
      messageText: text2,
      messageType: "text",
      isAutoReply: 0,
      status: "delivered",
      whatsappMessageId: messageId ?? null
    });
  } catch (err) {
    console.error("[WhatsApp] Failed to log incoming message:", err);
  }
  try {
    const { handlePostTourReviewReply: handlePostTourReviewReply2 } = await Promise.resolve().then(() => (init_postTourReviewService(), postTourReviewService_exports));
    const reviewReply = await handlePostTourReviewReply2({ from, text: text2 });
    if (reviewReply.handled) {
      if (reviewReply.replyText) {
        const sentMessageId2 = await sendWhatsAppMessage(
          from,
          reviewReply.replyText
        );
        try {
          await createWhatsAppMessage({
            direction: "outgoing",
            phoneNumber: from,
            customerName: name ?? null,
            messageText: reviewReply.replyText,
            messageType: "text",
            isAutoReply: 0,
            status: sentMessageId2 ? "sent" : "failed",
            whatsappMessageId: sentMessageId2 ?? null
          });
        } catch (err) {
          console.error(
            "[WhatsApp] Failed to log post-tour review reply:",
            err
          );
        }
      }
      return;
    }
  } catch (err) {
    console.error("[WhatsApp] Post-tour review processing failed:", err);
  }
  const { getSetting: getSetting2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  const autoReplyEnabled = await getSetting2("whatsapp_auto_reply_enabled");
  if (autoReplyEnabled === false || autoReplyEnabled === "false" || autoReplyEnabled === 0) {
    return;
  }
  const { reply, isAutoReply } = getAutoReply(text2);
  const sentMessageId = await sendWhatsAppMessage(from, reply);
  try {
    await createWhatsAppMessage({
      direction: "outgoing",
      phoneNumber: from,
      customerName: name ?? null,
      messageText: reply,
      messageType: "auto-reply",
      isAutoReply: isAutoReply ? 1 : 0,
      status: sentMessageId ? "sent" : "failed",
      whatsappMessageId: sentMessageId ?? null
    });
  } catch (err) {
    console.error("[WhatsApp] Failed to log outgoing auto-reply:", err);
  }
  if (sentMessageId) {
    try {
      await createPostTourReviewEvent({
        bookingId: matchedPostTourBookingId,
        channel: "whatsapp",
        state: "follow_up_sent",
        guestReference,
        guestPhone: from,
        guestName: name ?? null,
        externalMessageId: sentMessageId,
        dedupeKey: buildPostTourReviewDedupeKey({
          state: "follow_up_sent",
          bookingId: matchedPostTourBookingId,
          guestReference,
          externalMessageId: sentMessageId
        }),
        metadata: {
          autoReply: true,
          replyLength: reply.length
        }
      });
    } catch (err) {
      console.error(
        "[WhatsApp] Failed to track post-tour follow-up event:",
        err
      );
    }
  }
  draftAndNotifyEli(from, name, text2).catch((err) => {
    console.error("[WhatsApp] Eli draft/notify failed:", err);
  });
}
function detectWsLanguage(text2) {
  if (HEBREW_REGEX2.test(text2)) return "he";
  if (/[\u0E00-\u0E7F]/.test(text2)) return "th";
  return "en";
}
async function draftAndNotifyEli(phoneNumber, name, message) {
  const lang = detectWsLanguage(message);
  const SYSTEM_PROMPT = `You are a helpful assistant for WIRO 4x4, a kosher off-road tour company in Chiang Mai, Thailand.

Tour prices:
- Doi Inthanon: \u0E3F3,500/person
- Doi Suthep: \u0E3F2,000/person
- Mae Wang: \u0E3F3,500/person
- Multi-day packages from \u0E3F7,500

Reply in the SAME LANGUAGE as the customer. Keep the reply short (1-2 sentences), warm, and helpful. If the customer wants to book or asks about specific pricing/availability, politely invite them to WhatsApp: +66 81 640 1397.`;
  let draft = "Hi! Thanks for reaching out. A team member will get back to you soon.";
  try {
    const { invokeLLM: invokeLLM2 } = await Promise.resolve().then(() => (init_llm(), llm_exports));
    const result = await invokeLLM2({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: message }
      ],
      maxTokens: 200
    });
    const raw = result.choices[0]?.message?.content;
    const text2 = typeof raw === "string" ? raw : Array.isArray(raw) ? raw.find((p) => p.type === "text")?.text ?? "" : "";
    if (text2.trim().length > 0) {
      draft = text2.trim();
    }
  } catch (err) {
    console.warn("[WhatsApp] LLM draft failed, using fallback:", err);
  }
  try {
    const { notifyWhatsAppMessage: notifyWhatsAppMessage2 } = await Promise.resolve().then(() => (init_eliNotify(), eliNotify_exports));
    await notifyWhatsAppMessage2({
      phoneNumber,
      name,
      language: lang,
      message,
      draftReply: draft
    });
  } catch (err) {
    console.error("[WhatsApp] notifyWhatsAppMessage failed:", err);
  }
}
async function sendManualMessage(to, text2) {
  const sentMessageId = await sendWhatsAppMessage(to, text2);
  try {
    await createWhatsAppMessage({
      direction: "outgoing",
      phoneNumber: to,
      customerName: null,
      messageText: text2,
      messageType: "text",
      isAutoReply: 0,
      status: sentMessageId ? "sent" : "failed",
      whatsappMessageId: sentMessageId ?? null
    });
  } catch (err) {
    console.error("[WhatsApp] Failed to log manual message:", err);
  }
  return { success: !!sentMessageId, messageId: sentMessageId };
}
function getVerifyToken() {
  return getConfig().verifyToken;
}
var HEBREW_REGEX2, WHATSAPP_API_BASE, SITE_URL, AUTO_REPLY_RULES, DEFAULT_REPLY_EN, DEFAULT_REPLY_HE;
var init_whatsappService = __esm({
  "server/whatsappService.ts"() {
    "use strict";
    init_db();
    HEBREW_REGEX2 = /[\u0590-\u05FF]/;
    WHATSAPP_API_BASE = "https://graph.facebook.com/v27.0";
    SITE_URL = "https://www.wiro4x4indochina.com";
    AUTO_REPLY_RULES = [
      {
        keywords: [
          "price",
          "pricing",
          "cost",
          "how much",
          "\u05DE\u05D7\u05D9\u05E8",
          "\u05E2\u05DC\u05D5\u05EA",
          "\u05DB\u05DE\u05D4 \u05E2\u05D5\u05DC\u05D4"
        ],
        replyEn: `Our tour prices start from 3,500 THB per person. Check our full pricing here:
${SITE_URL}/pricing`,
        replyHe: `\u05DE\u05D7\u05D9\u05E8\u05D9 \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5 \u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05DE-3,500 \u05D1\u05D8 \u05DC\u05D0\u05D3\u05DD. \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05DE\u05D7\u05D9\u05E8\u05D5\u05DF \u05D4\u05DE\u05DC\u05D0 \u05DB\u05D0\u05DF:
${SITE_URL}/pricing`
      },
      {
        keywords: [
          "book",
          "booking",
          "reserve",
          "reservation",
          "\u05D4\u05D6\u05DE\u05E0\u05D4",
          "\u05DC\u05D4\u05D6\u05DE\u05D9\u05DF",
          "\u05D4\u05D6\u05DE\u05DF"
        ],
        replyEn: `Ready to book your adventure? Fill out our booking form here:
${SITE_URL}/booking

Or tell us your preferred dates and group size and we'll prepare a custom quote!`,
        replyHe: `\u05DE\u05D5\u05DB\u05E0\u05D9\u05DD \u05DC\u05D4\u05D6\u05DE\u05D9\u05DF \u05D0\u05EA \u05D4\u05D4\u05E8\u05E4\u05EA\u05E7\u05D4 \u05E9\u05DC\u05DB\u05DD? \u05DE\u05DC\u05D0\u05D5 \u05D0\u05EA \u05D8\u05D5\u05E4\u05E1 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4 \u05DB\u05D0\u05DF:
${SITE_URL}/booking

\u05D0\u05D5 \u05E1\u05E4\u05E8\u05D5 \u05DC\u05E0\u05D5 \u05E2\u05DC \u05D4\u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD \u05D4\u05DE\u05D5\u05E2\u05D3\u05E4\u05D9\u05DD \u05D5\u05D2\u05D5\u05D3\u05DC \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05D5\u05E0\u05DB\u05D9\u05DF \u05DC\u05DB\u05DD \u05D4\u05E6\u05E2\u05EA \u05DE\u05D7\u05D9\u05E8 \u05DE\u05D5\u05EA\u05D0\u05DE\u05EA!`
      },
      {
        keywords: ["kosher", "\u05DB\u05E9\u05E8", "\u05DB\u05E9\u05E8\u05D5\u05EA", "kosher food", "kosher meal"],
        replyEn: `All our tours offer kosher meal options! We work with certified kosher restaurants and can arrange Shabbat-friendly accommodations.

Learn more: ${SITE_URL}/kosher-tours`,
        replyHe: `\u05DB\u05DC \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5 \u05DE\u05E6\u05D9\u05E2\u05D9\u05DD \u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D0\u05D5\u05DB\u05DC \u05DB\u05E9\u05E8! \u05D0\u05E0\u05D7\u05E0\u05D5 \u05E2\u05D5\u05D1\u05D3\u05D9\u05DD \u05E2\u05DD \u05DE\u05E1\u05E2\u05D3\u05D5\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA \u05DE\u05D5\u05E1\u05DE\u05DB\u05D5\u05EA \u05D5\u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D0\u05E8\u05D2\u05DF \u05DC\u05D9\u05E0\u05D4 \u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9\u05EA \u05DC\u05E9\u05D1\u05EA.

\u05DE\u05D9\u05D3\u05E2 \u05E0\u05D5\u05E1\u05E3: ${SITE_URL}/kosher-tours`
      },
      {
        keywords: [
          "tour",
          "tours",
          "trip",
          "trips",
          "excursion",
          "\u05D8\u05D9\u05D5\u05DC",
          "\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD",
          "\u05E1\u05D9\u05D5\u05E8"
        ],
        replyEn: `We offer 6 amazing off-road tours in Chiang Mai:

\u2022 Doi Inthanon \u2014 Roof of Thailand
\u2022 Mae Kampong \u2014 Hidden Village
\u2022 Sticky Waterfalls \u2014 Maerim
\u2022 Doi Suthep & Pui \u2014 Beyond the Temple
\u2022 Mae Wang \u2014 Jungle Wilderness
\u2022 Samoeng Loop \u2014 Mountain Circuit

Explore all tours: ${SITE_URL}/#tours`,
        replyHe: `\u05D0\u05E0\u05D7\u05E0\u05D5 \u05DE\u05E6\u05D9\u05E2\u05D9\u05DD 6 \u05D8\u05D9\u05D5\u05DC\u05D9 \u05E9\u05D8\u05D7 \u05DE\u05D3\u05D4\u05D9\u05DE\u05D9\u05DD \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9:

\u2022 \u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF \u2014 \u05D2\u05D2 \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3
\u2022 \u05DE\u05D0\u05D9 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u2014 \u05DB\u05E4\u05E8 \u05E0\u05E1\u05EA\u05E8
\u2022 \u05DE\u05E4\u05DC\u05D9 \u05E1\u05D8\u05D9\u05E7\u05D9 \u2014 \u05DE\u05D0\u05D9\u05E8\u05D9\u05DD
\u2022 \u05D3\u05D5\u05D9 \u05E1\u05D5\u05EA\u05E4 \u05D5\u05E4\u05D5\u05D9 \u2014 \u05DE\u05E2\u05D1\u05E8 \u05DC\u05DE\u05E7\u05D3\u05E9
\u2022 \u05DE\u05D0\u05D9 \u05D5\u05D5\u05D0\u05E0\u05D2 \u2014 \u05D2'\u05D5\u05E0\u05D2\u05DC \u05E4\u05E8\u05D0\u05D9
\u2022 \u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u2014 \u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05E8\u05D9\u05DD

\u05D2\u05DC\u05D5 \u05D0\u05EA \u05DB\u05DC \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD: ${SITE_URL}/#tours`
      },
      {
        keywords: [
          "help",
          "menu",
          "options",
          "info",
          "information",
          "\u05E2\u05D6\u05E8\u05D4",
          "\u05EA\u05E4\u05E8\u05D9\u05D8",
          "\u05DE\u05D9\u05D3\u05E2"
        ],
        replyEn: `Welcome to WIRO 4x4! How can we help?

Reply with:
\u2022 "tours" \u2014 See our tour options
\u2022 "price" \u2014 Get pricing info
\u2022 "book" \u2014 Start booking
\u2022 "kosher" \u2014 Kosher tour info

Or visit our website: ${SITE_URL}`,
        replyHe: `\u05D1\u05E8\u05D5\u05DB\u05D9\u05DD \u05D4\u05D1\u05D0\u05D9\u05DD \u05DC-WIRO 4x4! \u05D0\u05D9\u05DA \u05E0\u05D5\u05DB\u05DC \u05DC\u05E2\u05D6\u05D5\u05E8?

\u05D4\u05E9\u05D9\u05D1\u05D5 \u05E2\u05DD:
\u2022 "\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD" \u2014 \u05E8\u05D0\u05D5 \u05D0\u05EA \u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D4\u05D8\u05D9\u05D5\u05DC
\u2022 "\u05DE\u05D7\u05D9\u05E8" \u2014 \u05DE\u05D9\u05D3\u05E2 \u05E2\u05DC \u05DE\u05D7\u05D9\u05E8\u05D9\u05DD
\u2022 "\u05D4\u05D6\u05DE\u05E0\u05D4" \u2014 \u05D4\u05EA\u05D7\u05D9\u05DC\u05D5 \u05DC\u05D4\u05D6\u05DE\u05D9\u05DF
\u2022 "\u05DB\u05E9\u05E8" \u2014 \u05DE\u05D9\u05D3\u05E2 \u05E2\u05DC \u05DB\u05E9\u05E8\u05D5\u05EA

\u05D0\u05D5 \u05D1\u05E7\u05E8\u05D5 \u05D1\u05D0\u05EA\u05E8 \u05E9\u05DC\u05E0\u05D5: ${SITE_URL}`
      }
    ];
    DEFAULT_REPLY_EN = `Thanks for reaching out to WIRO 4x4! \u{1F697}

A team member will reply shortly. Meanwhile, check out our website for tour info and booking:
${SITE_URL}

Reply "help" to see available options.`;
    DEFAULT_REPLY_HE = `\u05EA\u05D5\u05D3\u05D4 \u05E9\u05E4\u05E0\u05D9\u05EA\u05DD \u05DC-WIRO 4x4! \u{1F697}

\u05D0\u05D7\u05D3 \u05DE\u05D0\u05E0\u05E9\u05D9 \u05D4\u05E6\u05D5\u05D5\u05EA \u05E9\u05DC\u05E0\u05D5 \u05D9\u05E2\u05E0\u05D4 \u05D1\u05E7\u05E8\u05D5\u05D1. \u05D1\u05D9\u05E0\u05EA\u05D9\u05D9\u05DD, \u05D1\u05E7\u05E8\u05D5 \u05D1\u05D0\u05EA\u05E8 \u05E9\u05DC\u05E0\u05D5 \u05DC\u05DE\u05D9\u05D3\u05E2 \u05E2\u05DC \u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05D5\u05D4\u05D6\u05DE\u05E0\u05D5\u05EA:
${SITE_URL}

\u05D4\u05E9\u05D9\u05D1\u05D5 "\u05E2\u05D6\u05E8\u05D4" \u05DC\u05E8\u05D0\u05D5\u05EA \u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA.`;
  }
});

// server/bookingReminder.ts
var bookingReminder_exports = {};
__export(bookingReminder_exports, {
  processReminders: () => processReminders,
  scheduleBookingReminder: () => scheduleBookingReminder
});
import fs from "fs/promises";
async function readReminders() {
  try {
    const raw = await fs.readFile(REMINDER_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}
async function writeReminders(entries) {
  await fs.writeFile(REMINDER_FILE, JSON.stringify(entries, null, 2), "utf-8");
}
async function scheduleBookingReminder(bookingId, departureDate) {
  const departure = typeof departureDate === "string" ? new Date(departureDate) : departureDate;
  const reminderTime = new Date(departure.getTime() - 24 * 60 * 60 * 1e3);
  const now = /* @__PURE__ */ new Date();
  if (reminderTime <= now) {
    console.log(
      `[BookingReminder] Booking #${bookingId} reminder time ${reminderTime.toISOString()} is in the past \u2014 skipping`
    );
    return;
  }
  const reminders = await readReminders();
  const filtered = reminders.filter((r) => r.bookingId !== bookingId);
  filtered.push({
    bookingId,
    reminderTime: reminderTime.toISOString(),
    sent: false,
    createdAt: now.toISOString()
  });
  await writeReminders(filtered);
  console.log(
    `[BookingReminder] Scheduled reminder for booking #${bookingId} at ${reminderTime.toISOString()}`
  );
}
async function processReminders() {
  const reminders = await readReminders();
  const now = /* @__PURE__ */ new Date();
  let sentCount = 0;
  const updated = [];
  for (const entry of reminders) {
    if (entry.sent) {
      updated.push(entry);
      continue;
    }
    const reminderTime = new Date(entry.reminderTime);
    if (reminderTime <= now) {
      try {
        await sendReminderWhatsApp(entry.bookingId, reminderTime);
        entry.sent = true;
        sentCount++;
      } catch (err) {
        console.error(
          `[BookingReminder] Failed to send reminder for booking #${entry.bookingId}:`,
          err
        );
      }
    }
    updated.push(entry);
  }
  await writeReminders(updated);
  console.log(
    `[BookingReminder] Processed reminders: ${sentCount} sent, ${updated.filter((r) => !r.sent).length} pending`
  );
  return sentCount;
}
async function sendReminderWhatsApp(bookingId, reminderTime) {
  const { notifyBookingReminder: notifyBookingReminder2 } = await Promise.resolve().then(() => (init_eliNotify(), eliNotify_exports));
  const accepted = await notifyBookingReminder2({
    bookingId,
    reminderTime: reminderTime.toISOString()
  });
  if (!accepted) throw new Error("WhatsApp reminder alert was not accepted");
}
var REMINDER_FILE;
var init_bookingReminder = __esm({
  "server/bookingReminder.ts"() {
    "use strict";
    REMINDER_FILE = "/tmp/wiro_reminders.json";
  }
});

// server/upsellService.ts
var upsellService_exports = {};
__export(upsellService_exports, {
  processUpsells: () => processUpsells,
  scheduleUpsell: () => scheduleUpsell
});
import fs2 from "fs/promises";
async function readUpsells() {
  try {
    const raw = await fs2.readFile(UPSELL_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}
async function writeUpsells(entries) {
  await fs2.writeFile(UPSELL_FILE, JSON.stringify(entries, null, 2), "utf-8");
}
async function scheduleUpsell(params) {
  const completed = typeof params.completedAt === "string" ? new Date(params.completedAt) : params.completedAt;
  const sendTime = new Date(completed.getTime() + 3 * 24 * 60 * 60 * 1e3);
  const now = /* @__PURE__ */ new Date();
  const upsells = await readUpsells();
  const filtered = upsells.filter((u) => u.bookingId !== params.bookingId);
  filtered.push({
    bookingId: params.bookingId,
    customerName: params.customerName,
    customerEmail: params.customerEmail ?? null,
    sendTime: sendTime.toISOString(),
    sent: false,
    createdAt: now.toISOString()
  });
  await writeUpsells(filtered);
  console.log(
    `[Upsell] Scheduled upsell for booking #${params.bookingId} at ${sendTime.toISOString()}`
  );
}
async function processUpsells() {
  const upsells = await readUpsells();
  const now = /* @__PURE__ */ new Date();
  let sentCount = 0;
  const updated = [];
  for (const entry of upsells) {
    if (entry.sent) {
      updated.push(entry);
      continue;
    }
    const sendTime = new Date(entry.sendTime);
    if (sendTime <= now) {
      try {
        await sendUpsellEmail(entry);
        await sendUpsellWhatsApp(entry);
        entry.sent = true;
        sentCount++;
      } catch (err) {
        console.error(
          `[Upsell] Failed to send upsell for booking #${entry.bookingId}:`,
          err
        );
      }
    }
    updated.push(entry);
  }
  await writeUpsells(updated);
  console.log(
    `[Upsell] Processed upsells: ${sentCount} sent, ${updated.filter((u) => !u.sent).length} pending`
  );
  return sentCount;
}
async function sendUpsellEmail(entry) {
  if (!entry.customerEmail) {
    console.log(
      `[Upsell] No email for booking #${entry.bookingId} \u2014 skipping email`
    );
    return;
  }
  const { Resend: Resend8 } = await import("resend");
  const resend = new Resend8(process.env.RESEND_API_KEY);
  const html = buildUpsellHtml(entry.customerName);
  await resend.emails.send({
    from: "WIRO 4x4 <wiro.adventures@gmail.com>",
    to: entry.customerEmail,
    subject: "How was your WIRO 4x4 adventure? \u{1F3CE}\uFE0F We'd love to hear from you!",
    html
  });
  console.log(`[Upsell] Email sent to ${entry.customerEmail}`);
}
function buildUpsellHtml(customerName) {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>WIRO 4x4 \u2014 We'd love to have you back!</title>
</head>
<body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
  <h2 style="color:#e67e22;">Hey ${customerName}! \u{1F3CE}\uFE0F</h2>
  <p>Hope you had an amazing time on your WIRO 4x4 adventure in Chiang Mai!</p>
  <p>We'd love to have you back for another tour. Here are some popular options:</p>
  <ul>
    <li><strong>Doi Inthanon</strong> \u2014 Thailand's highest peak, waterfalls & hill tribes \u2014 from \u0E3F3,500</li>
    <li><strong>Mae Wang Jungle</strong> \u2014 bamboo rafting, elephants & waterfalls \u2014 from \u0E3F3,500</li>
    <li><strong>Multi-Day Adventure</strong> \u2014 explore more of Northern Thailand \u2014 from \u0E3F7,500</li>
  </ul>
  <p>Reply to this email or message us on WhatsApp for the best availability!</p>
  <p style="margin-top:24px;">Safe travels,<br/><strong>Wiro & the WIRO 4x4 Team</strong></p>
  <hr style="border:none;border-top:1px solid #eee;margin:24px 0;" />
  <p style="font-size:12px;color:#999;">
    WIRO 4x4 \u2014 Kosher Off-Road Adventures \xB7 Chiang Mai, Thailand<br/>
    <a href="https://wiro4x4indochina.com">wiro4x4indochina.com</a>
  </p>
</body>
</html>`;
}
async function sendUpsellWhatsApp(entry) {
  try {
    const { notifyUpsellSent: notifyUpsellSent2 } = await Promise.resolve().then(() => (init_eliNotify(), eliNotify_exports));
    await notifyUpsellSent2({
      bookingId: entry.bookingId,
      customerName: entry.customerName,
      customerEmail: entry.customerEmail ?? void 0
    });
  } catch (err) {
    console.error("[Upsell] WhatsApp notify failed:", err);
  }
}
var UPSELL_FILE;
var init_upsellService = __esm({
  "server/upsellService.ts"() {
    "use strict";
    UPSELL_FILE = "/tmp/wiro_upsells.json";
  }
});

// server/competitorMonitor.ts
var competitorMonitor_exports = {};
__export(competitorMonitor_exports, {
  checkCompetitors: () => checkCompetitors
});
async function fetchViatorPrices() {
  try {
    const response = await fetch(VIATOR_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"
      }
    });
    if (!response.ok) {
      console.warn(
        `[CompetitorMonitor] Viator fetch failed: ${response.status}`
      );
      return [];
    }
    const html = await response.text();
    const pricePattern = /\$[\d,]+(?:\.\d{2})?|฿[\d,]+(?:\.\d{2})?|€[\d,]+(?:\.\d{2})?/g;
    const tourNamePattern = /class="(?:card|tour|title)"[^>]*>([^<]+)<\/(?:div|h|span)/gi;
    const prices = html.match(pricePattern) || [];
    const tourNames = html.match(tourNamePattern) || [];
    const result = [];
    for (let i = 0; i < Math.min(tourNames.length, prices.length); i++) {
      const name = tourNames[i]?.replace(/class="[^"]*">/i, "").replace(/<\/[^>]+>/, "").trim();
      const priceStr = prices[i];
      if (!name || !priceStr) continue;
      let price = 0;
      let currency = "USD";
      if (priceStr.startsWith("$")) {
        currency = "USD";
        price = parseFloat(priceStr.replace(/[$,]/g, ""));
      } else if (priceStr.startsWith("\u0E3F")) {
        currency = "THB";
        price = parseFloat(priceStr.replace(/[฿,]/g, ""));
      } else if (priceStr.startsWith("\u20AC")) {
        currency = "EUR";
        price = parseFloat(priceStr.replace(/[€,]/g, ""));
      }
      if (price > 0 && name.length < 100) {
        result.push({ tourName: name, price, currency });
      }
    }
    console.log(
      `[CompetitorMonitor] Fetched ${result.length} competitor tours`
    );
    return result;
  } catch (err) {
    console.error("[CompetitorMonitor] Fetch error:", err);
    return [];
  }
}
function buildReport(viatorTours, wiroPrices) {
  const findings = [];
  if (viatorTours.length === 0) {
    findings.push("\u26A0\uFE0F  Could not fetch Viator pricing data");
  } else {
    const avgViatorPrice = viatorTours.reduce((sum3, t2) => sum3 + (t2.price ?? 0), 0) / viatorTours.length;
    const avgWiroPrice = Object.values(wiroPrices).reduce((a, b) => a + b, 0) / Object.keys(wiroPrices).length;
    findings.push(`Average Viator price: $${avgViatorPrice.toFixed(0)}`);
    findings.push(`Average WIRO price: \u0E3F${avgWiroPrice.toFixed(0)}`);
    const viatorInTHB = avgViatorPrice * 33;
    const diff = (avgWiroPrice - viatorInTHB) / viatorInTHB * 100;
    if (diff > 10) {
      findings.push(
        `\u{1F4C8} WIRO prices are ${diff.toFixed(0)}% higher than Viator`
      );
    } else if (diff < -10) {
      findings.push(
        `\u{1F4C9} WIRO prices are ${Math.abs(diff).toFixed(0)}% lower than Viator`
      );
    } else {
      findings.push("\u2705 WIRO prices are competitive");
    }
  }
  return {
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    viatorTours,
    wiroPrices,
    findings
  };
}
async function checkCompetitors() {
  const viatorTours = await fetchViatorPrices();
  const wiroPrices = {
    "Doi Inthanon": 3500,
    "Doi Suthep": 2e3,
    "Mae Wang": 3500,
    "Mae Kampong": 2500,
    "Sticky Waterfalls": 3e3,
    "Samoeng Loop": 3200
  };
  const report = buildReport(viatorTours, wiroPrices);
  try {
    const { notifyCompetitorReport: notifyCompetitorReport2 } = await Promise.resolve().then(() => (init_eliNotify(), eliNotify_exports));
    const reportText = report.findings.join("\n") + `

\u{1F4CA} Data: ${viatorTours.length} Viator tours analyzed`;
    await notifyCompetitorReport2(reportText);
  } catch (err) {
    console.error("[CompetitorMonitor] Failed to notify Eli:", err);
  }
  return report;
}
var VIATOR_URL;
var init_competitorMonitor = __esm({
  "server/competitorMonitor.ts"() {
    "use strict";
    VIATOR_URL = "https://www.viator.com/Chiang-Mai/d343-ttd";
  }
});

// server/_core/forceProduction.ts
process.env.NODE_ENV = "production";

// server/vercel-entry.ts
import "dotenv/config";

// server/_core/app.ts
import express from "express";
import cors from "cors";
import { createExpressMiddleware } from "@trpc/server/adapters/express";

// server/routes/authRoutes.ts
init_const();
import { z } from "zod";

// server/_core/cookies.ts
function isSecureRequest(req) {
  if (req.protocol === "https") return true;
  const forwardedProto = req.headers["x-forwarded-proto"];
  if (!forwardedProto) return false;
  const protoList = Array.isArray(forwardedProto) ? forwardedProto : forwardedProto.split(",");
  return protoList.some((proto) => proto.trim().toLowerCase() === "https");
}
function getSessionCookieOptions(req) {
  return {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: isSecureRequest(req)
  };
}

// server/auth.ts
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcrypt";
import { randomBytes } from "crypto";
var SALT_ROUNDS = 10;
function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not configured");
  return new TextEncoder().encode(secret);
}
async function hashPassword(password) {
  return bcrypt.hash(password, SALT_ROUNDS);
}
async function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}
async function createSession(userId, email, role) {
  return new SignJWT({ userId, email, role }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("7d").sign(getJwtSecret());
}
async function verifySession(token) {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    return payload;
  } catch {
    return null;
  }
}
function generateResetToken() {
  return randomBytes(32).toString("hex");
}

// server/routes/authRoutes.ts
init_db();
init_connection();
init_schema();
import { eq as eq27, and as and15, gt } from "drizzle-orm";
var THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1e3;
var registerInput = z.object({
  email: z.string().email().max(320),
  password: z.string().min(8).max(128),
  name: z.string().min(1).max(255).optional()
});
var loginInput = z.object({
  email: z.string().email(),
  password: z.string()
});
var forgotPasswordInput = z.object({
  email: z.string().email()
});
var resetPasswordInput = z.object({
  token: z.string().length(64),
  newPassword: z.string().min(8).max(128)
});
function registerAuthRoutes(app2) {
  app2.post("/api/auth/register", async (req, res) => {
    try {
      const body = registerInput.parse(req.body);
      const existing = await getUserByEmail(body.email);
      if (existing) {
        res.status(400).json({ error: "Email already exists" });
        return;
      }
      const passwordHash = await hashPassword(body.password);
      const userId = await createUser({
        email: body.email,
        passwordHash,
        name: body.name
      });
      const token = await createSession(userId, body.email, "user");
      const cookieOptions = getSessionCookieOptions(req);
      res.cookie(COOKIE_NAME, token, {
        ...cookieOptions,
        maxAge: THIRTY_DAYS_MS
      });
      res.json({
        token,
        user: {
          id: userId,
          email: body.email,
          name: body.name ?? null,
          role: "user"
        }
      });
    } catch (error) {
      if (error.name === "ZodError") {
        res.status(400).json({ error: "Invalid input", details: error.errors });
        return;
      }
      console.error("[Auth] Register error:", error);
      res.status(500).json({ error: "Registration failed" });
    }
  });
  app2.post("/api/auth/login", async (req, res) => {
    try {
      const body = loginInput.parse(req.body);
      const user = await getUserByEmail(body.email);
      if (!user) {
        res.status(401).json({ error: "Invalid credentials" });
        return;
      }
      const valid = await verifyPassword(body.password, user.passwordHash);
      if (!valid) {
        res.status(401).json({ error: "Invalid credentials" });
        return;
      }
      await updateLastSignedIn(user.id);
      const token = await createSession(user.id, user.email, user.role);
      const cookieOptions = getSessionCookieOptions(req);
      res.cookie(COOKIE_NAME, token, {
        ...cookieOptions,
        maxAge: THIRTY_DAYS_MS
      });
      res.json({
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      });
    } catch (error) {
      if (error.name === "ZodError") {
        res.status(400).json({ error: "Invalid input" });
        return;
      }
      console.error("[Auth] Login error:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });
  app2.post("/api/auth/logout", async (_req, res) => {
    const cookieOptions = getSessionCookieOptions(_req);
    res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
    res.json({ success: true });
  });
  app2.post("/api/auth/forgot-password", async (req, res) => {
    try {
      const body = forgotPasswordInput.parse(req.body);
      const user = await getUserByEmail(body.email);
      if (user) {
        const token = generateResetToken();
        const expiresAt = new Date(Date.now() + 60 * 60 * 1e3);
        const dbConn = await getDb();
        if (dbConn) {
          await dbConn.insert(passwordResetTokens).values({
            userId: user.id,
            token,
            expiresAt
          });
        }
        try {
          const { Resend: Resend8 } = await import("resend");
          const apiKey = process.env.RESEND_API_KEY;
          if (apiKey) {
            const resend = new Resend8(apiKey);
            await resend.emails.send({
              from: "support@wiro4x4indochina.com",
              to: body.email,
              subject: "Reset your WIRO 4x4 password",
              html: `
                <h2>Password Reset</h2>
                <p>Click the link below to reset your password. This link expires in 1 hour.</p>
                <a href="https://www.wiro4x4indochina.com/reset-password?token=${token}">
                  Reset Password
                </a>
                <p>If you didn't request this, ignore this email.</p>
              `
            });
          } else {
            console.warn(
              "[Auth] RESEND_API_KEY not set \u2014 reset email not sent"
            );
          }
        } catch (emailErr) {
          console.error("[Auth] Failed to send reset email:", emailErr);
        }
      }
      res.json({ success: true });
    } catch (error) {
      if (error.name === "ZodError") {
        res.status(400).json({ error: "Invalid input" });
        return;
      }
      res.json({ success: true });
    }
  });
  app2.post("/api/auth/reset-password", async (req, res) => {
    try {
      const body = resetPasswordInput.parse(req.body);
      const dbConn = await getDb();
      if (!dbConn) {
        res.status(500).json({ error: "An error occurred. Please try again later." });
        return;
      }
      const tokenRows = await dbConn.select().from(passwordResetTokens).where(
        and15(
          eq27(passwordResetTokens.token, body.token),
          gt(passwordResetTokens.expiresAt, /* @__PURE__ */ new Date())
        )
      ).limit(1);
      if (tokenRows.length === 0) {
        res.status(400).json({
          error: "Reset failed. Please request a new password reset link."
        });
        return;
      }
      const resetRecord = tokenRows[0];
      const newHash = await hashPassword(body.newPassword);
      await updateUserPassword(resetRecord.userId, newHash);
      await dbConn.delete(passwordResetTokens).where(eq27(passwordResetTokens.id, resetRecord.id));
      res.json({ success: true });
    } catch (error) {
      if (error.name === "ZodError") {
        res.status(400).json({ error: "Password must be at least 8 characters" });
        return;
      }
      console.error("[Auth] Reset password error:", error);
      res.status(500).json({ error: "An error occurred. Please try again later." });
    }
  });
}

// server/routes/rss.ts
init_db();
import compression from "compression";
function escapeXml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function generateRssFeed(posts, siteUrl) {
  const items = posts.map(
    (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${siteUrl}/blog/${escapeXml(post.slug)}</link>
      <description>${escapeXml(post.excerpt || "")}</description>
      <pubDate>${post.publishedAt ? new Date(post.publishedAt).toUTCString() : ""}</pubDate>
      <guid>${siteUrl}/blog/${escapeXml(post.slug)}</guid>
      <author>${escapeXml(post.author || "WIRO 4x4")}</author>
    </item>`
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>WIRO 4x4 \u2014 Travel Blog</title>
    <link>${siteUrl}/blog</link>
    <description>Travel tips, kosher dining guides, and adventure stories from Northern Thailand</description>
    <language>en</language>
    <atom:link href="${siteUrl}/api/rss" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;
}
function registerRssRoute(app2) {
  app2.use(compression());
  app2.get("/api/rss", async (_req, res) => {
    try {
      const posts = await getAllPublishedBlogPosts();
      const siteUrl = process.env.SITE_URL || "https://www.wiro4x4indochina.com";
      const xml = generateRssFeed(posts, siteUrl);
      res.set("Content-Type", "application/rss+xml; charset=utf-8");
      res.send(xml);
    } catch (err) {
      console.error("[RSS] Failed to generate feed:", err);
      res.status(500).send("Failed to generate RSS feed");
    }
  });
}

// shared/blog/kosherDiningGuide.ts
var KOSHER_DINING_GUIDE = {
  slug: "kosher-dining-guide",
  reviewedAt: "2026-12-06T00:00:00.000Z",
  title: "Kosher Food in Chiang Mai: What to Confirm Before Your Tour",
  titleHe: "\u05D0\u05D5\u05DB\u05DC \u05DB\u05E9\u05E8 \u05D1\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9: \u05DE\u05D4 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D8\u05D9\u05D5\u05DC",
  excerpt: "Plan food for your Chiang Mai tour: check kosher supervision, preparation, packaged meals and Shabbat arrangements before booking.",
  excerptHe: "\u05EA\u05DB\u05E0\u05E0\u05D5 \u05D0\u05D5\u05DB\u05DC \u05DC\u05D8\u05D9\u05D5\u05DC \u05D1\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9: \u05D1\u05D3\u05E7\u05D5 \u05E4\u05D9\u05E7\u05D5\u05D7 \u05DB\u05E9\u05E8\u05D5\u05EA, \u05D4\u05DB\u05E0\u05D4, \u05D0\u05E8\u05D5\u05D7\u05D5\u05EA \u05D0\u05E8\u05D5\u05D6\u05D5\u05EA \u05D5\u05E1\u05D9\u05D3\u05D5\u05E8\u05D9 \u05E9\u05D1\u05EA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4.",
  content: `# Kosher Food in Chiang Mai: What to Confirm Before Your Tour

Reviewed 6 December 2026. This is a planning checklist, not certification of WIRO, a restaurant or a food supplier. Your own kashrut requirements should determine which arrangements you accept.

## Vegetarian does not automatically mean kosher

A vegetarian or vegan menu is not proof of kosher supervision. Ingredients, equipment and preparation can all matter. Chabad explains why a restaurant without meat still requires appropriate supervision. Do not rely on a restaurant's vegetarian label, a guide's reassurance or the absence of pork as evidence that a meal meets your requirements.

Read the primary guidance: [Chabad on restaurants and kosher supervision](https://www.chabad.org/library/article_cdo/aid/82691/jewish/Restaurants-Caterers-etc.htm) and [Chabad on vegan restaurants](https://www.chabad.org/library/article_cdo/aid/547235/jewish/Are-All-Vegan-Restaurants-Kosher.htm).

## Questions to settle before a Chiang Mai day tour

- Tell WIRO your dates, group size, route and required level of kashrut.
- Ask who supplies the food and what supervision or certification applies. Request details you can review yourself.
- Confirm whether food is sealed, how it will be transported and served, and which utensils will be used.
- Ask what the written quote includes, what costs extra and whether bringing your own meals is practical on the chosen route.
- Discuss Shabbat timing and meal arrangements before confirming the itinerary. Do not assume availability on a particular date.

WIRO offers kosher-friendly planning inquiries. That description does not establish a kosher certificate or guarantee that a particular meal arrangement is available. Agree the details before booking. See [kosher-friendly tour planning](/kosher-tours) or [private family tours](/private-family-tours).

## Packaged food and fresh produce

For packaged food, check a certification you accept on the specific product and packaging; do not assume an entire supermarket or brand is kosher. Fresh produce can also require preparation and inspection. Chabad's guidance discusses checking certain vegetables and grains for insects; this guide does not label all fruit and vegetables automatically suitable to eat.

If you need a ruling about a product, kitchen or preparation method, ask your own rabbi or recognized supervising authority. A tour operator's meal-planning help is not a religious ruling.

## Local meals and Shabbat

Use the [official Chabad center directory](https://www.chabad.org/jewish-centers/) to find current contact details, then confirm meals, reservations, opening times and any takeaway arrangements directly. This guide does not publish unverified local schedules, restaurant certification or prices. WIRO is not claiming affiliation with or endorsement by Chabad.

## Send a useful inquiry

Include dates, group size, hotel or pickup area, preferred route and your food and Shabbat requirements. Ask for written confirmation of the provider, supervision, meal handling, timing and total costs. A message is an inquiry; it does not reserve a meal or a tour.

[Contact WIRO to check the arrangements](/contact) or [compare Chiang Mai day tours](/tours).`,
  contentHe: `# \u05D0\u05D5\u05DB\u05DC \u05DB\u05E9\u05E8 \u05D1\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9: \u05DE\u05D4 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D8\u05D9\u05D5\u05DC

\u05E0\u05D1\u05D3\u05E7 \u05D1-6 \u05D1\u05D3\u05E6\u05DE\u05D1\u05E8 2026. \u05D6\u05D4\u05D5 \u05DE\u05D3\u05E8\u05D9\u05DA \u05DC\u05EA\u05DB\u05E0\u05D5\u05DF \u05D5\u05DC\u05D0 \u05EA\u05E2\u05D5\u05D3\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA \u05DC-WIRO, \u05DC\u05DE\u05E1\u05E2\u05D3\u05D4 \u05D0\u05D5 \u05DC\u05E1\u05E4\u05E7 \u05D0\u05D5\u05DB\u05DC. \u05D1\u05D7\u05E8\u05D5 \u05E1\u05D9\u05D3\u05D5\u05E8\u05D9\u05DD \u05E9\u05DE\u05EA\u05D0\u05D9\u05DE\u05D9\u05DD \u05DC\u05D3\u05E8\u05D9\u05E9\u05D5\u05EA \u05D4\u05DB\u05E9\u05E8\u05D5\u05EA \u05D4\u05D0\u05D9\u05E9\u05D9\u05D5\u05EA \u05E9\u05DC\u05DB\u05DD.

## \u05E6\u05DE\u05D7\u05D5\u05E0\u05D9 \u05D0\u05D5 \u05D8\u05D1\u05E2\u05D5\u05E0\u05D9 \u05D0\u05D9\u05E0\u05D5 \u05D1\u05D4\u05DB\u05E8\u05D7 \u05DB\u05E9\u05E8

\u05EA\u05E4\u05E8\u05D9\u05D8 \u05E6\u05DE\u05D7\u05D5\u05E0\u05D9 \u05D0\u05D5 \u05D8\u05D1\u05E2\u05D5\u05E0\u05D9 \u05D0\u05D9\u05E0\u05D5 \u05D4\u05D5\u05DB\u05D7\u05D4 \u05DC\u05E4\u05D9\u05E7\u05D5\u05D7 \u05DB\u05E9\u05E8\u05D5\u05EA. \u05D4\u05DE\u05E8\u05DB\u05D9\u05D1\u05D9\u05DD, \u05D4\u05DB\u05DC\u05D9\u05DD \u05D5\u05D0\u05D5\u05E4\u05DF \u05D4\u05D4\u05DB\u05E0\u05D4 \u05E2\u05E9\u05D5\u05D9\u05D9\u05DD \u05DC\u05D4\u05E9\u05E4\u05D9\u05E2. \u05D7\u05D1\u05F4\u05D3 \u05DE\u05E1\u05D1\u05D9\u05E8 \u05DE\u05D3\u05D5\u05E2 \u05D2\u05DD \u05DE\u05E1\u05E2\u05D3\u05D4 \u05DC\u05DC\u05D0 \u05D1\u05E9\u05E8 \u05D6\u05E7\u05D5\u05E7\u05D4 \u05DC\u05E4\u05D9\u05E7\u05D5\u05D7 \u05DE\u05EA\u05D0\u05D9\u05DD. \u05D0\u05DC \u05EA\u05E1\u05EA\u05DE\u05DB\u05D5 \u05E2\u05DC \u05D4\u05DB\u05D9\u05EA\u05D5\u05D1 \u05E6\u05DE\u05D7\u05D5\u05E0\u05D9, \u05E2\u05DC \u05D4\u05D1\u05D8\u05D7\u05D4 \u05E9\u05DC \u05DE\u05D3\u05E8\u05D9\u05DA \u05D0\u05D5 \u05E2\u05DC \u05D4\u05D9\u05E2\u05D3\u05E8 \u05D1\u05E9\u05E8 \u05D7\u05D6\u05D9\u05E8 \u05DB\u05D4\u05D5\u05DB\u05D7\u05D4 \u05E9\u05D4\u05D0\u05E8\u05D5\u05D7\u05D4 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05DC\u05D3\u05E8\u05D9\u05E9\u05D5\u05EA \u05E9\u05DC\u05DB\u05DD.

\u05DE\u05E7\u05D5\u05E8\u05D5\u05EA \u05E8\u05D0\u05E9\u05D5\u05E0\u05D9\u05D9\u05DD: [\u05D4\u05E0\u05D7\u05D9\u05D5\u05EA \u05D7\u05D1\u05F4\u05D3 \u05DC\u05DE\u05E1\u05E2\u05D3\u05D5\u05EA \u05D5\u05DC\u05E4\u05D9\u05E7\u05D5\u05D7 \u05DB\u05E9\u05E8\u05D5\u05EA](https://www.chabad.org/library/article_cdo/aid/82691/jewish/Restaurants-Caterers-etc.htm) \u05D5[\u05D4\u05E1\u05D1\u05E8 \u05D7\u05D1\u05F4\u05D3 \u05E2\u05DC \u05DE\u05E1\u05E2\u05D3\u05D5\u05EA \u05D8\u05D1\u05E2\u05D5\u05E0\u05D9\u05D5\u05EA](https://www.chabad.org/library/article_cdo/aid/547235/jewish/Are-All-Vegan-Restaurants-Kosher.htm).

## \u05DE\u05D4 \u05DC\u05D1\u05E8\u05E8 \u05DC\u05E4\u05E0\u05D9 \u05D8\u05D9\u05D5\u05DC \u05D9\u05D5\u05DD \u05DE\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9

- \u05E9\u05DC\u05D7\u05D5 \u05DC-WIRO \u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD, \u05DE\u05E1\u05E4\u05E8 \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD, \u05DE\u05E1\u05DC\u05D5\u05DC \u05D5\u05E8\u05DE\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA \u05E0\u05D3\u05E8\u05E9\u05EA.
- \u05E9\u05D0\u05DC\u05D5 \u05DE\u05D9 \u05DE\u05E1\u05E4\u05E7 \u05D0\u05EA \u05D4\u05D0\u05D5\u05DB\u05DC \u05D5\u05D0\u05D9\u05D6\u05D4 \u05E4\u05D9\u05E7\u05D5\u05D7 \u05D0\u05D5 \u05D4\u05DB\u05E9\u05E8 \u05D7\u05DC\u05D9\u05DD \u05E2\u05DC\u05D9\u05D5. \u05D1\u05E7\u05E9\u05D5 \u05E4\u05E8\u05D8\u05D9\u05DD \u05E9\u05D0\u05E4\u05E9\u05E8 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D1\u05E2\u05E6\u05DE\u05DB\u05DD.
- \u05D0\u05E9\u05E8\u05D5 \u05D0\u05DD \u05D4\u05D0\u05D5\u05DB\u05DC \u05D0\u05E8\u05D5\u05D6 \u05D5\u05E1\u05D2\u05D5\u05E8, \u05DB\u05D9\u05E6\u05D3 \u05D4\u05D5\u05D0 \u05D9\u05D5\u05D1\u05DC \u05D5\u05D9\u05D5\u05D2\u05E9 \u05D5\u05D1\u05D0\u05D9\u05DC\u05D5 \u05DB\u05DC\u05D9\u05DD \u05D9\u05E9\u05EA\u05DE\u05E9\u05D5.
- \u05D1\u05D3\u05E7\u05D5 \u05DE\u05D4 \u05DB\u05DC\u05D5\u05DC \u05D1\u05D4\u05E6\u05E2\u05D4 \u05D4\u05DB\u05EA\u05D5\u05D1\u05D4, \u05DE\u05D4 \u05D1\u05EA\u05E9\u05DC\u05D5\u05DD \u05E0\u05D5\u05E1\u05E3 \u05D5\u05D0\u05DD \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D1\u05D9\u05D0 \u05D0\u05E8\u05D5\u05D7\u05D5\u05EA \u05DE\u05E9\u05DC\u05DB\u05DD \u05DC\u05DE\u05E1\u05DC\u05D5\u05DC \u05E9\u05D1\u05D7\u05E8\u05EA\u05DD.
- \u05EA\u05DB\u05E0\u05E0\u05D5 \u05D6\u05DE\u05E0\u05D9 \u05E9\u05D1\u05EA \u05D5\u05D0\u05E8\u05D5\u05D7\u05D5\u05EA \u05DC\u05E4\u05E0\u05D9 \u05D0\u05D9\u05E9\u05D5\u05E8 \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC. \u05D0\u05DC \u05EA\u05E0\u05D9\u05D7\u05D5 \u05E9\u05D9\u05E9 \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05D1\u05EA\u05D0\u05E8\u05D9\u05DA \u05DE\u05E1\u05D5\u05D9\u05DD.

WIRO \u05DE\u05E7\u05D1\u05DC\u05EA \u05E4\u05E0\u05D9\u05D5\u05EA \u05DC\u05EA\u05DB\u05E0\u05D5\u05DF \u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9 \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA. \u05EA\u05D9\u05D0\u05D5\u05E8 \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05EA\u05E2\u05D5\u05D3\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA \u05D0\u05D5 \u05D4\u05EA\u05D7\u05D9\u05D9\u05D1\u05D5\u05EA \u05DC\u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05E9\u05DC \u05E1\u05D9\u05D3\u05D5\u05E8 \u05D0\u05D5\u05DB\u05DC \u05DE\u05E1\u05D5\u05D9\u05DD. \u05D0\u05E9\u05E8\u05D5 \u05D0\u05EA \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4. \u05E8\u05D0\u05D5 [\u05EA\u05DB\u05E0\u05D5\u05DF \u05D8\u05D9\u05D5\u05DC \u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9 \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA](/he/kosher-tours-chiang-mai) \u05D0\u05D5 [\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E4\u05E8\u05D8\u05D9\u05D9\u05DD \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA](/he/private-family-tours-chiang-mai).

## \u05D0\u05D5\u05DB\u05DC \u05D0\u05E8\u05D5\u05D6 \u05D5\u05E4\u05D9\u05E8\u05D5\u05EA \u05D5\u05D9\u05E8\u05E7\u05D5\u05EA

\u05D1\u05D0\u05D5\u05DB\u05DC \u05D0\u05E8\u05D5\u05D6 \u05D1\u05D3\u05E7\u05D5 \u05D4\u05DB\u05E9\u05E8 \u05E9\u05DE\u05E7\u05D5\u05D1\u05DC \u05E2\u05DC\u05D9\u05DB\u05DD \u05E2\u05DC \u05D4\u05DE\u05D5\u05E6\u05E8 \u05D5\u05D4\u05D0\u05E8\u05D9\u05D6\u05D4 \u05D4\u05E1\u05E4\u05E6\u05D9\u05E4\u05D9\u05D9\u05DD. \u05D0\u05DC \u05EA\u05E0\u05D9\u05D7\u05D5 \u05E9\u05DB\u05DC \u05DE\u05D5\u05E6\u05E8\u05D9 \u05D4\u05E1\u05D5\u05E4\u05E8 \u05D0\u05D5 \u05D4\u05DE\u05D5\u05EA\u05D2 \u05DB\u05E9\u05E8\u05D9\u05DD. \u05D2\u05DD \u05EA\u05D5\u05E6\u05E8\u05EA \u05D8\u05E8\u05D9\u05D9\u05D4 \u05E2\u05E9\u05D5\u05D9\u05D4 \u05DC\u05D3\u05E8\u05D5\u05E9 \u05D4\u05DB\u05E0\u05D4 \u05D5\u05D1\u05D3\u05D9\u05E7\u05D4. \u05D4\u05E0\u05D7\u05D9\u05D5\u05EA \u05D7\u05D1\u05F4\u05D3 \u05DE\u05EA\u05D9\u05D9\u05D7\u05E1\u05D5\u05EA \u05DC\u05D1\u05D3\u05D9\u05E7\u05EA \u05D7\u05E8\u05E7\u05D9\u05DD \u05D1\u05D9\u05E8\u05E7\u05D5\u05EA \u05D5\u05D1\u05D3\u05D2\u05E0\u05D9\u05DD \u05DE\u05E1\u05D5\u05D9\u05DE\u05D9\u05DD; \u05DE\u05D3\u05E8\u05D9\u05DA \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05E7\u05D5\u05D1\u05E2 \u05E9\u05DB\u05DC \u05E4\u05E8\u05D9 \u05D0\u05D5 \u05D9\u05E8\u05E7 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D9\u05DD \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA \u05DC\u05D0\u05DB\u05D9\u05DC\u05D4.

\u05DC\u05E9\u05D0\u05DC\u05D4 \u05E2\u05DC \u05DE\u05D5\u05E6\u05E8, \u05DE\u05D8\u05D1\u05D7 \u05D0\u05D5 \u05D3\u05E8\u05DA \u05D4\u05DB\u05E0\u05D4, \u05E4\u05E0\u05D5 \u05DC\u05E8\u05D1 \u05E9\u05DC\u05DB\u05DD \u05D0\u05D5 \u05DC\u05D2\u05D5\u05E3 \u05E4\u05D9\u05E7\u05D5\u05D7 \u05DE\u05D5\u05DB\u05E8. \u05E2\u05D6\u05E8\u05D4 \u05E9\u05DC \u05DE\u05E4\u05E2\u05D9\u05DC \u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05D1\u05EA\u05DB\u05E0\u05D5\u05DF \u05D0\u05E8\u05D5\u05D7\u05D5\u05EA \u05D0\u05D9\u05E0\u05D4 \u05E4\u05E1\u05D9\u05E7\u05D4 \u05D4\u05DC\u05DB\u05EA\u05D9\u05EA.

## \u05D0\u05E8\u05D5\u05D7\u05D5\u05EA \u05DE\u05E7\u05D5\u05DE\u05D9\u05D5\u05EA \u05D5\u05E9\u05D1\u05EA

\u05D4\u05E9\u05EA\u05DE\u05E9\u05D5 \u05D1[\u05DE\u05D3\u05E8\u05D9\u05DA \u05D4\u05DE\u05E8\u05DB\u05D6\u05D9\u05DD \u05D4\u05E8\u05E9\u05DE\u05D9 \u05E9\u05DC \u05D7\u05D1\u05F4\u05D3](https://www.chabad.org/jewish-centers/) \u05DC\u05DE\u05E6\u05D9\u05D0\u05EA \u05E4\u05E8\u05D8\u05D9 \u05E7\u05E9\u05E8 \u05E2\u05D3\u05DB\u05E0\u05D9\u05D9\u05DD. \u05D0\u05E9\u05E8\u05D5 \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA \u05D0\u05E8\u05D5\u05D7\u05D5\u05EA, \u05D4\u05D6\u05DE\u05E0\u05D5\u05EA, \u05E9\u05E2\u05D5\u05EA \u05E4\u05EA\u05D9\u05D7\u05D4 \u05D5\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05DC\u05D0\u05D5\u05DB\u05DC \u05D0\u05E8\u05D5\u05D6. \u05D0\u05D9\u05DF \u05DB\u05D0\u05DF \u05E4\u05E8\u05E1\u05D5\u05DD \u05E9\u05DC \u05E9\u05E2\u05D5\u05EA, \u05D4\u05DB\u05E9\u05E8 \u05DC\u05DE\u05E1\u05E2\u05D3\u05D4 \u05D0\u05D5 \u05DE\u05D7\u05D9\u05E8\u05D9\u05DD \u05E9\u05DC\u05D0 \u05E0\u05D1\u05D3\u05E7\u05D5. WIRO \u05D0\u05D9\u05E0\u05D4 \u05D8\u05D5\u05E2\u05E0\u05EA \u05DC\u05E7\u05E9\u05E8 \u05E8\u05E9\u05DE\u05D9 \u05D0\u05D5 \u05DC\u05D7\u05E1\u05D5\u05EA \u05E9\u05DC \u05D7\u05D1\u05F4\u05D3.

## \u05DE\u05D4 \u05DC\u05DB\u05DC\u05D5\u05DC \u05D1\u05E4\u05E0\u05D9\u05D9\u05D4

\u05E9\u05DC\u05D7\u05D5 \u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD, \u05DE\u05E1\u05E4\u05E8 \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD, \u05DE\u05DC\u05D5\u05DF \u05D0\u05D5 \u05D0\u05D6\u05D5\u05E8 \u05D0\u05D9\u05E1\u05D5\u05E3, \u05DE\u05E1\u05DC\u05D5\u05DC \u05DE\u05D5\u05E2\u05D3\u05E3 \u05D5\u05E6\u05E8\u05DB\u05D9 \u05D0\u05D5\u05DB\u05DC \u05D5\u05E9\u05D1\u05EA. \u05D1\u05E7\u05E9\u05D5 \u05D0\u05D9\u05E9\u05D5\u05E8 \u05DB\u05EA\u05D5\u05D1 \u05DC\u05E1\u05E4\u05E7, \u05DC\u05E4\u05D9\u05E7\u05D5\u05D7, \u05DC\u05D8\u05D9\u05E4\u05D5\u05DC \u05D1\u05D0\u05D5\u05DB\u05DC, \u05DC\u05D6\u05DE\u05E0\u05D9\u05DD \u05D5\u05DC\u05E2\u05DC\u05D5\u05EA \u05D4\u05DB\u05D5\u05DC\u05DC\u05EA. \u05D4\u05D5\u05D3\u05E2\u05D4 \u05D4\u05D9\u05D0 \u05E4\u05E0\u05D9\u05D9\u05D4 \u05DC\u05D1\u05D9\u05E8\u05D5\u05E8 \u05D5\u05D0\u05D9\u05E0\u05D4 \u05D4\u05D6\u05DE\u05E0\u05D4 \u05DE\u05D0\u05D5\u05E9\u05E8\u05EA \u05E9\u05DC \u05D0\u05E8\u05D5\u05D7\u05D4 \u05D0\u05D5 \u05D8\u05D9\u05D5\u05DC.

[\u05E6\u05E8\u05D5 \u05E7\u05E9\u05E8 \u05E2\u05DD WIRO \u05DC\u05D1\u05D3\u05D9\u05E7\u05EA \u05D4\u05E1\u05D9\u05D3\u05D5\u05E8\u05D9\u05DD](/contact) \u05D0\u05D5 [\u05D4\u05E9\u05D5\u05D5 \u05DE\u05E1\u05DC\u05D5\u05DC\u05D9 \u05D9\u05D5\u05DD \u05DE\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9](/tours).`
};
function getReviewedBlogPost(slug) {
  return slug === KOSHER_DINING_GUIDE.slug ? KOSHER_DINING_GUIDE : void 0;
}

// shared/commercialSeo.ts
var COMMERCIAL_SEO_BY_INTENT = {
  kosher: {
    intent: "kosher",
    paths: {
      en: "/kosher-tours",
      he: "/he/kosher-tours-chiang-mai"
    },
    metadata: {
      en: {
        title: "Kosher-Friendly Tours in Chiang Mai for Families",
        description: "Plan a private kosher-friendly 4x4 tour from Chiang Mai with realistic meal logistics, Shabbat-aware timing, and Hebrew or English support."
      },
      he: {
        title: "\u05D8\u05D9\u05D5\u05DC\u05D9 \u05D2\u05F3\u05D9\u05E4\u05D9\u05DD \u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9\u05D9\u05DD \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA \u05D1\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9",
        description: "\u05EA\u05DB\u05E0\u05E0\u05D5 \u05D8\u05D9\u05D5\u05DC 4x4 \u05E4\u05E8\u05D8\u05D9 \u05D5\u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9 \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA \u05DE\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9, \u05E2\u05DD \u05DC\u05D5\u05D2\u05D9\u05E1\u05D8\u05D9\u05E7\u05EA \u05D0\u05D5\u05DB\u05DC \u05DE\u05E6\u05D9\u05D0\u05D5\u05EA\u05D9\u05EA, \u05EA\u05D6\u05DE\u05D5\u05DF \u05E9\u05DE\u05EA\u05D7\u05E9\u05D1 \u05D1\u05E9\u05D1\u05EA \u05D5\u05EA\u05DE\u05D9\u05DB\u05D4 \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA."
      }
    },
    heroImage: "kosher_meal_packages"
  },
  hebrewGuide: {
    intent: "hebrewGuide",
    paths: {
      en: "/hebrew-guide",
      he: "/he/hebrew-guide-chiang-mai"
    },
    metadata: {
      en: {
        title: "Hebrew-Speaking Guide in Chiang Mai for Private Tours",
        description: "Check a Hebrew-speaking guide for a private Chiang Mai 4x4 tour, with family-paced routes and kosher-aware planning when requested."
      },
      he: {
        title: "\u05DE\u05D3\u05E8\u05D9\u05DA \u05D3\u05D5\u05D1\u05E8 \u05E2\u05D1\u05E8\u05D9\u05EA \u05D1\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05DC\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E4\u05E8\u05D8\u05D9\u05D9\u05DD",
        description: "\u05D1\u05D3\u05E7\u05D5 \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05E9\u05DC \u05DE\u05D3\u05E8\u05D9\u05DA \u05D3\u05D5\u05D1\u05E8 \u05E2\u05D1\u05E8\u05D9\u05EA \u05DC\u05D8\u05D9\u05D5\u05DC 4x4 \u05E4\u05E8\u05D8\u05D9 \u05D1\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9, \u05E2\u05DD \u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05D1\u05E7\u05E6\u05D1 \u05DE\u05E9\u05E4\u05D7\u05EA\u05D9 \u05D5\u05EA\u05DB\u05E0\u05D5\u05DF \u05DB\u05E9\u05E8\u05D5\u05EA \u05DC\u05E4\u05D9 \u05D4\u05E6\u05D5\u05E8\u05DA."
      }
    },
    heroImage: "guide_wiro"
  },
  family: {
    intent: "family",
    paths: {
      en: "/private-family-tours",
      he: "/he/private-family-tours-chiang-mai"
    },
    metadata: {
      en: {
        title: "Private Family 4x4 Tours in Chiang Mai",
        description: "Compare private family 4x4 routes from Chiang Mai with flexible pacing, hotel pickup, clear inclusions, and English or Hebrew planning."
      },
      he: {
        title: "\u05D8\u05D9\u05D5\u05DC\u05D9 4x4 \u05E4\u05E8\u05D8\u05D9\u05D9\u05DD \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05D1\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9",
        description: "\u05D4\u05E9\u05D5\u05D5 \u05DE\u05E1\u05DC\u05D5\u05DC\u05D9 4x4 \u05E4\u05E8\u05D8\u05D9\u05D9\u05DD \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05DE\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9, \u05E2\u05DD \u05E7\u05E6\u05D1 \u05D2\u05DE\u05D9\u05E9, \u05D0\u05D9\u05E1\u05D5\u05E3 \u05DE\u05D4\u05DE\u05DC\u05D5\u05DF, \u05E4\u05D9\u05E8\u05D5\u05D8 \u05D1\u05E8\u05D5\u05E8 \u05D5\u05EA\u05DB\u05E0\u05D5\u05DF \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA \u05D0\u05D5 \u05D1\u05D0\u05E0\u05D2\u05DC\u05D9\u05EA."
      }
    },
    heroImage: "tourists_with_4x4"
  }
};
var COMMERCIAL_SEO_ROUTE_PAIRS = Object.values(
  COMMERCIAL_SEO_BY_INTENT
);
function getCommercialSeoRoute(path2) {
  for (const pair of COMMERCIAL_SEO_ROUTE_PAIRS) {
    if (pair.paths.en === path2) return { pair, language: "en" };
    if (pair.paths.he === path2) return { pair, language: "he" };
  }
  return null;
}

// shared/schemas.ts
import { z as z2 } from "zod";

// shared/whatsappAttribution.ts
var WHATSAPP_SOURCES = [
  {
    code: "GROUP-CONTACT-EN",
    page: "/",
    placement: "contact-options",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "GROUP-CONTACT-HE",
    page: "/",
    placement: "contact-options",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "MOTORCYCLE-CONTACT-EN",
    page: "/motorcycle-tours",
    placement: "contact-options",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "MOTORCYCLE-CONTACT-HE",
    page: "/motorcycle-tours",
    placement: "contact-options",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "SAMOENG-GUIDE-EN",
    page: "/motorcycle-tours/samoeng-loop",
    placement: "route-guide",
    language: "en",
    channelFallback: "organic"
  },
  {
    code: "SAMOENG-GUIDE-HE",
    page: "/motorcycle-tours/samoeng-loop",
    placement: "route-guide",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "MAE-HONG-SON-GUIDE-EN",
    page: "/motorcycle-tours/mae-hong-son-loop",
    placement: "route-guide",
    language: "en",
    channelFallback: "organic"
  },
  {
    code: "MAE-HONG-SON-GUIDE-HE",
    page: "/motorcycle-tours/mae-hong-son-loop",
    placement: "route-guide",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "HOME-HERO-EN",
    page: "/",
    placement: "hero",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "HOME-HERO-HE",
    page: "/",
    placement: "hero",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "GLOBAL-HEADER-EN",
    page: "global",
    placement: "header",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "GLOBAL-HEADER-HE",
    page: "global",
    placement: "header",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "GLOBAL-FLOAT-EN",
    page: "global",
    placement: "floating",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "HOME-FLOAT-HE",
    page: "/",
    placement: "floating",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "GLOBAL-FLOAT-HE",
    page: "global",
    placement: "floating",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "HOME-INQUIRY-EN",
    page: "/",
    placement: "inquiry-form",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "HOME-INQUIRY-HE",
    page: "/",
    placement: "inquiry-form",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "GLOBAL-FOOTER-EN",
    page: "global",
    placement: "footer",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "GLOBAL-FOOTER-HE",
    page: "global",
    placement: "footer",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "ESTIMATE-V2-SAVE-EN",
    page: "/estimate-v2",
    placement: "save-estimate",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "ESTIMATE-V2-SAVE-HE",
    page: "/estimate-v2",
    placement: "save-estimate",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "CHAT-HANDOFF-EN",
    page: "global",
    placement: "chat-handoff",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "CHAT-HANDOFF-HE",
    page: "global",
    placement: "chat-handoff",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "BLOG-CTA-EN",
    page: "/blog/:slug",
    placement: "article-cta",
    language: "en",
    channelFallback: "organic"
  },
  {
    code: "BLOG-CTA-HE",
    page: "/blog/:slug",
    placement: "article-cta",
    language: "he",
    channelFallback: "organic"
  },
  {
    code: "KOSHER-PAGE-EN",
    page: "/kosher-tours",
    placement: "page",
    language: "en",
    channelFallback: "organic"
  },
  {
    code: "KOSHER-PAGE-HE",
    page: "/he/kosher-tours-chiang-mai",
    placement: "page",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "HEBREW-GUIDE-EN",
    page: "/hebrew-guide",
    placement: "page",
    language: "en",
    channelFallback: "organic"
  },
  {
    code: "HEBREW-GUIDE-HE",
    page: "/he/hebrew-guide-chiang-mai",
    placement: "page",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "TOUR-DETAIL-EN",
    page: "/tours/:slug",
    placement: "booking",
    language: "en",
    channelFallback: "organic"
  },
  {
    code: "TOUR-DETAIL-HE",
    page: "/tours/:slug",
    placement: "booking",
    language: "he",
    channelFallback: "organic"
  },
  {
    code: "TOURS-LIST-EN",
    page: "/tours",
    placement: "page-end",
    language: "en",
    channelFallback: "organic"
  },
  {
    code: "TOURS-LIST-HE",
    page: "/tours",
    placement: "page-end",
    language: "he",
    channelFallback: "organic"
  },
  {
    code: "PACKAGES-END-EN",
    page: "/packages",
    placement: "page-end",
    language: "en",
    channelFallback: "organic"
  },
  {
    code: "PACKAGES-END-HE",
    page: "/packages",
    placement: "page-end",
    language: "he",
    channelFallback: "organic"
  },
  {
    code: "PRICING-TOUR-EN",
    page: "/pricing",
    placement: "tour-card",
    language: "en",
    channelFallback: "organic"
  },
  {
    code: "PRICING-TOUR-HE",
    page: "/pricing",
    placement: "tour-card",
    language: "he",
    channelFallback: "organic"
  },
  {
    code: "PRICING-PACKAGE-EN",
    page: "/pricing",
    placement: "package-card",
    language: "en",
    channelFallback: "organic"
  },
  {
    code: "PRICING-PACKAGE-HE",
    page: "/pricing",
    placement: "package-card",
    language: "he",
    channelFallback: "organic"
  },
  {
    code: "PACKAGES-REQUEST-EN",
    page: "/packages",
    placement: "builder-result",
    language: "en",
    channelFallback: "organic"
  },
  {
    code: "PACKAGES-REQUEST-HE",
    page: "/packages",
    placement: "builder-result",
    language: "he",
    channelFallback: "organic"
  },
  {
    code: "PACKAGE-DETAIL-EN",
    page: "/packages/:slug",
    placement: "booking",
    language: "en",
    channelFallback: "organic"
  },
  {
    code: "PACKAGE-DETAIL-HE",
    page: "/packages/:slug",
    placement: "booking",
    language: "he",
    channelFallback: "organic"
  },
  {
    code: "BOOKING-QUICK-EN",
    page: "/book",
    placement: "quick-availability",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "BOOKING-QUICK-HE",
    page: "/book",
    placement: "quick-availability",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "BOOKING-SUBMIT-EN",
    page: "/book",
    placement: "submit-success",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "BOOKING-SUBMIT-HE",
    page: "/book",
    placement: "submit-success",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "BOOKING-SUCCESS-EN",
    page: "/booking/success",
    placement: "contact",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "BOOKING-SUCCESS-HE",
    page: "/booking/success",
    placement: "contact",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "BOOKING-CANCEL-EN",
    page: "/booking/cancel",
    placement: "contact",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "BOOKING-CANCEL-HE",
    page: "/booking/cancel",
    placement: "contact",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "TRIP-ALBUM-EN",
    page: "/album/:token",
    placement: "contact",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "TRIP-ALBUM-HE",
    page: "/album/:token",
    placement: "contact",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "FAQ-PAGE-EN",
    page: "/faq",
    placement: "page-cta",
    language: "en",
    channelFallback: "organic"
  },
  {
    code: "FAQ-PAGE-HE",
    page: "/faq",
    placement: "page-cta",
    language: "he",
    channelFallback: "organic"
  },
  {
    code: "CONTACT-CARD-EN",
    page: "/contact",
    placement: "contact-card",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "CONTACT-CARD-HE",
    page: "/contact",
    placement: "contact-card",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "CONTACT-SUCCESS-EN",
    page: "/contact",
    placement: "form-success",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "CONTACT-SUCCESS-HE",
    page: "/contact",
    placement: "form-success",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "CAR-RENTAL-EN",
    page: "/car-rental",
    placement: "inquiry",
    language: "en",
    channelFallback: "organic"
  },
  {
    code: "CAR-RENTAL-HE",
    page: "/car-rental",
    placement: "inquiry",
    language: "he",
    channelFallback: "organic"
  },
  {
    code: "ACCESSIBLE-PAGE-EN",
    page: "/accessible-tours",
    placement: "page",
    language: "en",
    channelFallback: "organic"
  },
  {
    code: "ACCESSIBLE-PAGE-HE",
    page: "/accessible-tours",
    placement: "page",
    language: "he",
    channelFallback: "organic"
  },
  {
    code: "FAMILY-PAGE-EN",
    page: "/private-family-tours",
    placement: "page",
    language: "en",
    channelFallback: "direct"
  },
  {
    code: "FAMILY-PAGE-HE",
    page: "/he/private-family-tours-chiang-mai",
    placement: "page",
    language: "he",
    channelFallback: "direct"
  },
  {
    code: "TOUR-DOI-INTHANON-EN",
    page: "/tours/doi-inthanon-roof-of-thailand",
    placement: "tour",
    language: "en",
    channelFallback: "direct"
  }
];
function getWhatsAppSource(code) {
  return WHATSAPP_SOURCES.find((source) => source.code === code);
}
function isWhatsAppSourceCode(code) {
  return getWhatsAppSource(code) !== void 0;
}
var CHANNEL_MAX_LENGTH = 24;
var UTM_MAX_LENGTH = 64;
var LANDING_PATH_MAX_LENGTH = 240;
var MAX_ATTRIBUTION_DECODE_PASSES = 4;
function isSensitiveOrStructural(value) {
  return /[^\s/@]+@[^\s/@]+\.[^\s/@]+/.test(value) || /\d(?:[\s()+.-]*\d){6,}/.test(value) || /:\/\//.test(value) || /[\[\]|\r\n\uFFFD]/.test(value);
}
function decodeAndValidateAttributionValue(value) {
  let decoded = value;
  for (let pass = 0; pass < MAX_ATTRIBUTION_DECODE_PASSES; pass += 1) {
    if (!decoded.includes("%")) {
      return isSensitiveOrStructural(decoded) ? null : decoded;
    }
    try {
      decoded = decodeURIComponent(decoded);
    } catch {
      return null;
    }
  }
  return decoded.includes("%") || isSensitiveOrStructural(decoded) ? null : decoded;
}
function normalizeToken(value, maxLength, field) {
  if (value == null || value.trim() === "") return "-";
  const decoded = decodeAndValidateAttributionValue(value);
  if (decoded === null) throw new Error(`${field} contains disallowed data`);
  if (decoded.length > maxLength)
    throw new Error(`${field} exceeds maximum length`);
  const normalized = decoded.trim().toLowerCase().replace(/[^a-z0-9._~-]+/g, "-").replace(/^-+|-+$/g, "");
  return normalized || "-";
}
function normalizeLandingPath(value) {
  if (value == null || value.trim() === "") return "-";
  if (value.length > LANDING_PATH_MAX_LENGTH) {
    throw new Error("landingPath exceeds maximum length");
  }
  const decoded = decodeAndValidateAttributionValue(value);
  if (!decoded?.startsWith("/") || /[?#]/.test(decoded)) {
    throw new Error("landingPath contains disallowed data");
  }
  const normalized = decoded.replace(/[^A-Za-z0-9/_~.-]+/g, "-");
  return encodeURIComponent(normalized);
}
function parseCanonicalToken(raw, maxLength, field) {
  if (raw === "-") return null;
  if (!/^[a-z0-9._~-]+$/.test(raw)) return null;
  try {
    return normalizeToken(raw, maxLength, field) === raw ? raw : null;
  } catch {
    return null;
  }
}
function parseCanonicalLanding(raw) {
  if (raw === "-") return null;
  if (!/^[A-Za-z0-9._~%-]+$/.test(raw)) return null;
  try {
    const decoded = decodeURIComponent(raw);
    return normalizeLandingPath(decoded) === raw ? decoded : null;
  } catch {
    return null;
  }
}
function parseAttributionCapsule(capsule) {
  if (!capsule.startsWith("[WIRO:") || !capsule.endsWith("]")) return null;
  const parts = capsule.slice(1, -1).split("|");
  if (parts.length !== 7 || parts[0] !== "WIRO:v1") return null;
  const [
    ,
    sourceCode,
    rawChannel,
    rawSource,
    rawMedium,
    rawCampaign,
    rawLanding
  ] = parts;
  if (!isWhatsAppSourceCode(sourceCode)) return null;
  const channel = parseCanonicalToken(
    rawChannel,
    CHANNEL_MAX_LENGTH,
    "channel"
  );
  const utmSource = parseCanonicalToken(rawSource, UTM_MAX_LENGTH, "utmSource");
  const utmMedium = parseCanonicalToken(rawMedium, UTM_MAX_LENGTH, "utmMedium");
  const utmCampaign = parseCanonicalToken(
    rawCampaign,
    UTM_MAX_LENGTH,
    "utmCampaign"
  );
  const landingPath = parseCanonicalLanding(rawLanding);
  if (channel === null || rawSource !== "-" && utmSource === null || rawMedium !== "-" && utmMedium === null || rawCampaign !== "-" && utmCampaign === null || rawLanding !== "-" && landingPath === null) {
    return null;
  }
  return {
    version: "v1",
    sourceCode,
    channel,
    utmSource,
    utmMedium,
    utmCampaign,
    landingPath
  };
}

// shared/schemas.ts
var noHtml = (val) => !/<[^>]*>/g.test(val);
var CONTENT_SLUG_PATTERN = /^[a-z0-9-]+$/;
var TOUR_AND_PACKAGE_SLUG_MAX_LENGTH = 255;
var BLOG_SLUG_MAX_LENGTH = 500;
function canonicalContentSlugSchema(maxLength) {
  return z2.string().min(1, "Slug is required").max(maxLength, `Slug must be at most ${maxLength} characters`).regex(
    CONTENT_SLUG_PATTERN,
    "Slug may contain only lowercase letters, numbers, and hyphens"
  );
}
var tourAndPackageSlugSchema = canonicalContentSlugSchema(
  TOUR_AND_PACKAGE_SLUG_MAX_LENGTH
);
var blogSlugSchema = canonicalContentSlugSchema(BLOG_SLUG_MAX_LENGTH);
function isCanonicalTourOrPackageSlug(slug) {
  return tourAndPackageSlugSchema.safeParse(slug).success;
}
function isCanonicalBlogSlug(slug) {
  return blogSlugSchema.safeParse(slug).success;
}
var bookingInputSchema = z2.object({
  contactName: z2.string().min(1, "Name is required").max(200).refine(noHtml, "HTML tags are not allowed"),
  contactEmail: z2.string().email("Invalid email").optional().or(z2.literal("")),
  contactPhone: z2.string().min(1, "Phone is required"),
  contactWhatsApp: z2.string().optional(),
  agentName: z2.string().max(200).optional(),
  arrivalDate: z2.string().transform((s) => new Date(s)),
  departureDate: z2.string().transform((s) => new Date(s)),
  numberOfAdults: z2.number().min(1).default(1),
  hasChildren: z2.boolean().default(false),
  numberOfChildren: z2.number().optional(),
  childrenAges: z2.string().optional(),
  includesHotels: z2.boolean().default(false),
  hotelPreferences: z2.optional(
    z2.string().max(500).refine(noHtml, "HTML tags are not allowed")
  ),
  includesGuide: z2.boolean().default(false),
  includesTrip: z2.boolean().default(false),
  includesAttractions: z2.boolean().default(false),
  selectedAttractions: z2.string().optional(),
  includesFood: z2.boolean().default(false),
  foodPreferences: z2.optional(
    z2.string().max(500).refine(noHtml, "HTML tags are not allowed")
  ),
  needsShabbatHotel: z2.boolean().default(false),
  shabbatHotel: z2.string().optional(),
  pickupPoint: z2.string().min(1, "Pickup point is required"),
  customPickupLocation: z2.string().max(500).optional(),
  dropoffPoint: z2.string().min(1, "Dropoff point is required"),
  customDropoffLocation: z2.string().max(500).optional(),
  suggestedDestinations: z2.string().max(500).optional(),
  specialRequests: z2.optional(
    z2.string().max(1e3).refine(noHtml, "HTML tags are not allowed")
  ),
  dietaryRestrictions: z2.optional(
    z2.string().max(500).refine(noHtml, "HTML tags are not allowed")
  ),
  budget: z2.string().optional(),
  source: z2.string().default("website"),
  utmSource: z2.string().optional(),
  utmMedium: z2.string().optional(),
  utmCampaign: z2.string().optional()
});
var agentInputSchema = z2.object({
  name: z2.string().min(1, "Name is required"),
  email: z2.string().email("Invalid email"),
  phone: z2.string().min(1, "Phone is required"),
  whatsapp: z2.string().optional(),
  specialties: z2.string().optional(),
  languages: z2.string().optional(),
  status: z2.enum(["active", "inactive", "on_leave"]).default("active"),
  notes: z2.string().max(500).optional()
});
var leadInputSchema = z2.object({
  name: z2.string().min(1, "Name is required"),
  email: z2.string().email("Invalid email"),
  phone: z2.string().optional(),
  source: z2.string().default("website"),
  interestedTours: z2.string().optional(),
  message: z2.optional(
    z2.string().max(1e3).refine(noHtml, "HTML tags are not allowed")
  )
});
var leadStatusSchema = z2.enum([
  "new",
  "contacted",
  "quoted",
  "converted",
  "lost"
]);
var whatsappSourceCodeSchema = z2.string().refine(isWhatsAppSourceCode, "Unknown WhatsApp source code");
var attributionCapsuleSchema = z2.string().max(600).refine(
  (capsule) => parseAttributionCapsule(capsule) !== null,
  "Invalid attribution capsule"
);
function isValidIsoDate(value) {
  const date2 = /* @__PURE__ */ new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date2.getTime()) && date2.toISOString().slice(0, 10) === value;
}
var travelDateSchema = z2.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid travel date").refine(isValidIsoDate, {
  message: "Invalid travel date"
}).refine((value) => value >= "2020-01-01" && value <= "2100-12-31", {
  message: "Travel date must be between 2020-01-01 and 2100-12-31"
}).transform((value) => /* @__PURE__ */ new Date(`${value}T00:00:00.000Z`));
var leadGroupSizeSchema = z2.number().int().positive().max(200);
var estimatedValueThbSchema = z2.number().int().nonnegative().max(2147483647);
var adminLeadInputSchema = z2.object({
  name: z2.string().trim().min(1, "Name or WhatsApp label is required").max(255).refine(noHtml, "HTML tags are not allowed"),
  phone: z2.string().trim().min(1, "Phone is required").max(50),
  email: z2.string().email("Invalid email").optional().or(z2.literal("")),
  attributionCapsule: attributionCapsuleSchema.optional(),
  sourceCode: whatsappSourceCodeSchema.optional(),
  language: z2.enum(["en", "he"]).optional(),
  interestedTours: z2.string().max(2e3).optional(),
  message: z2.optional(
    z2.string().max(1e3).refine(noHtml, "HTML tags are not allowed")
  ),
  status: leadStatusSchema.default("new"),
  travelDate: travelDateSchema.optional(),
  groupSize: leadGroupSizeSchema.optional(),
  estimatedValueThb: estimatedValueThbSchema.optional(),
  lostReason: z2.string().trim().min(1).max(1e3).optional()
}).superRefine((input, ctx) => {
  if (input.status === "lost" && !input.lostReason) {
    ctx.addIssue({
      code: "custom",
      path: ["lostReason"],
      message: "Lost reason is required when status is lost"
    });
  }
});
var adminLeadUpdateSchema = z2.object({
  status: leadStatusSchema.optional(),
  convertedToBookingId: z2.number().int().positive().nullable().optional(),
  notes: z2.string().max(5e3).nullable().optional(),
  attributionCapsule: attributionCapsuleSchema.optional(),
  sourceCode: whatsappSourceCodeSchema.nullable().optional(),
  language: z2.enum(["en", "he"]).nullable().optional(),
  travelDate: travelDateSchema.nullable().optional(),
  groupSize: leadGroupSizeSchema.nullable().optional(),
  estimatedValueThb: estimatedValueThbSchema.nullable().optional(),
  lostReason: z2.string().trim().min(1).max(1e3).nullable().optional(),
  completed: z2.boolean().optional()
});
var financialRecordInputSchema = z2.object({
  bookingId: z2.number(),
  type: z2.enum(["revenue", "cost", "refund"]),
  category: z2.string().min(1, "Category is required"),
  amount: z2.number(),
  currency: z2.string().default("THB"),
  description: z2.string().optional(),
  paymentMethod: z2.string().optional(),
  paymentDate: z2.string().optional().transform((s) => s ? new Date(s) : void 0),
  notes: z2.string().optional()
});
var tourInputSchema = z2.object({
  name: z2.string().min(1, "Name is required"),
  nameHe: z2.string().min(1, "Hebrew name is required"),
  slug: tourAndPackageSlugSchema.optional(),
  description: z2.string().min(1, "Description is required"),
  descriptionHe: z2.string().min(1, "Hebrew description is required"),
  duration: z2.string().min(1, "Duration is required"),
  difficulty: z2.enum(["easy", "moderate", "challenging"]).default("moderate"),
  price: z2.number().min(0, "Price must be positive"),
  groupMinSize: z2.number().min(1).default(1),
  groupMaxSize: z2.number().min(1).default(10),
  imageUrl: z2.string().min(1, "Image URL is required"),
  highlights: z2.string().optional(),
  highlightsHe: z2.string().optional(),
  includedItems: z2.string().optional(),
  itinerary: z2.string().optional(),
  isKosher: z2.boolean().default(true),
  isPrivate: z2.boolean().default(true),
  isShabbatOk: z2.boolean().default(true),
  isActive: z2.boolean().default(true),
  sortOrder: z2.number().default(0)
});
var reviewInputSchema = z2.object({
  bookingId: z2.number().optional(),
  reviewRequestId: z2.number().optional(),
  name: z2.string().min(1, "Name is required"),
  email: z2.string().email("Invalid email"),
  rating: z2.number().min(1).max(5),
  text: z2.string().min(1, "Review text is required").max(2e3).refine(noHtml, "HTML tags are not allowed"),
  tourType: z2.string().optional(),
  source: z2.string().max(50).optional()
});
var blogPostInputSchema = z2.object({
  title: z2.string().min(1),
  titleHe: z2.string().optional(),
  slug: blogSlugSchema,
  excerpt: z2.string().optional(),
  excerptHe: z2.string().optional(),
  content: z2.string().min(1),
  contentHe: z2.string().optional(),
  coverImage: z2.string().optional(),
  category: z2.string().optional(),
  tags: z2.string().optional(),
  isPublished: z2.boolean().optional(),
  scheduledAt: z2.string().optional(),
  // ISO datetime string for scheduled publishing
  author: z2.string().optional()
});
var tourPackageInputSchema = z2.object({
  name: z2.string().min(1, "Name is required").max(255),
  nameHe: z2.string().min(1, "Hebrew name is required").max(255),
  slug: tourAndPackageSlugSchema.optional(),
  description: z2.string().optional(),
  descriptionHe: z2.string().optional(),
  tourSlugs: z2.array(z2.string().min(1)).min(2, "At least 2 tours required").max(5, "Maximum 5 tours"),
  discountPercent: z2.number().min(0).max(50).nullable().optional(),
  coverImage: z2.string().optional(),
  isPublished: z2.boolean().optional()
});
var createCheckoutSchema = z2.object({
  bookingId: z2.number(),
  amount: z2.number().positive(),
  type: z2.enum(["deposit", "balance", "full"])
});
var refundSchema = z2.object({
  paymentId: z2.number(),
  amount: z2.number().positive().optional(),
  reason: z2.string().optional()
});
var verifySessionSchema = z2.object({
  sessionId: z2.string()
});
var paginationInput = z2.object({
  page: z2.number().min(1).default(1),
  pageSize: z2.number().min(1).max(100).default(20)
});
var customerInputSchema = z2.object({
  name: z2.string().min(1, "Name is required").max(255),
  email: z2.string().email("Invalid email").optional().or(z2.literal("")),
  phone: z2.string().max(50).optional(),
  whatsapp: z2.string().max(50).optional(),
  language: z2.enum(["en", "he"]).default("en"),
  stage: z2.enum(["prospect", "active", "completed", "vip", "inactive"]).default("prospect"),
  source: z2.string().max(100).default("website"),
  tags: z2.string().optional(),
  // JSON array string
  notes: z2.string().max(2e3).optional()
});
var customerActivityInputSchema = z2.object({
  customerId: z2.number(),
  type: z2.enum([
    "note",
    "call",
    "whatsapp",
    "email",
    "follow_up",
    "status_change"
  ]),
  content: z2.string().min(1, "Content is required").max(2e3),
  dueDate: z2.string().optional().transform((s) => s ? new Date(s) : void 0),
  createdBy: z2.string().optional()
});
var updateUserRoleSchema = z2.object({
  userId: z2.number(),
  role: z2.enum(["user", "admin", "owner", "manager", "agent"])
});
var settingsUpdateSchema = z2.object({
  key: z2.string().min(1).max(100),
  value: z2.unknown()
});
var bookingDraftInputSchema = z2.object({
  contactName: z2.string().optional(),
  contactEmail: z2.string().email().optional().or(z2.literal("")),
  contactPhone: z2.string().optional(),
  formData: z2.string(),
  // JSON string
  tourSlug: z2.string().optional()
});
var invoiceInputSchema = z2.object({
  bookingId: z2.number().optional(),
  type: z2.enum(["tax_invoice", "receipt", "wht_certificate"]),
  customerName: z2.string().min(1, "Customer name is required").max(255),
  customerAddress: z2.string().max(1e3).optional(),
  customerTaxId: z2.string().max(50).optional(),
  currency: z2.enum(["THB", "ILS", "USD"]).default("THB"),
  subtotal: z2.number().min(0),
  vatAmount: z2.number().default(0),
  whtRate: z2.number().min(0).max(500).default(0),
  whtAmount: z2.number().default(0),
  totalAmount: z2.number().min(0),
  fxRate: z2.string().optional(),
  thbEquivalent: z2.number().optional(),
  paymentMethod: z2.string().max(50).optional(),
  lineItems: z2.string().optional(),
  notes: z2.string().max(2e3).optional()
});
var accountingEntryInputSchema = z2.object({
  date: z2.string().transform((s) => new Date(s)),
  accountCode: z2.string().min(5).max(10),
  description: z2.string().min(1, "Description is required").max(500),
  debit: z2.number().min(0).default(0),
  credit: z2.number().min(0).default(0),
  currency: z2.enum(["THB", "ILS", "USD"]).default("THB"),
  originalAmount: z2.number().optional(),
  fxRate: z2.string().optional(),
  bookingId: z2.number().optional(),
  invoiceId: z2.number().optional(),
  vendorPayee: z2.string().max(255).optional(),
  documentRef: z2.string().max(100).optional()
});
var taxFilingInputSchema = z2.object({
  type: z2.enum(["vat_pp30", "wht_pnd3", "wht_pnd53", "cit_pnd50", "cit_pnd51"]),
  period: z2.string().min(4).max(20),
  dueDate: z2.string().transform((s) => new Date(s)),
  outputVat: z2.number().optional(),
  inputVat: z2.number().optional(),
  netVat: z2.number().optional(),
  whtTotal: z2.number().optional(),
  taxableIncome: z2.number().optional(),
  taxAmount: z2.number().optional(),
  notes: z2.string().max(2e3).optional()
});
var inventoryInputSchema = z2.object({
  name: z2.string().min(1, "Name is required").max(255),
  category: z2.enum(["vehicle", "equipment", "supplies"]),
  description: z2.string().max(1e3).optional(),
  purchaseDate: z2.string().optional().transform((s) => s ? new Date(s) : void 0),
  purchaseCost: z2.number().min(0).optional(),
  currentValue: z2.number().min(0).optional(),
  usefulLifeMonths: z2.number().min(1).optional(),
  condition: z2.enum(["new", "good", "fair", "poor", "retired"]).default("good"),
  quantity: z2.number().min(0).default(1),
  location: z2.string().max(255).optional(),
  notes: z2.string().max(2e3).optional()
});
var manualPaymentInputSchema = z2.object({
  bookingId: z2.number(),
  amount: z2.number().positive(),
  currency: z2.string().default("THB"),
  paymentMethod: z2.enum([
    "bank_transfer",
    "promptpay",
    "cash",
    "bit",
    "wire",
    "other"
  ]),
  notes: z2.string().optional()
});
var estimateEmailInputSchema = z2.object({
  email: z2.string().email("Valid email required"),
  selectedTours: z2.array(
    z2.object({
      slug: z2.string(),
      nameEn: z2.string(),
      nameHe: z2.string(),
      basePrice: z2.number()
    })
  ),
  adults: z2.number().min(1),
  children: z2.array(z2.number().min(0).max(17)),
  arrivalDate: z2.string(),
  departureDate: z2.string(),
  includesHotels: z2.boolean(),
  includesFood: z2.boolean(),
  includesAttractions: z2.boolean(),
  attractionCount: z2.number().min(1),
  needsShabbatHotel: z2.boolean(),
  total: z2.number(),
  language: z2.enum(["en", "he"])
});
var userPhotoSubmissionSchema = z2.object({
  name: z2.string().min(1, "Name is required").max(255).refine(noHtml, "HTML tags are not allowed"),
  email: z2.string().email("Invalid email"),
  title: z2.string().min(1, "Caption is required").max(255).refine(noHtml, "HTML tags are not allowed"),
  category: z2.enum([
    "tours",
    "vehicles",
    "destinations",
    "activities",
    "food",
    "accommodation",
    "other"
  ]).default("other"),
  tourDate: z2.string().max(50).optional()
});

// shared/seoFallbackContent.ts
var CORE_TOUR_SLUGS = [
  "doi-inthanon-roof-of-thailand",
  "mae-kampong-hidden-village",
  "maerim-sticky-waterfalls",
  "doi-suthep-pui-beyond-temple",
  "mae-wang-jungle-wilderness",
  "samoeng-loop-mountain-circuit"
];
var FALLBACK_BLOG_POSTS = [
  {
    slug: "kosher-dining-guide",
    updatedAt: KOSHER_DINING_GUIDE.reviewedAt,
    title: KOSHER_DINING_GUIDE.title,
    titleHe: KOSHER_DINING_GUIDE.titleHe,
    excerpt: KOSHER_DINING_GUIDE.excerpt,
    excerptHe: KOSHER_DINING_GUIDE.excerptHe,
    coverImage: "/images/optimized/village_hamlet_rice_fields.jpg",
    category: "Food & Kosher",
    tags: "kosher,food,chiang-mai,shabbat",
    publishedAt: "2024-12-07"
  },
  {
    slug: "israeli-traveler-tips",
    title: "Israeli Traveler Tips for Southeast Asia",
    titleHe: "\u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05D4\u05E9\u05DC\u05DD \u05DC\u05DE\u05D8\u05D9\u05D9\u05DC \u05D4\u05D9\u05E9\u05E8\u05D0\u05DC\u05D9 \u05D1\u05D3\u05E8\u05D5\u05DD \u05DE\u05D6\u05E8\u05D7 \u05D0\u05E1\u05D9\u05D4",
    excerpt: "Prepare for Northern Thailand and neighboring countries with practical advice on documents, transport, cultural respect, Shabbat planning, and rural travel.",
    excerptHe: "\u05D4\u05EA\u05DB\u05D5\u05E0\u05E0\u05D5 \u05DC\u05E6\u05E4\u05D5\u05DF \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3 \u05D5\u05DC\u05DE\u05D3\u05D9\u05E0\u05D5\u05EA \u05D4\u05E9\u05DB\u05E0\u05D5\u05EA \u05E2\u05DD \u05D8\u05D9\u05E4\u05D9\u05DD \u05DE\u05E2\u05E9\u05D9\u05D9\u05DD \u05E2\u05DC \u05DE\u05E1\u05DE\u05DB\u05D9\u05DD, \u05EA\u05D7\u05D1\u05D5\u05E8\u05D4, \u05DB\u05D1\u05D5\u05D3 \u05DC\u05EA\u05E8\u05D1\u05D5\u05EA, \u05E9\u05D1\u05EA \u05D5\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05D1\u05D0\u05D6\u05D5\u05E8\u05D9\u05DD \u05DB\u05E4\u05E8\u05D9\u05D9\u05DD.",
    coverImage: "/images/optimized/waterfall_lush_jungle.jpg",
    category: "Travel Tips",
    tags: "travel-tips,israel,southeast-asia,planning",
    publishedAt: "2024-12-07"
  },
  {
    slug: "cultural-etiquette",
    title: "Cultural Etiquette Guide for Indochina",
    titleHe: "\u05D0\u05D9\u05DA \u05DC\u05D4\u05EA\u05E0\u05D4\u05D2 \u05D1\u05D0\u05D9\u05E0\u05D3\u05D5\u05E1\u05D9\u05DF -- \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05D4\u05EA\u05E8\u05D1\u05D5\u05EA\u05D9",
    excerpt: "Travel respectfully through Thailand, Laos, and Vietnam with practical guidance for temples, villages, photography, markets, and local customs.",
    excerptHe: "\u05D8\u05D9\u05D9\u05DC\u05D5 \u05D1\u05DB\u05D1\u05D5\u05D3 \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3, \u05DC\u05D0\u05D5\u05E1 \u05D5\u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DD \u05E2\u05DD \u05DB\u05DC\u05DC\u05D9\u05DD \u05DE\u05E2\u05E9\u05D9\u05D9\u05DD \u05DC\u05DE\u05E7\u05D3\u05E9\u05D9\u05DD, \u05DB\u05E4\u05E8\u05D9\u05DD, \u05E6\u05D9\u05DC\u05D5\u05DD, \u05E9\u05D5\u05D5\u05E7\u05D9\u05DD \u05D5\u05DE\u05E0\u05D4\u05D2\u05D9\u05DD \u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD.",
    coverImage: "/images/optimized/hilltribe_girl_craft_market-md.webp",
    category: "Culture",
    tags: "culture,etiquette,temples,thailand",
    publishedAt: "2024-12-07"
  },
  {
    slug: "off-road-adventure-guide",
    title: "What to Expect on a 4x4 Off-Road Tour",
    titleHe: "\u05DE\u05D4 \u05DC\u05E6\u05E4\u05D5\u05EA \u05DE\u05D8\u05D9\u05D5\u05DC \u05E9\u05D8\u05D7 \u05D1-4x4",
    excerpt: "Learn how a private Chiang Mai 4x4 tour works, what to wear and bring, how routes change with the weather, and how to choose between guided and self-drive travel.",
    excerptHe: "\u05D2\u05DC\u05D5 \u05D0\u05D9\u05DA \u05E0\u05E8\u05D0\u05D4 \u05D8\u05D9\u05D5\u05DC 4x4 \u05E4\u05E8\u05D8\u05D9 \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9, \u05DE\u05D4 \u05DC\u05DC\u05D1\u05D5\u05E9 \u05D5\u05DC\u05D4\u05D1\u05D9\u05D0, \u05D0\u05D9\u05DA \u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05DE\u05E9\u05E0\u05D4 \u05D0\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D5\u05D0\u05D9\u05DA \u05DC\u05D1\u05D7\u05D5\u05E8 \u05D1\u05D9\u05DF \u05DE\u05D3\u05E8\u05D9\u05DA \u05DC\u05E0\u05D4\u05D9\u05D2\u05D4 \u05E2\u05E6\u05DE\u05D9\u05EA.",
    coverImage: "/images/optimized/offroad_trail_driving-md.webp",
    category: "Adventures",
    tags: "off-road,4x4,chiang-mai,adventure,guide",
    publishedAt: "2024-12-07"
  },
  {
    slug: "doi-inthanon-experience",
    title: "Doi Inthanon: Thailand's Highest Peak Experience",
    titleHe: "\u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF: \u05D7\u05D5\u05D5\u05D9\u05D9\u05EA \u05D4\u05E4\u05E1\u05D2\u05D4 \u05D4\u05D2\u05D1\u05D5\u05D4\u05D4 \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3",
    excerpt: "Plan a private Doi Inthanon day trip from Chiang Mai, including mountain weather, waterfalls, viewpoints, village stops, and practical packing advice.",
    excerptHe: "\u05EA\u05DB\u05E0\u05E0\u05D5 \u05D9\u05D5\u05DD \u05E4\u05E8\u05D8\u05D9 \u05D1\u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05E2\u05DD \u05DE\u05D6\u05D2 \u05D0\u05D5\u05D5\u05D9\u05E8 \u05D4\u05E8\u05E8\u05D9, \u05DE\u05E4\u05DC\u05D9\u05DD, \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA, \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D1\u05DB\u05E4\u05E8\u05D9\u05DD \u05D5\u05D8\u05D9\u05E4\u05D9\u05DD \u05DC\u05D0\u05E8\u05D9\u05D6\u05D4.",
    coverImage: "/images/optimized/doi_inthanon_royal_pagoda-md.webp",
    category: "Destinations",
    tags: "doi-inthanon,chiang-mai,mountains,waterfalls,private-tour",
    publishedAt: "2024-12-07"
  },
  {
    slug: "elephant-sanctuary-guide",
    title: "Ethical Elephant Encounters in Chiang Mai",
    titleHe: "\u05DE\u05E4\u05D2\u05E9\u05D9\u05DD \u05D0\u05EA\u05D9\u05D9\u05DD \u05E2\u05DD \u05E4\u05D9\u05DC\u05D9\u05DD \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9",
    excerpt: "Use a practical welfare checklist to compare elephant experiences near Chiang Mai, recognize red flags, and plan a respectful family visit.",
    excerptHe: "\u05D4\u05E9\u05EA\u05DE\u05E9\u05D5 \u05D1\u05E8\u05E9\u05D9\u05DE\u05EA \u05D1\u05D3\u05D9\u05E7\u05D4 \u05DE\u05E2\u05E9\u05D9\u05EA \u05DC\u05E8\u05D5\u05D5\u05D7\u05EA \u05D1\u05E2\u05DC\u05D9 \u05D7\u05D9\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E9\u05D5\u05D5\u05EA \u05D7\u05D5\u05D5\u05D9\u05D5\u05EA \u05E4\u05D9\u05DC\u05D9\u05DD \u05DC\u05D9\u05D3 \u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9, \u05DC\u05D6\u05D4\u05D5\u05EA \u05E1\u05D9\u05DE\u05E0\u05D9 \u05D0\u05D6\u05D4\u05E8\u05D4 \u05D5\u05DC\u05EA\u05DB\u05E0\u05DF \u05D1\u05D9\u05E7\u05D5\u05E8 \u05DE\u05E9\u05E4\u05D7\u05EA\u05D9 \u05DE\u05DB\u05D1\u05D3.",
    coverImage: "/images/optimized/elephant_bathing.webp",
    category: "Activities",
    tags: "elephants,animal-welfare,chiang-mai,family-travel",
    publishedAt: "2024-12-07"
  },
  {
    slug: "samoeng-loop-guide-chiang-mai",
    title: "Samoeng Loop from Chiang Mai: A Practical Mountain Route Guide",
    titleHe: "\u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9: \u05DE\u05D3\u05E8\u05D9\u05DA \u05DE\u05E2\u05E9\u05D9 \u05DC\u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05D4\u05E8\u05D9\u05DD",
    excerpt: "Plan a flexible Samoeng Loop day from Chiang Mai with forest roads, viewpoints, farms, village stops, route stages, weather checks, and private 4x4 or motorcycle options.",
    excerptHe: "\u05EA\u05DB\u05E0\u05E0\u05D5 \u05D9\u05D5\u05DD \u05D2\u05DE\u05D9\u05E9 \u05D1\u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05E2\u05DD \u05D3\u05E8\u05DB\u05D9 \u05D9\u05E2\u05E8, \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA, \u05D7\u05D5\u05D5\u05EA, \u05DB\u05E4\u05E8\u05D9\u05DD, \u05DE\u05E7\u05D8\u05E2\u05D9 \u05DE\u05E1\u05DC\u05D5\u05DC, \u05D1\u05D3\u05D9\u05E7\u05D5\u05EA \u05DE\u05D6\u05D2 \u05D0\u05D5\u05D5\u05D9\u05E8 \u05D5\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA 4x4 \u05D0\u05D5 \u05D0\u05D5\u05E4\u05E0\u05D5\u05E2.",
    coverImage: "/images/optimized/samoeng_valley.webp",
    category: "Destinations",
    tags: "samoeng-loop,chiang-mai,4x4,motorcycle,mountains,travel-guide",
    publishedAt: "2026-09-13",
    showWhenDatabaseHasContent: true
  },
  {
    slug: "mae-hong-son-loop-guide-chiang-mai",
    title: "Mae Hong Son Loop from Chiang Mai: How to Plan 4, 5 or 6 Days",
    titleHe: "\u05DC\u05D5\u05DC\u05D0\u05EA \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9: \u05D0\u05D9\u05DA \u05DC\u05EA\u05DB\u05E0\u05DF 4, 5 \u05D0\u05D5 6 \u05D9\u05DE\u05D9\u05DD",
    excerpt: "Use this route-planning guide to choose a realistic Mae Hong Son Loop pace, compare motorcycle and private 4x4 travel, and decide which stops deserve more time.",
    excerptHe: "\u05D1\u05D7\u05E8\u05D5 \u05E7\u05E6\u05D1 \u05DE\u05E6\u05D9\u05D0\u05D5\u05EA\u05D9 \u05DC\u05DC\u05D5\u05DC\u05D0\u05EA \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF, \u05D4\u05E9\u05D5\u05D5 \u05D1\u05D9\u05DF \u05D0\u05D5\u05E4\u05E0\u05D5\u05E2 \u05DC-4x4 \u05E4\u05E8\u05D8\u05D9 \u05D5\u05D4\u05D7\u05DC\u05D9\u05D8\u05D5 \u05D0\u05D9\u05DC\u05D5 \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05E8\u05D0\u05D5\u05D9\u05D5\u05EA \u05DC\u05D9\u05D5\u05EA\u05E8 \u05D6\u05DE\u05DF.",
    coverImage: "/images/optimized/mae-hong-son-loop-route.webp",
    category: "Destinations",
    tags: "mae-hong-son-loop,northern-thailand,motorcycle,4x4,pai,route-planning",
    publishedAt: "2026-09-13",
    showWhenDatabaseHasContent: true
  },
  {
    slug: "mae-kampong-or-samoeng",
    title: "Mae Kampong or Samoeng Loop? Choosing the Right Chiang Mai Mountain Day",
    titleHe: "\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05D0\u05D5 \u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2? \u05D0\u05D9\u05DA \u05DC\u05D1\u05D7\u05D5\u05E8 \u05D9\u05D5\u05DD \u05D4\u05E8\u05D9\u05DD \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9",
    excerpt: "Compare Mae Kampong's slower village-and-forest rhythm with the wider Samoeng mountain circuit, then choose the WIRO route that matches your group.",
    excerptHe: "\u05D4\u05E9\u05D5\u05D5 \u05D1\u05D9\u05DF \u05D4\u05E7\u05E6\u05D1 \u05D4\u05E8\u05D2\u05D5\u05E2 \u05E9\u05DC \u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05DC\u05D1\u05D9\u05DF \u05DE\u05E2\u05D2\u05DC \u05D4\u05D4\u05E8\u05D9\u05DD \u05D4\u05E8\u05D7\u05D1 \u05E9\u05DC \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05D5\u05D1\u05D7\u05E8\u05D5 \u05D0\u05EA \u05DE\u05E1\u05DC\u05D5\u05DC WIRO \u05E9\u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E9\u05DC\u05DB\u05DD.",
    coverImage: "/images/optimized/mae-kampong-village.webp",
    category: "Trip Planning",
    tags: "mae-kampong,samoeng-loop,chiang-mai-day-trip,family-travel,4x4",
    publishedAt: "2026-09-13",
    showWhenDatabaseHasContent: true
  },
  {
    slug: "chiang-mai-4x4-day-trips-by-interest",
    title: "6 Chiang Mai Places to Visit That Fit a Private WIRO 4x4 Tour",
    titleHe: "6 \u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05DC\u05D1\u05E7\u05E8 \u05D1\u05D4\u05DD \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05E9\u05DE\u05EA\u05D0\u05D9\u05DE\u05D9\u05DD \u05DC\u05D8\u05D9\u05D5\u05DC 4x4 \u05E4\u05E8\u05D8\u05D9 \u05E9\u05DC WIRO",
    excerpt: "Match your Chiang Mai day to the places your group wants to experience: Thailand's highest peak, villages, waterfalls, temple viewpoints, jungle tracks, or the Samoeng circuit.",
    excerptHe: "\u05D4\u05EA\u05D0\u05D9\u05DE\u05D5 \u05D0\u05EA \u05D4\u05D9\u05D5\u05DD \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05DC\u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05E9\u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E8\u05D5\u05E6\u05D4 \u05DC\u05D7\u05D5\u05D5\u05EA: \u05D4\u05D4\u05E8 \u05D4\u05D2\u05D1\u05D5\u05D4 \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3, \u05DB\u05E4\u05E8\u05D9\u05DD, \u05DE\u05E4\u05DC\u05D9\u05DD, \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA, \u05D3\u05E8\u05DB\u05D9 \u05D2'\u05D5\u05E0\u05D2\u05DC \u05D0\u05D5 \u05DE\u05E2\u05D2\u05DC \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2.",
    coverImage: "/images/optimized/chiang_mai_tour_photo.webp",
    category: "Trip Planning",
    tags: "chiang-mai,day-trips,4x4,tour-planning,doi-inthanon,mae-kampong",
    publishedAt: "2026-09-13",
    showWhenDatabaseHasContent: true
  }
];
function getFallbackBlogPost(slug) {
  return FALLBACK_BLOG_POSTS.find((post) => post.slug === slug);
}

// server/routes/sitemap.ts
init_db();

// shared/wiroTourCatalog.ts
var WIRO_TOUR_CATALOG = [
  {
    id: 1,
    slug: "doi-inthanon-roof-of-thailand",
    name: "Doi Inthanon \u2014 Roof of Thailand",
    nameHe: "\u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF \u2014 \u05D2\u05D2 \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3",
    price: 5e3,
    duration: "7-8 hours",
    difficulty: "moderate",
    isKosher: 1,
    bestFor: "nature lovers, families, and first-time visitors",
    highlights: [
      "Thailand's highest peak",
      "waterfalls",
      "royal pagodas",
      "highland village stops"
    ]
  },
  {
    id: 2,
    slug: "mae-kampong-hidden-village",
    name: "Mae Kampong \u2014 Hidden Mountain Village",
    nameHe: "\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u2014 \u05D4\u05DB\u05E4\u05E8 \u05D4\u05E0\u05E1\u05EA\u05E8 \u05D1\u05D4\u05E8\u05D9\u05DD",
    price: 3500,
    duration: "5-7 hours",
    difficulty: "easy",
    isKosher: 1,
    bestFor: "culture lovers and gentler family days",
    highlights: [
      "mountain village",
      "forest scenery",
      "local coffee",
      "waterfalls"
    ]
  },
  {
    id: 3,
    slug: "maerim-sticky-waterfalls",
    name: "Maerim & Sticky Waterfalls",
    nameHe: "\u05DE\u05D0\u05D4 \u05E8\u05D9\u05DD \u05D5\u05DE\u05E4\u05DC\u05D9\u05DD \u05D3\u05D1\u05D9\u05E7\u05D9\u05DD",
    price: 4500,
    duration: "7-8 hours",
    difficulty: "easy",
    isKosher: 1,
    bestFor: "adventurous families with children",
    highlights: [
      "Bua Tong sticky waterfalls",
      "canopy walkway",
      "family-friendly stops"
    ]
  },
  {
    id: 4,
    slug: "doi-suthep-pui-beyond-temple",
    name: "Doi Suthep-Pui \u2014 Beyond the Temple",
    nameHe: "\u05D3\u05D5\u05D9 \u05E1\u05D5\u05D8\u05E4-\u05E4\u05D5\u05D9 \u2014 \u05DE\u05E2\u05D1\u05E8 \u05DC\u05DE\u05E7\u05D3\u05E9",
    price: 3500,
    duration: "6-7 hours",
    difficulty: "moderate",
    isKosher: 1,
    bestFor: "travelers wanting a temple, nature, and viewpoints",
    highlights: [
      "Doi Suthep temple",
      "mountain viewpoints",
      "village and coffee stops"
    ]
  },
  {
    id: 5,
    slug: "mae-wang-jungle-wilderness",
    name: "Mae Wang \u2014 Jungle Wilderness",
    nameHe: "\u05DE\u05D0\u05D4 \u05D5\u05D5\u05D0\u05E0\u05D2 \u2014 \u05E4\u05E8\u05D0\u05D5\u05EA \u05D4\u05D2'\u05D5\u05E0\u05D2\u05DC",
    price: 4800,
    duration: "8-9 hours",
    difficulty: "challenging",
    isKosher: 1,
    bestFor: "travelers seeking a longer, more adventurous day",
    highlights: [
      "jungle tracks",
      "river scenery",
      "Pha Chor",
      "optional activities by request"
    ]
  },
  {
    id: 6,
    slug: "samoeng-loop-mountain-circuit",
    name: "Samoeng Loop \u2014 Mountain Circuit",
    nameHe: "\u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u2014 \u05DE\u05E2\u05D2\u05DC \u05D4\u05D4\u05E8\u05D9\u05DD",
    price: 3500,
    duration: "7-8 hours",
    difficulty: "moderate",
    isKosher: 1,
    bestFor: "scenic drives, mountain landscapes, and photography",
    highlights: [
      "mountain circuit",
      "rural villages",
      "viewpoints",
      "farm and market stops"
    ]
  }
];
function getFallbackTourBySlug(slug) {
  return WIRO_TOUR_CATALOG.find((tour) => tour.slug === slug);
}

// shared/tourPlanning.ts
var TOUR_PLANNING = {
  "doi-inthanon-roof-of-thailand": {
    suitability: [
      "Mountain scenery, waterfalls and forest walks",
      "\u05E0\u05D5\u05E4\u05D9 \u05D4\u05E8\u05D9\u05DD, \u05DE\u05E4\u05DC\u05D9\u05DD \u05D5\u05D4\u05DC\u05D9\u05DB\u05D5\u05EA \u05D1\u05D9\u05E2\u05E8"
    ],
    walking: [
      "Confirm trail choice, distance and steps",
      "\u05D0\u05E9\u05E8\u05D5 \u05D0\u05EA \u05D4\u05E9\u05D1\u05D9\u05DC, \u05DE\u05E8\u05D7\u05E7 \u05D4\u05D4\u05DC\u05D9\u05DB\u05D4 \u05D5\u05D4\u05DE\u05D3\u05E8\u05D2\u05D5\u05EA"
    ],
    description: [
      "Explore Doi Inthanon from Chiang Mai with mountain scenery, forest walks, waterfalls and a village coffee stop. Discuss the Pha Dok Siew trail, summit area and royal pagodas when planning your route. Stops and walking depend on the agreed itinerary and current access.",
      "\u05D2\u05DC\u05D5 \u05D0\u05EA \u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF \u05DE\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05E2\u05DD \u05E0\u05D5\u05E4\u05D9 \u05D4\u05E8\u05D9\u05DD, \u05D4\u05DC\u05D9\u05DB\u05D5\u05EA \u05D1\u05D9\u05E2\u05E8, \u05DE\u05E4\u05DC\u05D9\u05DD \u05D5\u05E2\u05E6\u05D9\u05E8\u05EA \u05E7\u05E4\u05D4 \u05D1\u05DB\u05E4\u05E8. \u05D1\u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D3\u05D5\u05DF \u05D1\u05E9\u05D1\u05D9\u05DC \u05E4\u05D4 \u05D3\u05D5\u05E7 \u05E1\u05D9\u05D5, \u05D1\u05D0\u05D6\u05D5\u05E8 \u05D4\u05E4\u05E1\u05D2\u05D4 \u05D5\u05D1\u05E4\u05D2\u05D5\u05D3\u05D5\u05EA \u05D4\u05DE\u05DC\u05DB\u05D5\u05EA\u05D9\u05D5\u05EA. \u05D4\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D5\u05D4\u05D4\u05DC\u05D9\u05DB\u05D4 \u05EA\u05DC\u05D5\u05D9\u05D5\u05EA \u05D1\u05DE\u05E1\u05DC\u05D5\u05DC \u05E9\u05D9\u05E1\u05D5\u05DB\u05DD \u05D5\u05D1\u05EA\u05E0\u05D0\u05D9 \u05D4\u05D2\u05D9\u05E9\u05D4 \u05D1\u05DE\u05D5\u05E2\u05D3 \u05D4\u05D8\u05D9\u05D5\u05DC."
    ]
  },
  "mae-kampong-hidden-village": {
    suitability: [
      "Village life, coffee and a gentler pace",
      "\u05D7\u05D9\u05D9 \u05DB\u05E4\u05E8, \u05E7\u05E4\u05D4 \u05D5\u05E7\u05E6\u05D1 \u05E8\u05D2\u05D5\u05E2 \u05D9\u05D5\u05EA\u05E8"
    ],
    walking: [
      "Village and viewpoint walks; confirm slopes and distance",
      "\u05D4\u05DC\u05D9\u05DB\u05D5\u05EA \u05D1\u05DB\u05E4\u05E8 \u05D5\u05DC\u05EA\u05E6\u05E4\u05D9\u05EA; \u05D0\u05E9\u05E8\u05D5 \u05E9\u05D9\u05E4\u05D5\u05E2\u05D9\u05DD \u05D5\u05DE\u05E8\u05D7\u05E7"
    ],
    description: [
      "Explore Mae Kampong village, local tea and coffee, forest scenery and viewpoint walks. Agree the stops, walking distance and pace with WIRO before booking.",
      "\u05D2\u05DC\u05D5 \u05D0\u05EA \u05DB\u05E4\u05E8 \u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2, \u05EA\u05D4 \u05D5\u05E7\u05E4\u05D4 \u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD, \u05E0\u05D5\u05E4\u05D9 \u05D9\u05E2\u05E8 \u05D5\u05D4\u05DC\u05D9\u05DB\u05D5\u05EA \u05DC\u05EA\u05E6\u05E4\u05D9\u05D5\u05EA. \u05EA\u05D0\u05DE\u05D5 \u05E2\u05DD WIRO \u05D0\u05EA \u05D4\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA, \u05DE\u05E8\u05D7\u05E7 \u05D4\u05D4\u05DC\u05D9\u05DB\u05D4 \u05D5\u05D4\u05E7\u05E6\u05D1 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4."
    ]
  },
  "maerim-sticky-waterfalls": {
    suitability: ["An active waterfall day", "\u05D9\u05D5\u05DD \u05E4\u05E2\u05D9\u05DC \u05D1\u05DE\u05E4\u05DC\u05D9\u05DD"],
    walking: [
      "Wet surfaces and climbing; discuss your group\u2019s needs",
      "\u05DE\u05E9\u05D8\u05D7\u05D9\u05DD \u05E8\u05D8\u05D5\u05D1\u05D9\u05DD \u05D5\u05D8\u05D9\u05E4\u05D5\u05E1; \u05EA\u05D0\u05E8\u05D5 \u05D0\u05EA \u05E6\u05D5\u05E8\u05DB\u05D9 \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4"
    ],
    description: [
      "Plan a day around Bua Tong waterfalls and selected Mae Rim stops. Discuss climbing, walking and the canopy walkway when agreeing your route; activities depend on your group and current access.",
      "\u05EA\u05DB\u05E0\u05E0\u05D5 \u05D9\u05D5\u05DD \u05E1\u05D1\u05D9\u05D1 \u05DE\u05E4\u05DC\u05D9 \u05D1\u05D5\u05D0\u05D4 \u05D8\u05D5\u05E0\u05D2 \u05D5\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05E0\u05D1\u05D7\u05E8\u05D5\u05EA \u05D1\u05DE\u05D0\u05D4 \u05E8\u05D9\u05DD. \u05D3\u05D5\u05E0\u05D5 \u05D1\u05D8\u05D9\u05E4\u05D5\u05E1, \u05D1\u05D4\u05DC\u05D9\u05DB\u05D4 \u05D5\u05D1\u05D2\u05E9\u05E8 \u05D4\u05E6\u05DE\u05E8\u05D5\u05EA \u05D1\u05E2\u05EA \u05EA\u05D9\u05D0\u05D5\u05DD \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC; \u05D4\u05E4\u05E2\u05D9\u05DC\u05D5\u05D9\u05D5\u05EA \u05EA\u05DC\u05D5\u05D9\u05D5\u05EA \u05D1\u05E7\u05D1\u05D5\u05E6\u05D4 \u05D5\u05D1\u05EA\u05E0\u05D0\u05D9 \u05D4\u05D2\u05D9\u05E9\u05D4 \u05D1\u05DE\u05D5\u05E2\u05D3 \u05D4\u05D8\u05D9\u05D5\u05DC."
    ]
  },
  "doi-suthep-pui-beyond-temple": {
    suitability: [
      "Temple, viewpoints and forest trails",
      "\u05DE\u05E7\u05D3\u05E9, \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05D5\u05E9\u05D1\u05D9\u05DC\u05D9 \u05D9\u05E2\u05E8"
    ],
    walking: [
      "Confirm stairs and whether to include the Monk\u2019s Trail",
      "\u05D0\u05E9\u05E8\u05D5 \u05DE\u05D3\u05E8\u05D2\u05D5\u05EA \u05D5\u05D4\u05D0\u05DD \u05DC\u05DB\u05DC\u05D5\u05DC \u05D0\u05EA \u05E9\u05D1\u05D9\u05DC \u05D4\u05E0\u05D6\u05D9\u05E8\u05D9\u05DD"
    ],
    description: [
      "Combine the Doi Suthep temple area with mountain viewpoints, village stops and forest scenery. Discuss the Monk\u2019s Trail, stairs and the amount of walking before confirming your day.",
      "\u05E9\u05DC\u05D1\u05D5 \u05D0\u05EA \u05D0\u05D6\u05D5\u05E8 \u05DE\u05E7\u05D3\u05E9 \u05D3\u05D5\u05D9 \u05E1\u05D5\u05D8\u05E4 \u05E2\u05DD \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05D4\u05E8\u05D9\u05DD, \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D1\u05DB\u05E4\u05E8\u05D9\u05DD \u05D5\u05E0\u05D5\u05E4\u05D9 \u05D9\u05E2\u05E8. \u05D3\u05D5\u05E0\u05D5 \u05D1\u05E9\u05D1\u05D9\u05DC \u05D4\u05E0\u05D6\u05D9\u05E8\u05D9\u05DD, \u05D1\u05DE\u05D3\u05E8\u05D2\u05D5\u05EA \u05D5\u05D1\u05D4\u05D9\u05E7\u05E3 \u05D4\u05D4\u05DC\u05D9\u05DB\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D0\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D9\u05D5\u05DD."
    ]
  },
  "mae-wang-jungle-wilderness": {
    suitability: [
      "A longer day with jungle tracks and river scenery",
      "\u05D9\u05D5\u05DD \u05D0\u05E8\u05D5\u05DA \u05D9\u05D5\u05EA\u05E8 \u05E2\u05DD \u05D3\u05E8\u05DB\u05D9 \u05D2\u05F3\u05D5\u05E0\u05D2\u05DC \u05D5\u05E0\u05D5\u05E4\u05D9 \u05E0\u05D4\u05E8"
    ],
    walking: [
      "Confirm walking and optional activities for the agreed route",
      "\u05D0\u05E9\u05E8\u05D5 \u05D0\u05EA \u05D4\u05D4\u05DC\u05D9\u05DB\u05D4 \u05D5\u05D4\u05E4\u05E2\u05D9\u05DC\u05D5\u05D9\u05D5\u05EA \u05D4\u05E0\u05D5\u05E1\u05E4\u05D5\u05EA \u05DC\u05DE\u05E1\u05DC\u05D5\u05DC \u05E9\u05D9\u05E1\u05D5\u05DB\u05DD"
    ],
    description: [
      "Discuss a Mae Wang day with jungle tracks, river scenery and Pha Chor. Confirm current access and any optional activities, operators and extra costs before booking; river crossings and animal encounters are not guaranteed.",
      "\u05EA\u05DB\u05E0\u05E0\u05D5 \u05D9\u05D5\u05DD \u05D1\u05DE\u05D0\u05D4 \u05D5\u05D5\u05D0\u05E0\u05D2 \u05E2\u05DD \u05D3\u05E8\u05DB\u05D9 \u05D2\u05F3\u05D5\u05E0\u05D2\u05DC, \u05E0\u05D5\u05E4\u05D9 \u05E0\u05D4\u05E8 \u05D5\u05E4\u05D4 \u05E6\u05F3\u05D5\u05E8. \u05D0\u05E9\u05E8\u05D5 \u05D2\u05D9\u05E9\u05D4 \u05E2\u05D3\u05DB\u05E0\u05D9\u05EA \u05D5\u05DB\u05DC \u05E4\u05E2\u05D9\u05DC\u05D5\u05EA \u05E0\u05D5\u05E1\u05E4\u05EA, \u05DE\u05E4\u05E2\u05D9\u05DC \u05D5\u05E2\u05DC\u05D5\u05EA \u05E0\u05D5\u05E1\u05E4\u05EA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4; \u05D7\u05E6\u05D9\u05D9\u05EA \u05E0\u05D4\u05E8\u05D5\u05EA \u05D5\u05DE\u05E4\u05D2\u05E9\u05D9\u05DD \u05E2\u05DD \u05D1\u05E2\u05DC\u05D9 \u05D7\u05D9\u05D9\u05DD \u05D0\u05D9\u05E0\u05DD \u05DE\u05D5\u05D1\u05D8\u05D7\u05D9\u05DD."
    ]
  },
  "samoeng-loop-mountain-circuit": {
    suitability: [
      "Scenic mountain driving and selected stops",
      "\u05E0\u05E1\u05D9\u05E2\u05D4 \u05E0\u05D5\u05E4\u05D9\u05EA \u05D1\u05D4\u05E8\u05D9\u05DD \u05D5\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05E0\u05D1\u05D7\u05E8\u05D5\u05EA"
    ],
    walking: [
      "Depends on your selected stops; confirm before booking",
      "\u05EA\u05DC\u05D5\u05D9\u05D4 \u05D1\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05E9\u05EA\u05D1\u05D7\u05E8\u05D5; \u05D0\u05E9\u05E8\u05D5 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4"
    ],
    description: [
      "Explore a mountain circuit with viewpoints, rural villages and selected farm or market stops. Agree the stops, walking and pickup arrangements with WIRO before booking.",
      "\u05D2\u05DC\u05D5 \u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05E8\u05D9\u05DD \u05E2\u05DD \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA, \u05DB\u05E4\u05E8\u05D9\u05DD \u05D5\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05E0\u05D1\u05D7\u05E8\u05D5\u05EA \u05D1\u05D7\u05D5\u05D5\u05EA \u05D0\u05D5 \u05D1\u05E9\u05D5\u05D5\u05E7\u05D9\u05DD. \u05EA\u05D0\u05DE\u05D5 \u05E2\u05DD WIRO \u05D0\u05EA \u05D4\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA, \u05D4\u05D4\u05DC\u05D9\u05DB\u05D4 \u05D5\u05E1\u05D9\u05D3\u05D5\u05E8\u05D9 \u05D4\u05D0\u05D9\u05E1\u05D5\u05E3 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4."
    ]
  }
};
var TOUR_PICKUP = [
  "Send your hotel or pickup area; confirm collection point and time",
  "\u05E9\u05DC\u05D7\u05D5 \u05D0\u05EA \u05E9\u05DD \u05D4\u05DE\u05DC\u05D5\u05DF \u05D0\u05D5 \u05D0\u05D6\u05D5\u05E8 \u05D4\u05D0\u05D9\u05E1\u05D5\u05E3; \u05D0\u05E9\u05E8\u05D5 \u05D0\u05EA \u05E0\u05E7\u05D5\u05D3\u05EA \u05D4\u05D0\u05D9\u05E1\u05D5\u05E3 \u05D5\u05D4\u05E9\u05E2\u05D4"
];
var TOUR_QUOTE_INPUTS = [
  "Share dates, group size, route, pickup area and guide or meal requirements for a tailored quote",
  "\u05E9\u05DC\u05D7\u05D5 \u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD, \u05D2\u05D5\u05D3\u05DC \u05E7\u05D1\u05D5\u05E6\u05D4, \u05DE\u05E1\u05DC\u05D5\u05DC, \u05D0\u05D6\u05D5\u05E8 \u05D0\u05D9\u05E1\u05D5\u05E3 \u05D5\u05D3\u05E8\u05D9\u05E9\u05D5\u05EA \u05D4\u05D3\u05E8\u05DB\u05D4 \u05D0\u05D5 \u05D0\u05D5\u05DB\u05DC \u05DC\u05E7\u05D1\u05DC\u05EA \u05D4\u05E6\u05E2\u05D4 \u05DE\u05D5\u05EA\u05D0\u05DE\u05EA"
];
var TOUR_ACCESS_NOTE = [
  "Confirm current access, weather, walking and timing with WIRO before departure. Stops may change with conditions.",
  "\u05D0\u05E9\u05E8\u05D5 \u05E2\u05DD WIRO \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D9\u05E6\u05D9\u05D0\u05D4 \u05D0\u05EA \u05EA\u05E0\u05D0\u05D9 \u05D4\u05D2\u05D9\u05E9\u05D4, \u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8, \u05D4\u05D4\u05DC\u05D9\u05DB\u05D4 \u05D5\u05DC\u05D5\u05D7 \u05D4\u05D6\u05DE\u05E0\u05D9\u05DD. \u05D4\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05E2\u05E9\u05D5\u05D9\u05D5\u05EA \u05DC\u05D4\u05E9\u05EA\u05E0\u05D5\u05EA \u05D1\u05D4\u05EA\u05D0\u05DD \u05DC\u05EA\u05E0\u05D0\u05D9\u05DD."
];
var TOUR_MEAL_NOTE = [
  "Tell us your dietary and kashrut requirements before booking. Confirm the meal source, arrangements and location with WIRO; a village or cafe stop does not establish kosher certification.",
  "\u05E1\u05E4\u05E8\u05D5 \u05DC\u05E0\u05D5 \u05E2\u05DC \u05D3\u05E8\u05D9\u05E9\u05D5\u05EA \u05D4\u05EA\u05D6\u05D5\u05E0\u05D4 \u05D5\u05D4\u05DB\u05E9\u05E8\u05D5\u05EA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4. \u05D0\u05E9\u05E8\u05D5 \u05E2\u05DD WIRO \u05D0\u05EA \u05DE\u05E7\u05D5\u05E8 \u05D4\u05D0\u05E8\u05D5\u05D7\u05D4, \u05E1\u05D9\u05D3\u05D5\u05E8\u05D9 \u05D4\u05D0\u05D5\u05DB\u05DC \u05D5\u05D4\u05DE\u05D9\u05E7\u05D5\u05DD; \u05E2\u05E6\u05D9\u05E8\u05D4 \u05D1\u05DB\u05E4\u05E8 \u05D0\u05D5 \u05D1\u05D1\u05D9\u05EA \u05E7\u05E4\u05D4 \u05D0\u05D9\u05E0\u05D4 \u05DE\u05E2\u05D9\u05D3\u05D4 \u05E2\u05DC \u05EA\u05E2\u05D5\u05D3\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA."
];
var TOUR_QUOTE_CHECKLIST = [
  ["Vehicle, driver and pickup arrangements", "\u05D4\u05E8\u05DB\u05D1, \u05D4\u05E0\u05D4\u05D2 \u05D5\u05E1\u05D9\u05D3\u05D5\u05E8\u05D9 \u05D4\u05D0\u05D9\u05E1\u05D5\u05E3"],
  ["Guide language and availability", "\u05E9\u05E4\u05EA \u05D4\u05D4\u05D3\u05E8\u05DB\u05D4 \u05D5\u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA"],
  [
    "Entrance fees and any local trail-guide charges",
    "\u05D3\u05DE\u05D9 \u05DB\u05E0\u05D9\u05E1\u05D4 \u05D5\u05E2\u05DC\u05D5\u05D9\u05D5\u05EA \u05DE\u05D3\u05E8\u05D9\u05DA \u05DE\u05E7\u05D5\u05DE\u05D9 \u05D1\u05E9\u05D1\u05D9\u05DC, \u05D0\u05DD \u05E0\u05D3\u05E8\u05E9"
  ],
  [
    "Lunch plan, location and dietary requirements",
    "\u05EA\u05DB\u05E0\u05D5\u05DF \u05D0\u05E8\u05D5\u05D7\u05EA \u05D4\u05E6\u05D4\u05E8\u05D9\u05D9\u05DD, \u05DE\u05D9\u05E7\u05D5\u05DE\u05D4 \u05D5\u05D3\u05E8\u05D9\u05E9\u05D5\u05EA \u05EA\u05D6\u05D5\u05E0\u05EA\u05D9\u05D5\u05EA"
  ],
  ["Coffee stops, water and snacks", "\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05E7\u05E4\u05D4, \u05DE\u05D9\u05DD \u05D5\u05D7\u05D8\u05D9\u05E4\u05D9\u05DD"]
];

// shared/wiroTourStories.ts
var TOUR_IMAGE_MAP = {
  "doi-inthanon-roof-of-thailand": "mountain_sunset",
  "mae-kampong-hidden-village": "mae-kampong-village",
  "maerim-sticky-waterfalls": "sticky_waterfalls",
  "doi-suthep-pui-beyond-temple": "mountain_sunset_golden",
  "mae-wang-jungle-wilderness": "elephant_group_wash",
  "samoeng-loop-mountain-circuit": "wiro_vehicle_scenic_stop"
};
var WIRO_TOUR_STORIES = [
  {
    slug: "doi-inthanon-roof-of-thailand",
    image: TOUR_IMAGE_MAP["doi-inthanon-roof-of-thailand"],
    hours: 7,
    shabbatFriendly: true,
    places: ["inthanon"],
    shortName: ["Doi Inthanon", "\u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF"],
    tag: ["Roof of Thailand", "\u05D2\u05D2 \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3"],
    badge: ["Mountain & Forest", "\u05D4\u05E8\u05D9\u05DD \u05D5\u05D9\u05E2\u05E8"],
    desc: [
      "Thailand's highest peak, cloud forest trails, and a Karen village coffee farm.",
      "\u05D4\u05E4\u05E1\u05D2\u05D4 \u05D4\u05D2\u05D1\u05D5\u05D4\u05D4 \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3, \u05E9\u05D1\u05D9\u05DC\u05D9 \u05D9\u05E2\u05E8 \u05E2\u05E0\u05DF \u05D5\u05D7\u05D5\u05D5\u05EA \u05E7\u05E4\u05D4 \u05D1\u05DB\u05E4\u05E8 \u05E7\u05D0\u05E8\u05DF."
    ],
    meal: TOUR_MEAL_NOTE,
    itinerary: [
      ["07:30", "Hotel pickup in Chiang Mai", "\u05D0\u05D9\u05E1\u05D5\u05E3 \u05DE\u05D4\u05DE\u05DC\u05D5\u05DF \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9"],
      [
        "09:15",
        "Wachirathan waterfall \u2014 spray on your face",
        "\u05DE\u05E4\u05DC \u05D5\u05D5\u05D0\u05E6'\u05D9\u05E8\u05EA\u05D0\u05DF \u2014 \u05E8\u05E1\u05E1 \u05E2\u05DC \u05D4\u05E4\u05E0\u05D9\u05DD"
      ],
      [
        "10:30",
        "The summit, 2,565 m \u2014 highest point in Thailand",
        "\u05D4\u05E4\u05E1\u05D2\u05D4, 2,565 \u05DE' \u2014 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05D4\u05D2\u05D1\u05D5\u05D4\u05D4 \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3"
      ],
      [
        "11:30",
        "Cloud-forest trail and the royal pagodas",
        "\u05E9\u05D1\u05D9\u05DC \u05D9\u05E2\u05E8 \u05D4\u05E2\u05E0\u05DF \u05D5\u05D4\u05E4\u05D2\u05D5\u05D3\u05D5\u05EA \u05D4\u05DE\u05DC\u05DB\u05D5\u05EA\u05D9\u05D5\u05EA"
      ],
      [
        "13:00",
        "Lunch stop, arrangements confirmed in advance",
        "\u05E2\u05E6\u05D9\u05E8\u05EA \u05E6\u05D4\u05E8\u05D9\u05D9\u05DD, \u05D1\u05EA\u05D9\u05D0\u05D5\u05DD \u05DE\u05E8\u05D0\u05E9"
      ],
      ["16:00", "Back at your hotel", "\u05D7\u05D6\u05E8\u05D4 \u05DC\u05DE\u05DC\u05D5\u05DF"]
    ]
  },
  {
    slug: "mae-kampong-hidden-village",
    image: TOUR_IMAGE_MAP["mae-kampong-hidden-village"],
    hours: 5,
    shabbatFriendly: true,
    places: ["kampong"],
    shortName: ["Mae Kampong", "\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2"],
    tag: ["Hidden Mountain Village", "\u05D4\u05DB\u05E4\u05E8 \u05D4\u05E0\u05E1\u05EA\u05E8 \u05D1\u05D4\u05E8\u05D9\u05DD"],
    badge: ["Hidden Gem", "\u05E4\u05E0\u05D9\u05E0\u05D4 \u05E0\u05E1\u05EA\u05E8\u05EA"],
    desc: [
      "An old mountain eco-village, forest tracks, local tea and coffee, and a panoramic viewpoint walk.",
      "\u05DB\u05E4\u05E8 \u05D4\u05E8\u05D9\u05DD \u05D0\u05E7\u05D5\u05DC\u05D5\u05D2\u05D9 \u05D5\u05EA\u05D9\u05E7, \u05D3\u05E8\u05DB\u05D9 \u05D9\u05E2\u05E8, \u05EA\u05D4 \u05D5\u05E7\u05E4\u05D4 \u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD \u05D5\u05D4\u05DC\u05D9\u05DB\u05D4 \u05DC\u05EA\u05E6\u05E4\u05D9\u05EA \u05E4\u05E0\u05D5\u05E8\u05DE\u05D9\u05EA."
    ],
    meal: TOUR_MEAL_NOTE,
    itinerary: [
      ["08:00", "Hotel pickup", "\u05D0\u05D9\u05E1\u05D5\u05E3 \u05DE\u05D4\u05DE\u05DC\u05D5\u05DF"],
      ["09:15", "Forest track up into the mountains", "\u05D3\u05E8\u05DA \u05D9\u05E2\u05E8 \u05D0\u05DC \u05EA\u05D5\u05DA \u05D4\u05D4\u05E8\u05D9\u05DD"],
      ["10:00", "Walk the village, then tea", "\u05E1\u05D9\u05D5\u05E8 \u05D1\u05DB\u05E4\u05E8, \u05D5\u05D0\u05D6 \u05EA\u05D4"],
      ["11:30", "Viewpoint walk", "\u05D4\u05DC\u05D9\u05DB\u05D4 \u05DC\u05E0\u05E7\u05D5\u05D3\u05EA \u05D4\u05EA\u05E6\u05E4\u05D9\u05EA"],
      [
        "12:30",
        "Lunch stop, arrangements confirmed in advance",
        "\u05E2\u05E6\u05D9\u05E8\u05EA \u05E6\u05D4\u05E8\u05D9\u05D9\u05DD, \u05D1\u05EA\u05D9\u05D0\u05D5\u05DD \u05DE\u05E8\u05D0\u05E9"
      ],
      ["14:30", "Back in Chiang Mai", "\u05D7\u05D6\u05E8\u05D4 \u05DC\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9"]
    ]
  },
  {
    slug: "maerim-sticky-waterfalls",
    image: TOUR_IMAGE_MAP["maerim-sticky-waterfalls"],
    hours: 7,
    shabbatFriendly: true,
    places: ["sticky"],
    shortName: ["Sticky Waterfalls", "\u05D4\u05DE\u05E4\u05DC\u05D9\u05DD \u05D4\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD"],
    tag: ["Maerim & Bua Tong", "\u05DE\u05D0\u05D4 \u05E8\u05D9\u05DD \u05D5\u05D1\u05D5\u05D0\u05D4 \u05D8\u05D5\u05E0\u05D2"],
    badge: ["Waterfall Adventure", "\u05D4\u05E8\u05E4\u05EA\u05E7\u05D4 \u05D1\u05DE\u05E4\u05DC\u05D9\u05DD"],
    desc: [
      "Bua Tong waterfalls, climbing and a canopy walkway, with activities agreed for your group.",
      "\u05DE\u05E4\u05DC\u05D9 \u05D1\u05D5\u05D0\u05D4 \u05D8\u05D5\u05E0\u05D2, \u05D8\u05D9\u05E4\u05D5\u05E1 \u05D5\u05D2\u05E9\u05E8 \u05E6\u05DE\u05E8\u05D5\u05EA, \u05E2\u05DD \u05E4\u05E2\u05D9\u05DC\u05D5\u05D9\u05D5\u05EA \u05D1\u05EA\u05D9\u05D0\u05D5\u05DD \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E9\u05DC\u05DB\u05DD."
    ],
    meal: TOUR_MEAL_NOTE,
    itinerary: [
      ["08:00", "Hotel pickup", "\u05D0\u05D9\u05E1\u05D5\u05E3 \u05DE\u05D4\u05DE\u05DC\u05D5\u05DF"],
      [
        "09:00",
        "Bua Tong waterfall; discuss climbing with your guide",
        "\u05DE\u05E4\u05DC\u05D9 \u05D1\u05D5\u05D0\u05D4 \u05D8\u05D5\u05E0\u05D2; \u05EA\u05D0\u05DE\u05D5 \u05D0\u05EA \u05D4\u05D8\u05D9\u05E4\u05D5\u05E1 \u05E2\u05DD \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA"
      ],
      [
        "11:00",
        "Waterfall exploration, subject to access",
        "\u05D1\u05D9\u05E7\u05D5\u05E8 \u05D1\u05DE\u05E4\u05DC\u05D9\u05DD, \u05D1\u05D4\u05EA\u05D0\u05DD \u05DC\u05EA\u05E0\u05D0\u05D9 \u05D4\u05D2\u05D9\u05E9\u05D4"
      ],
      [
        "12:30",
        "Lunch stop, arrangements confirmed in advance",
        "\u05E2\u05E6\u05D9\u05E8\u05EA \u05E6\u05D4\u05E8\u05D9\u05D9\u05DD, \u05D1\u05EA\u05D9\u05D0\u05D5\u05DD \u05DE\u05E8\u05D0\u05E9"
      ],
      ["14:00", "Canopy walkway", "\u05D2\u05E9\u05E8 \u05D4\u05E6\u05DE\u05E8\u05D5\u05EA"],
      ["16:00", "Back at your hotel", "\u05D7\u05D6\u05E8\u05D4 \u05DC\u05DE\u05DC\u05D5\u05DF"]
    ]
  },
  {
    slug: "doi-suthep-pui-beyond-temple",
    image: TOUR_IMAGE_MAP["doi-suthep-pui-beyond-temple"],
    hours: 6,
    shabbatFriendly: true,
    places: ["suthep"],
    shortName: ["Doi Suthep-Pui", "\u05D3\u05D5\u05D9 \u05E1\u05D5\u05D8\u05E4-\u05E4\u05D5\u05D9"],
    tag: ["Beyond the Temple", "\u05DE\u05E2\u05D1\u05E8 \u05DC\u05DE\u05E7\u05D3\u05E9"],
    badge: ["Temple & Trails", "\u05DE\u05E7\u05D3\u05E9 \u05D5\u05E9\u05D1\u05D9\u05DC\u05D9\u05DD"],
    desc: [
      "The temple area, forest trails, a Hmong village and coffee stops, planned around your group.",
      "\u05D0\u05D6\u05D5\u05E8 \u05D4\u05DE\u05E7\u05D3\u05E9, \u05E9\u05D1\u05D9\u05DC\u05D9 \u05D9\u05E2\u05E8, \u05DB\u05E4\u05E8 \u05D4\u05DE\u05D5\u05E0\u05D2 \u05D5\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05E7\u05E4\u05D4, \u05D1\u05EA\u05DB\u05E0\u05D5\u05DF \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E9\u05DC\u05DB\u05DD."
    ],
    meal: TOUR_MEAL_NOTE,
    itinerary: [
      ["07:30", "Hotel pickup", "\u05D0\u05D9\u05E1\u05D5\u05E3 \u05DE\u05D4\u05DE\u05DC\u05D5\u05DF"],
      ["08:00", "Monk's Trail up to Wat Pha Lat", "\u05E9\u05D1\u05D9\u05DC \u05D4\u05E0\u05D6\u05D9\u05E8\u05D9\u05DD \u05D0\u05DC \u05D5\u05D0\u05D8 \u05E4\u05D4 \u05DC\u05D0\u05D8"],
      ["10:00", "Doi Suthep temple", "\u05DE\u05E7\u05D3\u05E9 \u05D3\u05D5\u05D9 \u05E1\u05D5\u05D8\u05E4"],
      ["11:30", "Hmong village on the far side", "\u05DB\u05E4\u05E8 \u05D4\u05DE\u05D5\u05E0\u05D2 \u05D1\u05E6\u05D3 \u05D4\u05E9\u05E0\u05D9 \u05E9\u05DC \u05D4\u05D4\u05E8"],
      [
        "12:30",
        "Lunch stop, arrangements confirmed in advance",
        "\u05E2\u05E6\u05D9\u05E8\u05EA \u05E6\u05D4\u05E8\u05D9\u05D9\u05DD, \u05D1\u05EA\u05D9\u05D0\u05D5\u05DD \u05DE\u05E8\u05D0\u05E9"
      ],
      ["15:00", "Back in Chiang Mai", "\u05D7\u05D6\u05E8\u05D4 \u05DC\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9"]
    ]
  },
  {
    slug: "mae-wang-jungle-wilderness",
    image: TOUR_IMAGE_MAP["mae-wang-jungle-wilderness"],
    hours: 8,
    shabbatFriendly: false,
    places: ["elephant", "phachor"],
    shortName: ["Mae Wang", "\u05DE\u05D0\u05D4 \u05D5\u05D5\u05D0\u05E0\u05D2"],
    tag: ["Jungle & River Wilderness", "\u05D2'\u05D5\u05E0\u05D2\u05DC \u05D5\u05E0\u05D4\u05E8\u05D5\u05EA \u05E4\u05E8\u05D0\u05D9\u05D9\u05DD"],
    badge: ["Adventure Pick", "\u05D1\u05D7\u05D9\u05E8\u05EA \u05D4\u05E8\u05E4\u05EA\u05E7\u05E0\u05D9\u05DD"],
    desc: [
      "Real 4x4 off-road through jungle, Pha Chor canyon, river scenery and optional activities by request.",
      "\u05E9\u05D8\u05D7 \u05D0\u05DE\u05D9\u05EA\u05D9 \u05D1\u05E8\u05DB\u05D1 4x4 \u05D3\u05E8\u05DA \u05D2'\u05D5\u05E0\u05D2\u05DC, \u05E7\u05E0\u05D9\u05D5\u05DF \u05E4\u05D4-\u05E6'\u05D5\u05E8, \u05E0\u05D5\u05E4\u05D9 \u05E0\u05D4\u05E8 \u05D5\u05E4\u05E2\u05D9\u05DC\u05D5\u05D9\u05D5\u05EA \u05E0\u05D5\u05E1\u05E4\u05D5\u05EA \u05DC\u05E4\u05D9 \u05D1\u05E7\u05E9\u05D4."
    ],
    meal: TOUR_MEAL_NOTE,
    itinerary: [
      ["07:30", "Hotel pickup", "\u05D0\u05D9\u05E1\u05D5\u05E3 \u05DE\u05D4\u05DE\u05DC\u05D5\u05DF"],
      [
        "09:00",
        "Jungle tracks, subject to current access",
        "\u05E9\u05D8\u05D7 \u05D0\u05DE\u05D9\u05EA\u05D9: \u05D3\u05E8\u05DB\u05D9 \u05D2'\u05D5\u05E0\u05D2\u05DC \u05D5\u05D7\u05E6\u05D9\u05D9\u05EA \u05E0\u05D4\u05E8\u05D5\u05EA"
      ],
      [
        "10:30",
        "Optional activity, operator and terms to confirm",
        "\u05E4\u05E2\u05D9\u05DC\u05D5\u05EA \u05DC\u05D1\u05D7\u05D9\u05E8\u05D4, \u05D4\u05DE\u05E4\u05E2\u05D9\u05DC \u05D5\u05D4\u05EA\u05E0\u05D0\u05D9\u05DD \u05DC\u05EA\u05D9\u05D0\u05D5\u05DD"
      ],
      [
        "12:30",
        "Lunch stop, arrangements confirmed in advance",
        "\u05E2\u05E6\u05D9\u05E8\u05EA \u05E6\u05D4\u05E8\u05D9\u05D9\u05DD, \u05D1\u05EA\u05D9\u05D0\u05D5\u05DD \u05DE\u05E8\u05D0\u05E9"
      ],
      ["13:30", "River time on the Mae Wang", "\u05D6\u05DE\u05DF \u05E2\u05DC \u05D4\u05E0\u05D4\u05E8 \u05D1\u05DE\u05D0\u05D4 \u05D5\u05D5\u05D0\u05E0\u05D2"],
      ["15:00", "Pha Chor canyon walls", "\u05E7\u05D9\u05E8\u05D5\u05EA \u05E7\u05E0\u05D9\u05D5\u05DF \u05E4\u05D4 \u05E6'\u05D5\u05E8"],
      ["17:00", "Back at your hotel", "\u05D7\u05D6\u05E8\u05D4 \u05DC\u05DE\u05DC\u05D5\u05DF"]
    ]
  },
  {
    slug: "samoeng-loop-mountain-circuit",
    image: TOUR_IMAGE_MAP["samoeng-loop-mountain-circuit"],
    hours: 7,
    shabbatFriendly: true,
    places: ["samoeng"],
    shortName: ["Samoeng Loop", "\u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2"],
    tag: ["The Mountain Circuit", "\u05DE\u05E2\u05D2\u05DC \u05D4\u05D4\u05E8\u05D9\u05DD"],
    badge: ["Scenic Drive", "\u05E0\u05E1\u05D9\u05E2\u05EA \u05E0\u05D5\u05E3"],
    desc: [
      "A mountain loop of viewpoints, rural villages, a hilltop farm and market stops.",
      "\u05DC\u05D5\u05DC\u05D0\u05EA \u05D4\u05E8\u05D9\u05DD \u05E9\u05DC \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA, \u05DB\u05E4\u05E8\u05D9\u05DD \u05DB\u05E4\u05E8\u05D9\u05D9\u05DD, \u05D7\u05D5\u05D5\u05D4 \u05E2\u05DC \u05E4\u05E1\u05D2\u05D4 \u05D5\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D1\u05E9\u05D5\u05D5\u05E7\u05D9\u05DD."
    ],
    meal: TOUR_MEAL_NOTE,
    itinerary: [
      ["08:00", "Hotel pickup", "\u05D0\u05D9\u05E1\u05D5\u05E3 \u05DE\u05D4\u05DE\u05DC\u05D5\u05DF"],
      [
        "09:30",
        "Up the loop \u2014 first viewpoints",
        "\u05E2\u05D5\u05DC\u05D9\u05DD \u05DC\u05DC\u05D5\u05DC\u05D0\u05D4 \u2014 \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05E8\u05D0\u05E9\u05D5\u05E0\u05D5\u05EA"
      ],
      ["10:30", "Village and temple stop", "\u05E2\u05E6\u05D9\u05E8\u05D4 \u05D1\u05DB\u05E4\u05E8 \u05D5\u05D1\u05DE\u05E7\u05D3\u05E9"],
      [
        "12:00",
        "Lunch stop, arrangements confirmed in advance",
        "\u05E2\u05E6\u05D9\u05E8\u05EA \u05E6\u05D4\u05E8\u05D9\u05D9\u05DD, \u05D1\u05EA\u05D9\u05D0\u05D5\u05DD \u05DE\u05E8\u05D0\u05E9"
      ],
      ["14:00", "Hmong village and market", "\u05DB\u05E4\u05E8 \u05D4\u05DE\u05D5\u05E0\u05D2 \u05D5\u05E9\u05D5\u05E7"],
      ["16:30", "Lakeside stop, then home", "\u05E2\u05E6\u05D9\u05E8\u05D4 \u05E2\u05DC \u05E9\u05E4\u05EA \u05D4\u05D0\u05D2\u05DD, \u05D5\u05D0\u05D6 \u05D4\u05D1\u05D9\u05EA\u05D4"]
    ]
  }
];
var DIFFICULTY_LABEL = {
  easy: ["Easy", "\u05E7\u05DC"],
  moderate: ["Moderate", "\u05D1\u05D9\u05E0\u05D5\u05E0\u05D9"],
  challenging: ["Challenging", "\u05DE\u05D0\u05EA\u05D2\u05E8"]
};
var DURATION_HE = {
  "5-7 hours": "5-7 \u05E9\u05E2\u05D5\u05EA",
  "6-7 hours": "6-7 \u05E9\u05E2\u05D5\u05EA",
  "7-8 hours": "7-8 \u05E9\u05E2\u05D5\u05EA",
  "8-9 hours": "8-9 \u05E9\u05E2\u05D5\u05EA"
};

// shared/tourPaths.ts
var HE_TOUR_PATH = /^\/he\/tours\/([^/]+)$/;
function tourPath(slug, language) {
  return language === "he" ? `/he/tours/${slug}` : `/tours/${slug}`;
}
function tourAlternates(slug) {
  return {
    en: tourPath(slug, "en"),
    he: tourPath(slug, "he"),
    "x-default": tourPath(slug, "en")
  };
}
function hebrewTourSlug(path2) {
  return path2.match(HE_TOUR_PATH)?.[1] ?? null;
}
function hebrewTourSeoMeta(slug) {
  const tour = WIRO_TOUR_CATALOG.find((t2) => t2.slug === slug);
  if (!tour) return null;
  const story = WIRO_TOUR_STORIES.find((s) => s.slug === slug);
  return {
    title: `${tour.nameHe}: \u05D8\u05D9\u05D5\u05DC \u05D2\u05F3\u05D9\u05E4\u05D9\u05DD \u05E4\u05E8\u05D8\u05D9 \u05DE\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9`,
    description: `${story ? `${story.desc[1]} ` : ""}\u05D8\u05D9\u05D5\u05DC \u05D2\u05F3\u05D9\u05E4\u05D9\u05DD \u05E4\u05E8\u05D8\u05D9 \u05D1\u05E8\u05DB\u05D1 4x4 \u05DE\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9, \u05E2\u05DD \u05D0\u05D9\u05E1\u05D5\u05E3 \u05D5\u05EA\u05DB\u05E0\u05D5\u05DF \u05D0\u05E8\u05D5\u05D7\u05D5\u05EA \u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9 \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA.`
  };
}

// server/routes/sitemap.ts
function escapeXml2(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
var COMMERCIAL_PAGES = COMMERCIAL_SEO_ROUTE_PAIRS.flatMap(
  (pair) => [pair.paths.en, pair.paths.he].map((path2) => ({
    path: path2,
    priority: "0.9",
    changefreq: "monthly",
    lastmod: null
  }))
);
var STATIC_PAGES = [
  { path: "/", priority: "1.0", changefreq: "weekly", lastmod: null },
  {
    path: "/tours",
    priority: "0.9",
    changefreq: "weekly",
    lastmod: null
  },
  {
    path: "/packages",
    priority: "0.9",
    changefreq: "weekly",
    lastmod: null
  },
  {
    path: "/packages/northern-thailand-3d2n",
    priority: "0.9",
    changefreq: "monthly",
    lastmod: null
  },
  {
    path: "/packages/grand-tour-laos-14d",
    priority: "0.9",
    changefreq: "monthly",
    lastmod: null
  },
  {
    path: "/book",
    priority: "0.4",
    changefreq: "yearly",
    lastmod: null
  },
  {
    path: "/blog",
    priority: "0.8",
    changefreq: "weekly",
    lastmod: null
  },
  {
    path: "/gallery",
    priority: "0.8",
    changefreq: "weekly",
    lastmod: null
  },
  {
    path: "/reviews",
    priority: "0.8",
    changefreq: "weekly",
    lastmod: null
  },
  {
    path: "/about",
    priority: "0.6",
    changefreq: "monthly",
    lastmod: null
  },
  ...COMMERCIAL_PAGES,
  {
    path: "/accessible-tours",
    priority: "0.9",
    changefreq: "monthly",
    lastmod: null
  },
  {
    path: "/car-rental",
    priority: "0.9",
    changefreq: "monthly",
    lastmod: null
  },
  {
    path: "/motorcycle-tours",
    priority: "0.9",
    changefreq: "monthly",
    lastmod: null
  },
  {
    path: "/motorcycle-tours/samoeng-loop",
    priority: "0.9",
    changefreq: "monthly",
    lastmod: null
  },
  {
    path: "/motorcycle-tours/samoeng-loop/map",
    priority: "0.7",
    changefreq: "monthly",
    lastmod: null
  },
  {
    path: "/motorcycle-tours/mae-hong-son-loop",
    priority: "0.9",
    changefreq: "monthly",
    lastmod: null
  },
  {
    path: "/faq",
    priority: "0.8",
    changefreq: "monthly",
    lastmod: null
  },
  {
    path: "/contact",
    priority: "0.8",
    changefreq: "monthly",
    lastmod: null
  },
  {
    path: "/terms",
    priority: "0.3",
    changefreq: "yearly",
    lastmod: null
  },
  {
    path: "/privacy",
    priority: "0.3",
    changefreq: "yearly",
    lastmod: null
  }
];
function formatDate(date2) {
  if (!date2) return null;
  const d = typeof date2 === "string" ? new Date(date2) : date2;
  if (isNaN(d.getTime())) return null;
  return d.toISOString().split("T")[0];
}
function buildHreflangLinks(siteUrl, path2) {
  const escaped = escapeXml2(siteUrl);
  const commercialRoute = getCommercialSeoRoute(path2);
  if (commercialRoute) {
    const { pair } = commercialRoute;
    return [
      `    <xhtml:link rel="alternate" hreflang="en" href="${escaped}${escapeXml2(pair.paths.en)}"/>`,
      `    <xhtml:link rel="alternate" hreflang="he" href="${escaped}${escapeXml2(pair.paths.he)}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escaped}${escapeXml2(pair.paths.en)}"/>`
    ].join("\n");
  }
  const tourSlug = hebrewTourSlug(path2) ?? path2.match(/^\/tours\/([^/]+)$/)?.[1] ?? null;
  if (tourSlug) {
    const alt = tourAlternates(tourSlug);
    return [
      `    <xhtml:link rel="alternate" hreflang="en" href="${escaped}${escapeXml2(alt.en)}"/>`,
      `    <xhtml:link rel="alternate" hreflang="he" href="${escaped}${escapeXml2(alt.he)}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escaped}${escapeXml2(alt["x-default"])}"/>`
    ].join("\n");
  }
  const escapedPath = escapeXml2(path2);
  return [
    `    <xhtml:link rel="alternate" hreflang="en" href="${escaped}${escapedPath}"/>`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escaped}${escapedPath}"/>`
  ].join("\n");
}
function buildUrlEntry(siteUrl, path2, lastmod, changefreq, priority) {
  return `  <url>
    <loc>${escapeXml2(siteUrl)}${escapeXml2(path2)}</loc>
${lastmod ? `    <lastmod>${lastmod}</lastmod>
` : ""}    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${buildHreflangLinks(siteUrl, path2)}
  </url>`;
}
function uniqueByPath(entries) {
  const seen = /* @__PURE__ */ new Set();
  return entries.filter((entry) => {
    if (!entry.path.startsWith("/") || /[?#]/.test(entry.path)) return false;
    if (seen.has(entry.path)) return false;
    seen.add(entry.path);
    return true;
  });
}
function generateSitemap(tours2, blogs, packages, siteUrl) {
  const cleanSiteUrl = siteUrl.replace(/\/+$/, "");
  const entries = uniqueByPath([
    ...STATIC_PAGES,
    ...tours2.filter((t2) => isCanonicalTourOrPackageSlug(t2.slug)).map((t2) => ({
      path: `/tours/${t2.slug}`,
      lastmod: formatDate(t2.updatedAt),
      changefreq: "weekly",
      priority: "0.85"
    })).sort((a, b) => a.path.localeCompare(b.path)),
    ...CORE_TOUR_SLUGS.map((slug) => ({
      path: `/tours/${slug}`,
      lastmod: null,
      changefreq: "monthly",
      priority: "0.85"
    })),
    // Hebrew twins of the core tours (/he/tours/:slug).
    ...CORE_TOUR_SLUGS.map((slug) => ({
      path: tourPath(slug, "he"),
      lastmod: null,
      changefreq: "monthly",
      priority: "0.85"
    })),
    ...packages.filter((p) => isCanonicalTourOrPackageSlug(p.slug)).map((p) => ({
      path: `/packages/${p.slug}`,
      lastmod: formatDate(p.updatedAt),
      changefreq: "monthly",
      priority: "0.8"
    })).sort((a, b) => a.path.localeCompare(b.path)),
    ...blogs.filter((b) => isCanonicalBlogSlug(b.slug)).map((b) => ({
      path: `/blog/${b.slug}`,
      lastmod: formatDate(
        getReviewedBlogPost(b.slug)?.reviewedAt || b.updatedAt || b.publishedAt
      ),
      changefreq: "monthly",
      priority: "0.6"
    })).sort((a, b) => a.path.localeCompare(b.path)),
    ...FALLBACK_BLOG_POSTS.map((post) => ({
      path: `/blog/${post.slug}`,
      lastmod: formatDate(post.updatedAt || post.publishedAt),
      changefreq: "monthly",
      priority: "0.6"
    }))
  ]);
  const urls = entries.map(
    (p) => buildUrlEntry(cleanSiteUrl, p.path, p.lastmod, p.changefreq, p.priority)
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;
}
async function loadSitemapSources(loaders) {
  const sourceNames = ["tours", "blogs", "packages"];
  const results = await Promise.allSettled([
    loaders.tours(),
    loaders.blogs(),
    loaders.packages()
  ]);
  const sources = {
    tours: [],
    blogs: [],
    packages: []
  };
  results.forEach((result, index2) => {
    const sourceName = sourceNames[index2];
    if (result.status === "fulfilled") {
      sources[sourceName] = result.value;
      return;
    }
    const message = result.reason instanceof Error ? result.reason.message : String(result.reason);
    console.warn(
      `[Sitemap] ${sourceName} unavailable; serving remaining URLs: ${message}`
    );
  });
  return sources;
}
function registerSitemapRoute(app2) {
  app2.get("/sitemap.xml", async (_req, res) => {
    try {
      const { tours: tours2, blogs, packages } = await loadSitemapSources({
        tours: async () => (await getAllActiveTours()).map((t2) => ({
          slug: t2.slug,
          updatedAt: t2.updatedAt
        })),
        blogs: async () => (await getAllPublishedBlogPosts()).map((b) => ({
          slug: b.slug,
          publishedAt: b.publishedAt
        })),
        packages: async () => (await getPublishedTourPackages()).map((p) => ({
          slug: p.slug,
          updatedAt: p.updatedAt
        }))
      });
      const siteUrl = process.env.SITE_URL || "https://www.wiro4x4indochina.com";
      const xml = generateSitemap(tours2, blogs, packages, siteUrl);
      res.set("Content-Type", "application/xml; charset=utf-8");
      res.set(
        "Cache-Control",
        "public, s-maxage=3600, stale-while-revalidate=86400"
      );
      res.send(xml);
    } catch (err) {
      console.error("[Sitemap] Failed to generate:", err);
      res.status(500).send("Failed to generate sitemap");
    }
  });
}

// server/routes/whatsapp.ts
init_whatsappService();
init_db();
import crypto from "crypto";

// server/rateLimit.ts
var memoryStore = /* @__PURE__ */ new Map();
var cleanupTimer = setInterval(
  () => {
    const now = Date.now();
    memoryStore.forEach((entry, key) => {
      if (entry.resetAt <= now) {
        memoryStore.delete(key);
      }
    });
  },
  5 * 60 * 1e3
);
if (typeof cleanupTimer === "object" && "unref" in cleanupTimer) {
  cleanupTimer.unref();
}
var redisClient = null;
var redisAvailable = false;
var redisInitAttempted = false;
async function getRedis() {
  if (redisInitAttempted) return redisClient;
  redisInitAttempted = true;
  const url = process.env.REDIS_URL;
  if (!url) return null;
  try {
    const { default: Redis } = await import("ioredis");
    redisClient = new Redis(url, {
      maxRetriesPerRequest: 1,
      connectTimeout: 3e3,
      lazyConnect: true,
      enableOfflineQueue: false
    });
    await redisClient.connect();
    redisAvailable = true;
    console.log("[RateLimit] Redis connected successfully");
    return redisClient;
  } catch (err) {
    console.warn(
      "[RateLimit] Redis unavailable, using in-memory fallback:",
      err
    );
    redisClient = null;
    redisAvailable = false;
    return null;
  }
}
getRedis().catch(() => {
});
function checkRateLimitMemory(key, maxRequests, windowMs) {
  const now = Date.now();
  const entry = memoryStore.get(key);
  if (!entry || entry.resetAt <= now) {
    memoryStore.set(key, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      remaining: maxRequests - 1,
      resetAt: now + windowMs
    };
  }
  if (entry.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }
  entry.count++;
  return {
    allowed: true,
    remaining: maxRequests - entry.count,
    resetAt: entry.resetAt
  };
}
async function checkRateLimitRedis(redis, key, maxRequests, windowMs) {
  const now = Date.now();
  const windowId = Math.floor(now / windowMs);
  const redisKey = `rl:${key}:${windowId}`;
  const ttlSeconds = Math.ceil(windowMs / 1e3);
  try {
    const count5 = await redis.incr(redisKey);
    if (count5 === 1) {
      await redis.expire(redisKey, ttlSeconds);
    }
    const resetAt = (windowId + 1) * windowMs;
    const allowed = count5 <= maxRequests;
    const remaining = Math.max(0, maxRequests - count5);
    return { allowed, remaining, resetAt };
  } catch (err) {
    console.warn("[RateLimit] Redis error, falling back to memory:", err);
    redisAvailable = false;
    return checkRateLimitMemory(key, maxRequests, windowMs);
  }
}
function checkRateLimit(key, maxRequests = 10, windowMs = 6e4) {
  if (!redisAvailable || !redisClient) {
    return checkRateLimitMemory(key, maxRequests, windowMs);
  }
  const memResult = checkRateLimitMemory(key, maxRequests, windowMs);
  checkRateLimitRedis(redisClient, key, maxRequests, windowMs).catch(() => {
  });
  return memResult;
}

// server/routes/whatsapp.ts
init_postTourReviewService();

// server/n8nAutomation.ts
import { randomUUID } from "crypto";
function isDisabled(value) {
  return value ? ["0", "false", "no", "off"].includes(value.toLowerCase()) : false;
}
function getTimeoutMs() {
  const configured = Number(process.env.N8N_WEBHOOK_TIMEOUT_MS ?? 5e3);
  if (!Number.isFinite(configured) || configured < 1e3) return 5e3;
  return Math.min(configured, 15e3);
}
function buildEventId(event) {
  return `${event}:${randomUUID()}`;
}
async function dispatchN8nEvent(event, payload) {
  if (isDisabled(process.env.N8N_AUTOMATION_ENABLED)) {
    return { dispatched: false, reason: "n8n_disabled" };
  }
  const webhookUrl = process.env.N8N_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return { dispatched: false, reason: "n8n_webhook_not_configured" };
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), getTimeoutMs());
  const envelope = {
    source: "wiro4x4",
    schemaVersion: 1,
    event,
    eventId: buildEventId(event),
    occurredAt: (/* @__PURE__ */ new Date()).toISOString(),
    payload
  };
  try {
    const headers = {
      "Content-Type": "application/json",
      "X-Wiro-Event": event,
      "X-Wiro-Event-Id": envelope.eventId
    };
    const secret = process.env.N8N_WEBHOOK_SECRET?.trim();
    if (secret) headers["X-Wiro-Automation-Secret"] = secret;
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(envelope),
      signal: controller.signal
    });
    if (!response.ok) {
      console.error("[n8n] Webhook rejected event", {
        event,
        status: response.status
      });
      return {
        dispatched: false,
        reason: "n8n_webhook_rejected",
        status: response.status
      };
    }
    return { dispatched: true, reason: "sent", status: response.status };
  } catch (err) {
    console.error("[n8n] Webhook dispatch failed", { event, err });
    return { dispatched: false, reason: "n8n_webhook_failed" };
  } finally {
    clearTimeout(timeout);
  }
}
function dispatchN8nEventInBackground(event, payload) {
  dispatchN8nEvent(event, payload).catch((err) => {
    console.error("[n8n] Unexpected dispatch failure", { event, err });
  });
}

// server/routes/whatsapp.ts
function verifyWebhookSignature(rawBody, signature) {
  const appSecret = process.env.WHATSAPP_APP_SECRET;
  if (!appSecret) {
    return true;
  }
  if (!signature) {
    console.warn("[WhatsApp] Missing X-Hub-Signature-256 header");
    return false;
  }
  const expectedSig = "sha256=" + crypto.createHmac("sha256", appSecret).update(rawBody).digest("hex");
  if (expectedSig.length !== signature.length) return false;
  let mismatch = 0;
  for (let i = 0; i < expectedSig.length; i++) {
    mismatch |= expectedSig.charCodeAt(i) ^ signature.charCodeAt(i);
  }
  return mismatch === 0;
}
function registerWhatsAppWebhookRoute(app2) {
  app2.get("/api/whatsapp/webhook", (req, res) => {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];
    if (mode === "subscribe" && token === getVerifyToken()) {
      console.log("[WhatsApp] Webhook verified successfully");
      res.status(200).send(challenge || "OK");
    } else {
      console.warn("[WhatsApp] Webhook verification failed \u2014 token mismatch");
      res.sendStatus(403);
    }
  });
  app2.post("/api/whatsapp/webhook", async (req, res) => {
    const signature = req.headers["x-hub-signature-256"];
    const rawBody = typeof req.body === "string" ? req.body : JSON.stringify(req.body);
    if (!verifyWebhookSignature(rawBody, signature)) {
      console.warn("[WhatsApp] Invalid webhook signature \u2014 rejecting");
      res.sendStatus(403);
      return;
    }
    res.sendStatus(200);
    try {
      const body = req.body;
      if (body?.object !== "whatsapp_business_account") {
        return;
      }
      const entries = body.entry;
      if (!Array.isArray(entries)) return;
      for (const entry of entries) {
        const changes = entry.changes;
        if (!Array.isArray(changes)) continue;
        for (const change of changes) {
          if (change.field !== "messages") continue;
          const value = change.value;
          if (!value) continue;
          const statuses = value.statuses;
          if (Array.isArray(statuses)) {
            for (const status of statuses) {
              const waMessageId = status.id;
              const statusValue = status.status;
              if (waMessageId && statusValue && ["sent", "delivered", "read", "failed"].includes(statusValue)) {
                try {
                  await updateWhatsAppMessageStatus(
                    waMessageId,
                    statusValue
                  );
                  if (statusValue === "read") {
                    await recordPostTourReviewOpenedByMessageId(waMessageId);
                  }
                  dispatchN8nEventInBackground("whatsapp.status_updated", {
                    messageId: waMessageId,
                    status: statusValue,
                    rawStatus: status
                  });
                } catch (err) {
                  console.error("[WhatsApp] Status update error:", err);
                }
              }
            }
          }
          const messages = value.messages;
          const contacts = value.contacts;
          if (!Array.isArray(messages)) continue;
          for (const msg of messages) {
            if (msg.type !== "text") continue;
            const from = msg.from;
            const text2 = msg.text?.body;
            const messageId = msg.id;
            if (!from || !text2) continue;
            const { allowed } = checkRateLimit(
              `wa:${from}`,
              30,
              60 * 60 * 1e3
            );
            if (!allowed) {
              console.warn(`[WhatsApp] Rate limited auto-reply for ${from}`);
              continue;
            }
            const contact = Array.isArray(contacts) ? contacts.find((c) => c.wa_id === from) : void 0;
            const contactName = contact?.profile?.name;
            await handleIncomingMessage({
              from,
              name: contactName,
              text: text2,
              messageId
            });
            dispatchN8nEventInBackground("whatsapp.message_received", {
              from,
              name: contactName ?? null,
              text: text2,
              messageId: messageId ?? null
            });
          }
        }
      }
    } catch (err) {
      console.error("[WhatsApp] Webhook processing error:", err);
    }
  });
  if (isWhatsAppConfigured()) {
    console.log("[WhatsApp] Webhook routes registered (API configured)");
  } else {
    console.log(
      "[WhatsApp] Webhook routes registered (API not configured \u2014 auto-replies disabled)"
    );
  }
}

// server/routes/postTourReviewClick.ts
init_postTourReviewService();
var DEFAULT_REDIRECT = "https://wiro4x4indochina.com/reviews";
function registerPostTourReviewClickRoute(app2) {
  app2.get("/api/post-tour-review/click/:token", async (req, res) => {
    const token = String(req.params.token ?? "").trim();
    if (!token) {
      res.redirect(302, DEFAULT_REDIRECT);
      return;
    }
    try {
      const entry = await recordPostTourReviewClickByToken(token);
      if (!entry) {
        res.redirect(302, DEFAULT_REDIRECT);
        return;
      }
      const redirectUrl = `${DEFAULT_REDIRECT}?bookingId=${entry.bookingId}&source=whatsapp`;
      res.redirect(302, redirectUrl);
    } catch (error) {
      console.error("[PostTourReview] Click tracking error:", error);
      res.redirect(302, DEFAULT_REDIRECT);
    }
  });
}

// server/routes/agentApi.ts
init_db();
init_analytics();
init_schema();
import { Router } from "express";
import { eq as eq29, desc as desc25, and as and17, gte as gte9 } from "drizzle-orm";
var agentApi = Router();
agentApi.use((req, res, next) => {
  const key = req.headers["x-agent-key"];
  if (!process.env.WIRO_AGENT_KEY) {
    res.status(503).json({ error: "Agent API not configured" });
    return;
  }
  if (key !== process.env.WIRO_AGENT_KEY) {
    res.status(401).json({ error: "Invalid agent API key" });
    return;
  }
  next();
});
agentApi.get("/analytics/summary", async (_req, res) => {
  try {
    const overview = await getAnalyticsOverview();
    const topTours = await getTopTours();
    const funnel = await getLeadFunnel();
    res.json({ overview, topTours, funnel });
  } catch (_e) {
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});
agentApi.get("/analytics/top-pages", async (_req, res) => {
  try {
    const topTours = await getTopTours();
    res.json({ topTours });
  } catch (_e) {
    res.status(500).json({ error: "Failed to fetch top pages" });
  }
});
agentApi.get("/bookings/pending", async (_req, res) => {
  try {
    const db = await getDb();
    if (!db) {
      res.json({ count: 0, pending: [] });
      return;
    }
    const pending = await db.select().from(bookings).where(eq29(bookings.status, "pending")).orderBy(desc25(bookings.createdAt)).limit(20);
    res.json({ count: pending.length, pending });
  } catch (_e) {
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});
agentApi.get("/bookings/pipeline", async (_req, res) => {
  try {
    const funnel = await getLeadFunnel();
    res.json(funnel);
  } catch (_e) {
    res.status(500).json({ error: "Failed to fetch pipeline" });
  }
});
agentApi.get("/finance/summary", async (_req, res) => {
  try {
    const revenue = await getRevenueByMonth();
    res.json({ revenue });
  } catch (_e) {
    const msg = _e instanceof Error ? _e.message : "Unknown error";
    res.status(500).json({ error: "Failed to fetch finance data", detail: msg });
  }
});
agentApi.get("/activity/recent", async (_req, res) => {
  try {
    const activity = await getRecentActivity();
    res.json({ activity });
  } catch (_e) {
    res.status(500).json({ error: "Failed to fetch activity" });
  }
});
agentApi.get("/whatsapp/recent", async (req, res) => {
  try {
    const db = await getDb();
    if (!db) {
      res.json({ count: 0, messages: [] });
      return;
    }
    const hours = parseInt(req.query.hours) || 24;
    const since = new Date(Date.now() - hours * 60 * 60 * 1e3);
    const messages = await db.select().from(whatsappMessages).where(
      and17(
        eq29(whatsappMessages.direction, "incoming"),
        gte9(whatsappMessages.createdAt, since)
      )
    ).orderBy(desc25(whatsappMessages.createdAt)).limit(20);
    res.json({ count: messages.length, messages });
  } catch (_e) {
    const msg = _e instanceof Error ? _e.message : "Unknown error";
    res.status(500).json({ error: "Failed to fetch WhatsApp messages", detail: msg });
  }
});
agentApi.post("/eli/dispatch", async (req, res) => {
  try {
    const { task, agentId } = req.body;
    console.log(`[EliDispatch] ${agentId}: ${task}`);
    res.json({ received: true, agentId, task });
  } catch (_e) {
    res.status(500).json({ error: "Dispatch failed" });
  }
});
agentApi.get("/chat/context", async (_req, res) => {
  try {
    const { getAllActiveTours: getAllActiveTours2 } = await Promise.resolve().then(() => (init_db(), db_exports));
    const tours2 = await getAllActiveTours2();
    const tourList = tours2.slice(0, 10).map((t2) => ({
      name: t2.name,
      price: t2.price,
      duration: t2.duration,
      description: typeof t2.description === "string" ? t2.description.slice(0, 100) : ""
    }));
    res.json({ tours: tourList, updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
  } catch (_e) {
    res.json({ tours: [], updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
  }
});
agentApi.get("/reminders/process", async (_req, res) => {
  try {
    const { processReminders: processReminders3 } = await Promise.resolve().then(() => (init_bookingReminder(), bookingReminder_exports));
    const sent = await processReminders3();
    res.json({ success: true, remindersSent: sent });
  } catch (_e) {
    const msg = _e instanceof Error ? _e.message : "Unknown error";
    res.status(500).json({ error: "Failed to process reminders", detail: msg });
  }
});
agentApi.get("/upsells/process", async (_req, res) => {
  try {
    const { processUpsells: processUpsells2 } = await Promise.resolve().then(() => (init_upsellService(), upsellService_exports));
    const sent = await processUpsells2();
    res.json({ success: true, upsellsSent: sent });
  } catch (_e) {
    const msg = _e instanceof Error ? _e.message : "Unknown error";
    res.status(500).json({ error: "Failed to process upsells", detail: msg });
  }
});
agentApi.get(
  "/post-tour-reviews/process",
  async (_req, res) => {
    try {
      const { processDuePostTourReviewRequests: processDuePostTourReviewRequests2 } = await Promise.resolve().then(() => (init_postTourReviewService(), postTourReviewService_exports));
      const result = await processDuePostTourReviewRequests2();
      res.json({ success: true, ...result });
    } catch (_e) {
      const msg = _e instanceof Error ? _e.message : "Unknown error";
      res.status(500).json({ error: "Failed to process post-tour reviews", detail: msg });
    }
  }
);
agentApi.get(
  "/post-tour-reviews/weekly-metric",
  async (_req, res) => {
    try {
      const { getWeeklyPostTourReviewMetric: getWeeklyPostTourReviewMetric2 } = await Promise.resolve().then(() => (init_postTourReviewService(), postTourReviewService_exports));
      const metric = await getWeeklyPostTourReviewMetric2();
      res.json(metric);
    } catch (_e) {
      const msg = _e instanceof Error ? _e.message : "Unknown error";
      res.status(500).json({ error: "Failed to fetch weekly metric", detail: msg });
    }
  }
);
agentApi.get("/competitor/check", async (_req, res) => {
  try {
    const { checkCompetitors: checkCompetitors2 } = await Promise.resolve().then(() => (init_competitorMonitor(), competitorMonitor_exports));
    const report = await checkCompetitors2();
    res.json({ ok: true, report });
  } catch (_e) {
    const msg = _e instanceof Error ? _e.message : "Unknown error";
    res.status(500).json({ error: "Competitor check failed", detail: msg });
  }
});
function registerAgentApiRoutes(app2) {
  app2.use("/api/agent", agentApi);
}

// server/routes/n8n.ts
init_db();
import { createHash, timingSafeEqual } from "crypto";
import { z as z3 } from "zod";

// server/abandonedBookingService.ts
init_const();

// shared/escapeHtml.ts
function escapeHtml(str) {
  if (!str) return "";
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// server/sentry.ts
var _sentryInitialized = false;
var _sentryModule = null;
function initSentry() {
  if (_sentryInitialized) return _sentryModule;
  _sentryInitialized = true;
  const dsn = process.env.SENTRY_DSN;
  if (!dsn) {
    console.warn("[Sentry] SENTRY_DSN not set \u2014 error monitoring disabled");
    return null;
  }
  try {
    const Sentry = __require("@sentry/node");
    Sentry.init({
      dsn,
      environment: process.env.NODE_ENV || "development",
      tracesSampleRate: 0.1
    });
    _sentryModule = Sentry;
    console.log("[Sentry] Initialized successfully");
    return Sentry;
  } catch (err) {
    console.warn("[Sentry] Failed to initialize:", err);
    _sentryModule = null;
    return null;
  }
}
function captureException(error) {
  const Sentry = initSentry();
  if (Sentry) {
    Sentry.captureException(error);
  }
}

// server/abandonedBookingService.ts
var _resend = null;
function getResend() {
  if (!_resend) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn(
        "[AbandonedBooking] No RESEND_API_KEY \u2014 emails will not be sent"
      );
      return null;
    }
    const { Resend: Resend8 } = __require("resend");
    _resend = new Resend8(apiKey);
  }
  return _resend;
}
var SENDER = `${COMPANY_NAME} <${EMAIL_SENDERS.updates}>`;
function buildRecoveryEmailHtml(lead) {
  const name = escapeHtml(lead.name) || "Traveler";
  const inquiryNote = lead.message || lead.notes ? `<p style="background: #fff8e1; padding: 12px 16px; border-radius: 8px; border-left: 4px solid #f5a623; font-style: italic; margin: 20px 0;">"${escapeHtml(lead.message || lead.notes)}"</p>` : "";
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0;">
  <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
    <!-- Header -->
    <div style="background: linear-gradient(135deg, #1a4d2e 0%, #2d6a4f 100%); color: white; padding: 30px 20px; border-radius: 10px 10px 0 0; text-align: center;">
      <h1 style="margin: 0; font-size: 28px;">\u{1F699} WIRO 4x4</h1>
      <p style="margin: 10px 0 0 0; opacity: 0.9; font-size: 16px;">Still planning your Chiang Mai adventure?</p>
    </div>

    <!-- English Content -->
    <div style="background: #ffffff; padding: 30px 20px; border-left: 1px solid #e0e0e0; border-right: 1px solid #e0e0e0;">
      <p style="font-size: 16px;">Dear ${name},</p>

      <p>We noticed you recently inquired about a tour with us but haven't booked yet. We'd love to help you plan the perfect Chiang Mai adventure!</p>

      ${inquiryNote}

      <h3 style="color: #1a4d2e; margin-top: 25px;">Why travelers choose WIRO 4x4:</h3>

      <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
        <tr>
          <td style="padding: 12px; vertical-align: top; width: 40px;">\u{1F37D}\uFE0F</td>
          <td style="padding: 12px;">
            <strong>Certified Kosher Meals</strong><br>
            <span style="color: #666;">Enjoy authentic kosher dining throughout your journey \u2014 carefully prepared and certified.</span>
          </td>
        </tr>
        <tr>
          <td style="padding: 12px; vertical-align: top; width: 40px;">\u{1F5E3}\uFE0F</td>
          <td style="padding: 12px;">
            <strong>Hebrew-Speaking Guide</strong><br>
            <span style="color: #666;">Your personal guide speaks fluent Hebrew and knows every hidden gem in Northern Thailand.</span>
          </td>
        </tr>
        <tr>
          <td style="padding: 12px; vertical-align: top; width: 40px;">\u{1F3AF}</td>
          <td style="padding: 12px;">
            <strong>Custom Itineraries</strong><br>
            <span style="color: #666;">Every trip is tailored to your group \u2014 from family-friendly to extreme off-road adventures.</span>
          </td>
        </tr>
      </table>

      <div style="text-align: center; margin: 30px 0;">
        <a href="${COMPANY_WEBSITE}/booking" style="display: inline-block; background: #f5a623; color: white; padding: 16px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px;">
          Book Your Adventure
        </a>
      </div>

      <div style="background: #e8f5e9; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #2d6a4f; text-align: center;">
        <p style="margin: 0 0 8px 0; font-weight: bold; color: #1a4d2e;">Have questions? Chat with us instantly!</p>
        <a href="https://wa.me/${COMPANY_WHATSAPP}" style="display: inline-block; background: #25d366; color: white; padding: 10px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">
          \u{1F4AC} WhatsApp Us
        </a>
      </div>

      <!-- Hebrew Section -->
      <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 30px 0;">

      <div dir="rtl" style="text-align: right;">
        <p style="font-size: 16px;">\u05E9\u05DC\u05D5\u05DD ${name},</p>

        <p>\u05E9\u05DE\u05E0\u05D5 \u05DC\u05D1 \u05E9\u05D4\u05EA\u05E2\u05E0\u05D9\u05D9\u05E0\u05EA \u05DC\u05D0\u05D7\u05E8\u05D5\u05E0\u05D4 \u05D1\u05D8\u05D9\u05D5\u05DC \u05D0\u05D9\u05EA\u05E0\u05D5 \u05D0\u05DA \u05E2\u05D3\u05D9\u05D9\u05DF \u05DC\u05D0 \u05D4\u05D6\u05DE\u05E0\u05EA. \u05E0\u05E9\u05DE\u05D7 \u05DC\u05E2\u05D6\u05D5\u05E8 \u05DC\u05DA \u05DC\u05EA\u05DB\u05E0\u05DF \u05D0\u05EA \u05D4\u05D4\u05E8\u05E4\u05EA\u05E7\u05D4 \u05D4\u05DE\u05D5\u05E9\u05DC\u05DE\u05EA \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9!</p>

        <h3 style="color: #1a4d2e;">\u05DC\u05DE\u05D4 \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05D1-WIRO 4x4:</h3>

        <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
          <tr>
            <td style="padding: 12px;">
              <strong>\u05D0\u05E8\u05D5\u05D7\u05D5\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA \u05DE\u05D5\u05E1\u05DE\u05DB\u05D5\u05EA</strong> \u2014 \u05D4\u05E0\u05D0\u05D4 \u05DE\u05D0\u05D5\u05DB\u05DC \u05DB\u05E9\u05E8 \u05DC\u05D0\u05D5\u05E8\u05DA \u05DB\u05DC \u05D4\u05DE\u05E1\u05E2 \u{1F37D}\uFE0F
            </td>
          </tr>
          <tr>
            <td style="padding: 12px;">
              <strong>\u05DE\u05D3\u05E8\u05D9\u05DA \u05D3\u05D5\u05D1\u05E8 \u05E2\u05D1\u05E8\u05D9\u05EA</strong> \u2014 \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05D4\u05D0\u05D9\u05E9\u05D9 \u05E9\u05DC\u05DA \u05D3\u05D5\u05D1\u05E8 \u05E2\u05D1\u05E8\u05D9\u05EA \u05E9\u05D5\u05D8\u05E4\u05EA \u{1F5E3}\uFE0F
            </td>
          </tr>
          <tr>
            <td style="padding: 12px;">
              <strong>\u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05DE\u05D5\u05EA\u05D0\u05DE\u05D9\u05DD \u05D0\u05D9\u05E9\u05D9\u05EA</strong> \u2014 \u05DB\u05DC \u05D8\u05D9\u05D5\u05DC \u05DE\u05D5\u05EA\u05D0\u05DD \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E9\u05DC\u05DA \u{1F3AF}
            </td>
          </tr>
        </table>

        <div style="text-align: center; margin: 25px 0;">
          <a href="${COMPANY_WEBSITE}/booking" style="display: inline-block; background: #f5a623; color: white; padding: 14px 36px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 15px;">
            \u05D4\u05D6\u05DE\u05D9\u05E0\u05D5 \u05E2\u05DB\u05E9\u05D9\u05D5
          </a>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div style="background: #f8f9fa; padding: 20px; border-radius: 0 0 10px 10px; text-align: center; border-top: 1px solid #e0e0e0;">
      <p style="margin: 0; font-size: 14px; color: #666;">
        <strong>${COMPANY_NAME}</strong><br>
        Chiang Mai, Thailand<br>
        ${COMPANY_PHONE}
      </p>
      <p style="margin: 15px 0 0 0; font-size: 11px; color: #999;">
        You received this email because you inquired about a tour on our website.
        If you no longer wish to receive these emails, simply ignore this message \u2014 we won't send another.
      </p>
    </div>
  </div>
</body>
</html>`;
}
async function sendAbandonedBookingEmail(lead) {
  try {
    const resend = getResend();
    if (!resend) {
      console.warn("[AbandonedBooking] Resend not configured, skipping email");
      return false;
    }
    if (!lead.email) {
      console.warn(
        `[AbandonedBooking] Lead #${lead.id} has no email, skipping`
      );
      return false;
    }
    const html = buildRecoveryEmailHtml(lead);
    const { data, error } = await resend.emails.send({
      from: SENDER,
      to: [lead.email],
      subject: "Still planning your Chiang Mai adventure? \u{1F699} | \u05E2\u05D3\u05D9\u05D9\u05DF \u05DE\u05EA\u05DB\u05E0\u05E0\u05D9\u05DD \u05D4\u05E8\u05E4\u05EA\u05E7\u05D4 \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9?",
      html
    });
    if (error) {
      console.error(
        `[AbandonedBooking] Failed to send to ${lead.email}:`,
        error
      );
      captureException(error);
      return false;
    }
    console.log(
      `[AbandonedBooking] Recovery email sent to ${lead.email}. ID: ${data?.id}`
    );
    return true;
  } catch (error) {
    console.error("[AbandonedBooking] Error sending recovery email:", error);
    captureException(error);
    return false;
  }
}

// server/customerEmailService.ts
import { Resend } from "resend";
import { createEvents } from "ics";
init_const();
var _resend2 = null;
function getResend2() {
  if (!_resend2 && process.env.RESEND_API_KEY) {
    _resend2 = new Resend(process.env.RESEND_API_KEY);
  }
  return _resend2;
}
var SENDER_EMAIL = COMPANY_SENDER_EMAIL;
function generateCalendarEvent(booking) {
  try {
    const tourDate = new Date(booking.tourDate);
    const pickupTime = booking.pickupTime || "08:00";
    const [hours, minutes] = pickupTime.split(":").map(Number);
    const startDate = new Date(tourDate);
    startDate.setHours(hours, minutes, 0, 0);
    const endDate = new Date(startDate);
    endDate.setHours(startDate.getHours() + 8);
    const locationText = booking.pickupLocation ? `${booking.pickupLocation}, Chiang Mai, Thailand` : "Chiang Mai, Thailand";
    const descriptionLines = [
      `Your ${booking.tourType} adventure with WIRO 4x4!`,
      ``,
      `--- Booking Details ---`,
      `Booking ID: ${booking.bookingId}`,
      `Group Size: ${booking.groupSize} people`,
      `Pickup Location: ${booking.pickupLocation || "To be confirmed"}`,
      `Pickup Time: ${pickupTime}`,
      ``,
      `--- Meeting Point ---`,
      `Your hotel lobby (pickup included) or Chiang Mai Old City area.`,
      `Google Maps: https://maps.google.com/?q=Chiang+Mai+Thailand`,
      ``,
      ...booking.specialRequests ? [`Special Requests: ${booking.specialRequests}`, ``] : [],
      `--- What to Bring ---`,
      `- Comfortable clothing and closed-toe shoes`,
      `- Sunscreen and insect repellent`,
      `- Hat and sunglasses`,
      `- Camera`,
      `- Water bottle (we'll provide refills)`,
      `- Light rain jacket (seasonal)`,
      ``,
      `--- Contact / Emergency ---`,
      `Phone: ${COMPANY_PHONE}`,
      `WhatsApp: https://wa.me/${COMPANY_WHATSAPP}`,
      `Email: ${COMPANY_EMAIL}`,
      `Website: ${COMPANY_WEBSITE}`,
      ``,
      `Questions? WhatsApp us anytime: +66816401397`,
      ``,
      `We look forward to your adventure with us!`
    ];
    const event = {
      start: [
        startDate.getFullYear(),
        startDate.getMonth() + 1,
        startDate.getDate(),
        startDate.getHours(),
        startDate.getMinutes()
      ],
      end: [
        endDate.getFullYear(),
        endDate.getMonth() + 1,
        endDate.getDate(),
        endDate.getHours(),
        endDate.getMinutes()
      ],
      title: `${booking.tourType} - WIRO 4x4`,
      description: descriptionLines.join("\n"),
      location: locationText,
      geo: { lat: 18.7883, lon: 98.9853 },
      // Chiang Mai coordinates
      url: COMPANY_WEBSITE,
      status: "CONFIRMED",
      busyStatus: "BUSY",
      calName: "WIRO 4x4 Tours",
      categories: ["Travel", "Tour", "Adventure"],
      organizer: { name: COMPANY_NAME, email: "wiro.adventures@gmail.com" },
      attendees: [
        {
          name: booking.customerName,
          email: booking.customerEmail,
          rsvp: true
        }
      ],
      alarms: [
        {
          action: "display",
          description: `Reminder: Your ${booking.tourType} with WIRO 4x4 is tomorrow! Don't forget to pack: comfortable clothes, sunscreen, insect repellent, camera, water bottle.`,
          trigger: { days: 1, before: true }
        },
        {
          action: "display",
          description: `Your ${booking.tourType} with WIRO 4x4 starts in 2 hours! Pickup at: ${booking.pickupLocation || "your hotel lobby"}. WhatsApp: +66816401397`,
          trigger: { hours: 2, before: true }
        }
      ]
    };
    const { error, value } = createEvents([event]);
    if (error) {
      console.error("[Calendar] Error generating ICS file:", error);
      return null;
    }
    return value || null;
  } catch (error) {
    console.error("[Calendar] Error generating calendar event:", error);
    return null;
  }
}
async function sendCustomerConfirmation(booking) {
  try {
    const icsContent = generateCalendarEvent(booking);
    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%); color: white; padding: 30px 20px; text-align: center; border-radius: 10px 10px 0 0; }
    .header h1 { margin: 0; font-size: 28px; }
    .header p { margin: 10px 0 0 0; opacity: 0.9; }
    .content { background: #ffffff; padding: 30px 20px; border-left: 1px solid #e0e0e0; border-right: 1px solid #e0e0e0; }
    .booking-details { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f5a623; }
    .detail-row { margin: 10px 0; }
    .detail-label { font-weight: bold; color: #2d5016; }
    .calendar-button { display: inline-block; background: #f5a623; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 20px 0; text-align: center; }
    .calendar-button:hover { background: #e6951a; }
    .info-box { background: #e8f5e9; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #4a7c2c; }
    .contact-info { background: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f5a623; }
    .footer { background: #f8f9fa; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; border-top: 1px solid #e0e0e0; color: #666; font-size: 14px; }
    ul { padding-left: 20px; }
    li { margin: 8px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>\u{1F699} Booking Confirmed!</h1>
      <p>Your adventure with WIRO 4x4 is confirmed</p>
    </div>
    
    <div class="content">
      <p>Dear ${escapeHtml(booking.customerName)},</p>

      <p>Thank you for booking with <strong>WIRO 4x4 - Kosher Off-Road Adventures</strong>! We're excited to take you on an unforgettable journey through Northern Thailand.</p>

      <div class="booking-details">
        <h2 style="margin-top: 0; color: #2d5016;">\u{1F4CB} Your Booking Details</h2>
        <div class="detail-row">
          <span class="detail-label">Booking ID:</span> ${booking.bookingId}
        </div>
        <div class="detail-row">
          <span class="detail-label">Tour Type:</span> ${escapeHtml(booking.tourType)}
        </div>
        <div class="detail-row">
          <span class="detail-label">Date:</span> ${new Date(booking.tourDate).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </div>
        <div class="detail-row">
          <span class="detail-label">Group Size:</span> ${booking.groupSize} people
        </div>
        <div class="detail-row">
          <span class="detail-label">Pickup Location:</span> ${escapeHtml(booking.pickupLocation) || "To be confirmed"}
        </div>
        <div class="detail-row">
          <span class="detail-label">Pickup Time:</span> ${booking.pickupTime || "08:00 AM"}
        </div>
        ${booking.specialRequests ? `
        <div class="detail-row">
          <span class="detail-label">Special Requests:</span> ${escapeHtml(booking.specialRequests)}
        </div>
        ` : ""}
      </div>
      
      ${icsContent ? `
      <div style="text-align: center; margin: 30px 0;">
        <p style="font-size: 16px; margin-bottom: 15px;"><strong>\u{1F4C5} Add this tour to your calendar:</strong></p>
        <p style="font-size: 14px; color: #666; margin-bottom: 15px;">Click the button below or use the attached calendar file</p>
        <a href="data:text/calendar;charset=utf-8,${encodeURIComponent(icsContent)}" download="wiro-4x4-tour.ics" class="calendar-button">
          \u{1F4C5} Add to Calendar
        </a>
        <p style="font-size: 12px; color: #999; margin-top: 10px;">Works with Google Calendar, Apple Calendar, Outlook, and more</p>
      </div>
      ` : ""}
      
      <div class="info-box" style="background: #e3f2fd; border-left-color: #1976d2;">
        <h3 style="margin-top: 0; color: #1976d2;">\u{1F4CD} Meeting Point & Location</h3>
        <p><strong>Location:</strong> Chiang Mai, Thailand</p>
        <p><strong>Pickup:</strong> Your hotel lobby (pickup included) or Chiang Mai Old City area</p>
        <p style="margin-top: 10px;">
          <a href="https://maps.google.com/?q=Chiang+Mai+Thailand" style="color: #1976d2; text-decoration: underline;">View Chiang Mai on Google Maps</a>
        </p>
      </div>

      <div class="info-box">
        <h3 style="margin-top: 0; color: #2d5016;">\u{1F392} What to Bring Checklist</h3>
        <ul>
          <li>Comfortable clothing and closed-toe shoes</li>
          <li>Sunscreen (SPF 30+) and insect repellent</li>
          <li>Hat and sunglasses</li>
          <li>Camera for amazing photos</li>
          <li>Water bottle (we'll provide refills)</li>
          <li>Light rain jacket (just in case)</li>
          <li>Any personal medications</li>
          <li>Sense of adventure!</li>
        </ul>
      </div>

      <div class="contact-info">
        <h3 style="margin-top: 0; color: #f5a623;">\u{1F4DE} Contact & Emergency Info</h3>
        <p><strong>Phone:</strong> <a href="tel:${COMPANY_PHONE}">${COMPANY_PHONE}</a></p>
        <p><strong>WhatsApp:</strong> <a href="https://wa.me/${COMPANY_WHATSAPP}" style="color: #25d366; font-weight: bold;">${COMPANY_PHONE}</a> (fastest way to reach us)</p>
        <p><strong>Email:</strong> <a href="mailto:${COMPANY_EMAIL}">${COMPANY_EMAIL}</a></p>
        <p><strong>Website:</strong> <a href="${COMPANY_WEBSITE}">${COMPANY_WEBSITE}</a></p>
        <p style="margin-top: 15px; font-size: 14px; background: #fff8e1; padding: 10px; border-radius: 6px;">
          <strong>Need help before or during your tour?</strong><br>
          WhatsApp us anytime at <a href="https://wa.me/${COMPANY_WHATSAPP}" style="color: #25d366; font-weight: bold;">${COMPANY_PHONE}</a> \u2014 we respond quickly!
        </p>
      </div>

      <p>We'll send you a reminder 48 hours before your tour with final details.</p>
      
      <p>Looking forward to your adventure!</p>
      
      <p style="margin-top: 30px;">
        <strong>The WIRO 4x4 Team</strong><br>
        <em>Kosher Off-Road Adventures in Chiang Mai</em>
      </p>
    </div>
    
    <div class="footer">
      <p><strong>WIRO 4x4 - Kosher Off-Road Adventures</strong></p>
      <p>Chiang Mai, Thailand</p>
      <p>${COMPANY_PHONE} | ${SENDER_EMAIL}</p>
      <p style="margin-top: 15px; font-size: 12px;">
        This is an automated confirmation email. Please do not reply directly to this email.
      </p>
    </div>
  </div>
</body>
</html>
    `;
    const emailData = {
      from: `${COMPANY_NAME} <${SENDER_EMAIL}>`,
      to: [booking.customerEmail],
      subject: `\u2705 Booking Confirmed - ${booking.tourType} on ${new Date(booking.tourDate).toLocaleDateString()}`,
      html: emailHtml
    };
    if (icsContent) {
      emailData.attachments = [
        {
          filename: "wiro-4x4-tour.ics",
          content: Buffer.from(icsContent).toString("base64")
        }
      ];
    }
    const resend = getResend2();
    if (!resend) {
      console.warn(
        "[Customer Email] Resend API key not configured, skipping email"
      );
      return false;
    }
    const { data, error } = await resend.emails.send(emailData);
    if (error) {
      console.error("[Customer Email] Error sending confirmation:", error);
      captureException(error);
      return false;
    }
    console.log(
      `[Customer Email] Confirmation sent to ${booking.customerEmail}. ID: ${data?.id}`
    );
    return true;
  } catch (error) {
    console.error("[Customer Email] Error in sendCustomerConfirmation:", error);
    captureException(error);
    return false;
  }
}
async function sendBookingReminder(booking) {
  try {
    const resend = getResend2();
    if (!resend) {
      console.warn(
        "[Customer Email] Resend API key not configured, skipping reminder"
      );
      return false;
    }
    const tourDate = new Date(booking.tourDate);
    const formattedDate = tourDate.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%); color: white; padding: 30px 20px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #ffffff; padding: 30px 20px; border: 1px solid #e0e0e0; }
    .info-box { background: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f5a623; }
    .footer { background: #f8f9fa; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; color: #666; font-size: 14px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Your Tour is Tomorrow!</h1>
      <p>Get ready for an amazing adventure</p>
    </div>
    <div class="content">
      <p>Dear ${escapeHtml(booking.customerName)},</p>
      <p>This is a friendly reminder that your <strong>${escapeHtml(booking.tourType)}</strong> with WIRO 4x4 is <strong>tomorrow, ${formattedDate}</strong>!</p>
      <div class="info-box">
        <h3 style="margin-top: 0;">Quick Details</h3>
        <p><strong>Pickup Time:</strong> ${booking.pickupTime || "08:00 AM"}</p>
        <p><strong>Pickup Location:</strong> ${escapeHtml(booking.pickupLocation) || "To be confirmed"}</p>
        <p><strong>Group Size:</strong> ${booking.groupSize} people</p>
        <p><strong>Booking ID:</strong> ${booking.bookingId}</p>
      </div>
      <h3>Don't Forget to Bring:</h3>
      <ul>
        <li>Comfortable clothing and closed-toe shoes</li>
        <li>Sunscreen (SPF 30+) and insect repellent</li>
        <li>Hat and sunglasses</li>
        <li>Camera</li>
        <li>Water bottle</li>
        <li>Light rain jacket</li>
      </ul>
      <p><strong>Meeting Point:</strong> Your hotel lobby (pickup included) or Chiang Mai Old City area.
        <a href="https://maps.google.com/?q=Chiang+Mai+Thailand" style="color: #1976d2;">View on Google Maps</a>
      </p>
      <p>Questions? Contact us:</p>
      <p>Phone: <a href="tel:${COMPANY_PHONE}">${COMPANY_PHONE}</a> | WhatsApp: <a href="https://wa.me/${COMPANY_WHATSAPP}" style="color: #25d366; font-weight: bold;">${COMPANY_PHONE}</a> (fastest response)</p>
      <p>See you tomorrow!</p>
      <p><strong>The WIRO 4x4 Team</strong></p>
    </div>
    <div class="footer">
      <p>${COMPANY_NAME} | ${COMPANY_PHONE} | ${SENDER_EMAIL}</p>
    </div>
  </div>
</body>
</html>`;
    const { error } = await resend.emails.send({
      from: `${COMPANY_NAME} <${SENDER_EMAIL}>`,
      to: [booking.customerEmail],
      subject: `Reminder: Your ${booking.tourType} is tomorrow! - WIRO 4x4`,
      html: emailHtml
    });
    if (error) {
      console.error("[Customer Email] Error sending reminder:", error);
      captureException(error);
      return false;
    }
    console.log(`[Customer Email] Reminder sent to ${booking.customerEmail}`);
    return true;
  } catch (error) {
    console.error("[Customer Email] Error in sendBookingReminder:", error);
    captureException(error);
    return false;
  }
}
async function sendPaymentConfirmationEmail({
  customerName,
  customerEmail,
  amount,
  type,
  bookingId
}) {
  try {
    const typeLabels = {
      deposit: "Deposit",
      balance: "Balance",
      full: "Full Payment",
      refund: "Refund"
    };
    const typeLabel = typeLabels[type] || type;
    const formattedAmount = amount.toLocaleString("en-US");
    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%); color: white; padding: 30px 20px; text-align: center; border-radius: 10px 10px 0 0; }
    .header h1 { margin: 0; font-size: 28px; }
    .header p { margin: 10px 0 0 0; opacity: 0.9; }
    .content { background: #ffffff; padding: 30px 20px; border-left: 1px solid #e0e0e0; border-right: 1px solid #e0e0e0; }
    .payment-details { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #4a7c2c; }
    .detail-row { margin: 10px 0; }
    .detail-label { font-weight: bold; color: #2d5016; }
    .amount { font-size: 32px; font-weight: bold; color: #2d5016; text-align: center; margin: 20px 0; }
    .info-box { background: #e8f5e9; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #4a7c2c; }
    .contact-info { background: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f5a623; }
    .footer { background: #f8f9fa; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; border-top: 1px solid #e0e0e0; color: #666; font-size: 14px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Payment Confirmed</h1>
      <p>Thank you for your payment</p>
    </div>

    <div class="content">
      <p>Dear ${escapeHtml(customerName)},</p>

      <p>We have successfully received your payment. Here are the details:</p>

      <div class="payment-details">
        <div class="amount">${formattedAmount} THB</div>
        <div class="detail-row">
          <span class="detail-label">Payment Type:</span> ${typeLabel}
        </div>
        <div class="detail-row">
          <span class="detail-label">Booking Reference:</span> #${bookingId}
        </div>
        <div class="detail-row">
          <span class="detail-label">Status:</span> Completed
        </div>
      </div>

      <div class="info-box">
        <h3 style="margin-top: 0; color: #2d5016;">What Happens Next?</h3>
        <ul style="padding-left: 20px;">
          <li>Your booking is being processed by our team</li>
          <li>You will receive a confirmation with full tour details</li>
          <li>A reminder will be sent 48 hours before your tour</li>
        </ul>
      </div>

      <div class="contact-info">
        <h3 style="margin-top: 0; color: #f5a623;">Need Help?</h3>
        <p><strong>Phone:</strong> <a href="tel:${COMPANY_PHONE}">${COMPANY_PHONE}</a></p>
        <p><strong>WhatsApp:</strong> <a href="https://wa.me/${COMPANY_WHATSAPP}">${COMPANY_WHATSAPP}</a></p>
        <p><strong>Website:</strong> <a href="${COMPANY_WEBSITE}">${COMPANY_WEBSITE}</a></p>
      </div>

      <p>Thank you for choosing WIRO 4x4!</p>

      <p style="margin-top: 30px;">
        <strong>The WIRO 4x4 Team</strong><br>
        <em>Kosher Off-Road Adventures in Chiang Mai</em>
      </p>
    </div>

    <div class="footer">
      <p><strong>${COMPANY_NAME}</strong></p>
      <p>Chiang Mai, Thailand</p>
      <p>${COMPANY_PHONE} | ${SENDER_EMAIL}</p>
      <p style="margin-top: 15px; font-size: 12px;">
        This is an automated payment confirmation. Please do not reply directly to this email.
      </p>
    </div>
  </div>
</body>
</html>
    `;
    const resend = getResend2();
    if (!resend) {
      console.warn(
        "[Customer Email] Resend API key not configured, skipping payment confirmation"
      );
      return false;
    }
    const { data, error } = await resend.emails.send({
      from: `${COMPANY_NAME} <${SENDER_EMAIL}>`,
      to: [customerEmail],
      subject: `Payment Confirmed - ${typeLabel} of ${formattedAmount} THB - Booking #${bookingId}`,
      html: emailHtml
    });
    if (error) {
      console.error(
        "[Customer Email] Error sending payment confirmation:",
        error
      );
      captureException(error);
      return false;
    }
    console.log(
      `[Customer Email] Payment confirmation sent to ${customerEmail}. ID: ${data?.id}`
    );
    return true;
  } catch (error) {
    console.error(
      "[Customer Email] Error in sendPaymentConfirmationEmail:",
      error
    );
    captureException(error);
    return false;
  }
}
async function sendPostTourFeedback(booking) {
  try {
    const resend = getResend2();
    if (!resend) {
      console.warn(
        "[Customer Email] Resend API key not configured, skipping feedback request"
      );
      return false;
    }
    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%); color: white; padding: 30px 20px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #ffffff; padding: 30px 20px; border: 1px solid #e0e0e0; }
    .cta-button { display: inline-block; background: #f5a623; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 20px 0; }
    .footer { background: #f8f9fa; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; color: #666; font-size: 14px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>How Was Your Adventure?</h1>
      <p>We'd love to hear from you!</p>
    </div>
    <div class="content">
      <p>Dear ${escapeHtml(booking.customerName)},</p>
      <p>Thank you for choosing <strong>WIRO 4x4</strong> for your ${escapeHtml(booking.tourType)} adventure! We hope you had an amazing time exploring Northern Thailand.</p>
      <p>Your feedback helps us improve and helps other travelers discover our tours. Would you take a moment to share your experience?</p>
      <div style="text-align: center;">
        <a href="${COMPANY_WEBSITE}/reviews" class="cta-button">Leave a Review</a>
      </div>
      <p>Thank you for being part of the WIRO 4x4 family. We hope to see you again!</p>
      <p><strong>The WIRO 4x4 Team</strong></p>
    </div>
    <div class="footer">
      <p>${COMPANY_NAME} | ${COMPANY_PHONE} | ${SENDER_EMAIL}</p>
    </div>
  </div>
</body>
</html>`;
    const { error } = await resend.emails.send({
      from: `${COMPANY_NAME} <${SENDER_EMAIL}>`,
      to: [booking.customerEmail],
      subject: `How was your ${booking.tourType}? Share your experience! - WIRO 4x4`,
      html: emailHtml
    });
    if (error) {
      console.error("[Customer Email] Error sending feedback request:", error);
      captureException(error);
      return false;
    }
    console.log(
      `[Customer Email] Feedback request sent to ${booking.customerEmail}`
    );
    return true;
  } catch (error) {
    console.error("[Customer Email] Error in sendPostTourFeedback:", error);
    captureException(error);
    return false;
  }
}
async function sendBulkEmailToCustomer({
  to,
  subject,
  message,
  customerName
}) {
  try {
    const resend = getResend2();
    if (!resend) {
      console.warn(
        "[Customer Email] Resend API key not configured, skipping bulk email"
      );
      return false;
    }
    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%); color: white; padding: 30px 20px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #ffffff; padding: 30px 20px; border: 1px solid #e0e0e0; }
    .footer { background: #f8f9fa; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; color: #666; font-size: 14px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>WIRO 4x4</h1>
      <p>Kosher Off-Road Adventures</p>
    </div>
    <div class="content">
      <p>Dear ${escapeHtml(customerName)},</p>
      ${message.split("\n").map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
      <p style="margin-top: 30px;">
        <strong>The WIRO 4x4 Team</strong><br>
        <em>Kosher Off-Road Adventures in Chiang Mai</em>
      </p>
    </div>
    <div class="footer">
      <p>${COMPANY_NAME} | ${COMPANY_PHONE} | ${SENDER_EMAIL}</p>
    </div>
  </div>
</body>
</html>`;
    const { error } = await resend.emails.send({
      from: `${COMPANY_NAME} <${SENDER_EMAIL}>`,
      to: [to],
      subject,
      html: emailHtml
    });
    if (error) {
      console.error("[Customer Email] Error sending bulk email:", error);
      captureException(error);
      return false;
    }
    console.log(`[Customer Email] Bulk email sent to ${to}`);
    return true;
  } catch (error) {
    console.error("[Customer Email] Error in sendBulkEmailToCustomer:", error);
    captureException(error);
    return false;
  }
}

// server/newsletterEmailService.ts
init_db();
var _resend3 = null;
function getResend3() {
  if (!_resend3) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn("[Newsletter] No RESEND_API_KEY \u2014 emails will not be sent");
      return null;
    }
    const { Resend: Resend8 } = __require("resend");
    _resend3 = new Resend8(apiKey);
  }
  return _resend3;
}
async function sendNewsletterEmail(blogPostId, subscribers2, subject) {
  const resend = getResend3();
  if (!resend) {
    console.warn("[Newsletter] Resend not configured, skipping email send");
    return 0;
  }
  const post = await getBlogPostById(blogPostId);
  if (!post) {
    console.error(`[Newsletter] Blog post ${blogPostId} not found`);
    return 0;
  }
  const siteUrl = process.env.SITE_URL || "https://www.wiro4x4indochina.com";
  const postUrl = `${siteUrl}/blog/${post.slug}`;
  const emailSubject = subject || `New from WIRO 4x4: ${post.title}`;
  let sent = 0;
  for (const sub of subscribers2) {
    try {
      const isHe = sub.language === "he";
      const title = isHe && post.titleHe ? post.titleHe : post.title;
      const excerpt = isHe && post.excerptHe ? post.excerptHe : post.excerpt || "";
      const unsubscribeUrl = `${siteUrl}/unsubscribe?email=${encodeURIComponent(sub.email)}`;
      await resend.emails.send({
        from: "WIRO 4x4 <updates@wiro4x4indochina.com>",
        to: sub.email,
        subject: emailSubject,
        html: `
          <div style="max-width:600px;margin:0 auto;font-family:sans-serif;">
            <h1 style="color:#1c1c1c;">${title}</h1>
            ${post.coverImage ? `<img src="${post.coverImage}" alt="${title}" style="width:100%;border-radius:8px;margin:16px 0;" />` : ""}
            <p style="color:#555;font-size:16px;line-height:1.6;">${excerpt}</p>
            <a href="${postUrl}" style="display:inline-block;padding:12px 24px;background:#D4AF37;color:#fff;text-decoration:none;border-radius:4px;margin:16px 0;">
              ${isHe ? "\u05E7\u05E8\u05D0\u05D5 \u05E2\u05D5\u05D3" : "Read More"}
            </a>
            <hr style="border:none;border-top:1px solid #eee;margin:32px 0;" />
            <p style="font-size:12px;color:#999;">
              <a href="${unsubscribeUrl}" style="color:#999;">${isHe ? "\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05E8\u05E9\u05DE\u05D4" : "Unsubscribe"}</a>
            </p>
          </div>
        `
      });
      sent++;
    } catch (err) {
      console.error(`[Newsletter] Failed to send to ${sub.email}:`, err);
    }
  }
  return sent;
}

// server/routes/n8n.ts
init_whatsappService();
init_notification();
init_postTourReviewService();
var n8nActionSchema = z3.discriminatedUnion("action", [
  z3.object({
    action: z3.literal("system.ping"),
    client: z3.string().trim().max(120).optional()
  }),
  z3.object({
    action: z3.literal("lead.update"),
    leadId: z3.number().int().positive(),
    status: z3.enum(["new", "contacted", "quoted", "converted", "lost"]).optional(),
    notes: z3.string().max(2e3).optional(),
    convertedToBookingId: z3.number().int().positive().optional()
  }),
  z3.object({
    action: z3.literal("booking.update"),
    bookingId: z3.number().int().positive(),
    status: z3.enum(["pending", "confirmed", "in_progress", "completed", "cancelled"]).optional(),
    notes: z3.string().max(2e3).optional(),
    assignedAgentId: z3.number().int().positive().optional(),
    totalPrice: z3.number().int().min(0).optional(),
    depositPaid: z3.number().int().min(0).optional(),
    balancePaid: z3.number().int().min(0).optional()
  }),
  z3.object({
    action: z3.literal("booking.send_reminder"),
    bookingId: z3.number().int().positive()
  }),
  z3.object({
    action: z3.literal("booking.send_due_reminders"),
    limit: z3.number().int().min(1).max(10).default(10)
  }),
  z3.object({
    action: z3.literal("post_tour_review.schedule"),
    bookingId: z3.number().int().positive(),
    delayMinutes: z3.number().int().min(30).max(60).optional()
  }),
  z3.object({
    action: z3.literal("post_tour_review.process_due")
  }),
  z3.object({
    action: z3.literal("abandoned.send_recovery"),
    leadId: z3.number().int().positive()
  }),
  z3.object({
    action: z3.literal("abandoned.send_batch_recovery"),
    limit: z3.number().int().min(1).max(10).default(10)
  }),
  z3.object({
    action: z3.literal("newsletter.send"),
    blogPostId: z3.number().int().positive(),
    subject: z3.string().max(200).optional()
  }),
  z3.object({
    action: z3.literal("ops.notify"),
    title: z3.string().trim().min(1).max(160),
    content: z3.string().trim().min(1).max(4e3),
    priority: z3.enum(["info", "warning", "urgent"]).default("info"),
    resourceType: z3.enum(["lead", "booking", "review", "newsletter", "system"]).optional(),
    resourceId: z3.number().int().positive().optional(),
    dedupeKey: z3.string().trim().min(1).max(200).optional(),
    cooldownMinutes: z3.number().int().min(1).max(24 * 60).optional()
  })
]);
function getAutomationSecret() {
  return process.env.N8N_API_SECRET?.trim() || process.env.N8N_WEBHOOK_SECRET?.trim() || "";
}
function safeCompare(a, b) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}
function isAuthorized(req) {
  const expected = getAutomationSecret();
  if (!expected) return false;
  const provided = req.header("x-wiro-automation-secret")?.trim() ?? "";
  return provided.length > 0 && safeCompare(provided, expected);
}
function toIso(value) {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string") return value;
  return null;
}
function hashDedupeKey(key) {
  const value = createHash("sha256").update(key).digest().readUInt32BE(0);
  return value % 2147483646 + 1;
}
function getOpsNotifyAuditTarget(input) {
  if (input.dedupeKey) {
    return {
      resourceType: "n8nNotification",
      resourceId: hashDedupeKey(input.dedupeKey)
    };
  }
  return {
    resourceType: input.resourceType ?? "system",
    resourceId: input.resourceId
  };
}
function getAuditTarget(input) {
  switch (input.action) {
    case "system.ping":
      return { resourceType: "system", resourceId: void 0 };
    case "lead.update":
    case "abandoned.send_recovery":
      return { resourceType: "lead", resourceId: input.leadId };
    case "booking.update":
    case "booking.send_reminder":
    case "post_tour_review.schedule":
      return {
        resourceType: input.action === "post_tour_review.schedule" ? "postTourReview" : "booking",
        resourceId: input.bookingId
      };
    case "booking.send_due_reminders":
      return { resourceType: "booking", resourceId: void 0 };
    case "newsletter.send":
      return { resourceType: "newsletter", resourceId: input.blogPostId };
    case "ops.notify":
      return getOpsNotifyAuditTarget(input);
    case "post_tour_review.process_due":
      return { resourceType: "postTourReview", resourceId: void 0 };
    case "abandoned.send_batch_recovery":
      return { resourceType: "lead", resourceId: void 0 };
    default:
      return { resourceType: "system", resourceId: void 0 };
  }
}
async function logN8nAction(input, result) {
  const target = getAuditTarget(input);
  await logAdminAction({
    userId: null,
    action: `n8n.${input.action}`,
    resourceType: target.resourceType,
    resourceId: target.resourceId,
    newValue: JSON.stringify({
      input,
      result,
      executedAt: (/* @__PURE__ */ new Date()).toISOString()
    })
  });
}
async function finishN8nAction(input, result) {
  await logN8nAction(input, result);
  return result;
}
function buildBookingReminderPayload(booking) {
  return {
    customerName: booking.contactName,
    customerEmail: booking.contactEmail ?? "",
    tourDate: toIso(booking.arrivalDate) ?? "",
    tourType: "Custom Tour",
    groupSize: booking.numberOfAdults + (booking.numberOfChildren ?? 0),
    pickupLocation: booking.pickupPoint,
    pickupTime: "08:00",
    specialRequests: booking.specialRequests ?? void 0,
    bookingId: `WIRO-${booking.id}`
  };
}
function normalizeWhatsAppRecipient(value) {
  const normalized = value?.replace(/\D/g, "") ?? "";
  return normalized.length >= 8 ? normalized : null;
}
function buildWhatsAppBookingReminderText(booking) {
  const tourDate = toIso(booking.arrivalDate);
  const formattedDate = tourDate ? new Date(tourDate).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  }) : "tomorrow";
  const groupSize = booking.numberOfAdults + (booking.numberOfChildren ?? 0);
  const pickup = booking.pickupPoint?.trim() || "to be confirmed";
  return [
    `Hi ${booking.contactName}, this is your WIRO 4x4 tour reminder.`,
    `Tour date: ${formattedDate}`,
    `Pickup: ${pickup} around 08:00`,
    `Group size: ${groupSize}`,
    `Booking: WIRO-${booking.id}`,
    "",
    "Please bring comfortable shoes, sun protection, water, and anything you need for kosher/Shabbat planning.",
    "Questions? Reply here on WhatsApp and we will help."
  ].join("\n");
}
async function sendBookingReminderWithFallback(booking) {
  if (booking.contactEmail) {
    const emailSent = await sendBookingReminder(
      buildBookingReminderPayload(booking)
    );
    if (emailSent) return { sent: true, channel: "email" };
  }
  const recipient = normalizeWhatsAppRecipient(
    booking.contactWhatsApp || booking.contactPhone
  );
  if (!recipient) return { sent: false, channel: null };
  const messageId = await sendWhatsAppMessage(
    recipient,
    buildWhatsAppBookingReminderText(booking)
  );
  return messageId ? { sent: true, channel: "whatsapp", messageId } : { sent: false, channel: "whatsapp" };
}
function buildWhatsAppRecoveryText(lead) {
  const name = lead.name?.trim() || "there";
  return [
    `Hi ${name}, this is WIRO 4x4 in Chiang Mai.`,
    "You asked us about a private off-road trip, and we would love to help you finish the plan.",
    "",
    "Reply here with your travel dates, group size, pickup area, and kosher/Shabbat needs. We will confirm availability personally.",
    "You can also continue here:",
    "https://www.wiro4x4indochina.com/booking"
  ].join("\n");
}
async function sendRecoveryWithFallback(lead) {
  if (lead.email) {
    const emailSent = await sendAbandonedBookingEmail(lead);
    if (emailSent) return { sent: true, channel: "email" };
  }
  const recipient = normalizeWhatsAppRecipient(lead.phone);
  if (!recipient) return { sent: false, channel: null };
  const messageId = await sendWhatsAppMessage(
    recipient,
    buildWhatsAppRecoveryText(lead)
  );
  return messageId ? { sent: true, channel: "whatsapp", messageId } : { sent: false, channel: "whatsapp" };
}
async function getN8nLeadSnapshot(leadId) {
  const lead = await getLeadById(leadId);
  if (!lead) return null;
  return {
    id: lead.id,
    name: lead.name,
    email: lead.email,
    phone: lead.phone ?? null,
    source: lead.source,
    interestedTours: lead.interestedTours,
    status: lead.status,
    convertedToBookingId: lead.convertedToBookingId ?? null,
    score: lead.score ?? 0,
    recoveryEmailSentAt: toIso(lead.recoveryEmailSentAt),
    createdAt: toIso(lead.createdAt),
    updatedAt: toIso(lead.updatedAt)
  };
}
async function getN8nBookingSnapshot(bookingId) {
  const booking = await getBookingById(bookingId);
  if (!booking) return null;
  return {
    id: booking.id,
    contactName: booking.contactName,
    contactEmail: booking.contactEmail ?? null,
    contactPhone: booking.contactPhone,
    contactWhatsApp: booking.contactWhatsApp ?? null,
    agentName: booking.agentName ?? null,
    arrivalDate: toIso(booking.arrivalDate),
    departureDate: toIso(booking.departureDate),
    numberOfAdults: booking.numberOfAdults,
    hasChildren: Boolean(booking.hasChildren),
    numberOfChildren: booking.numberOfChildren ?? 0,
    includesHotels: Boolean(booking.includesHotels),
    includesGuide: Boolean(booking.includesGuide),
    includesTrip: Boolean(booking.includesTrip),
    includesAttractions: Boolean(booking.includesAttractions),
    includesFood: Boolean(booking.includesFood),
    needsShabbatHotel: Boolean(booking.needsShabbatHotel),
    selfDriving4x4: Boolean(booking.selfDriving4x4),
    pickupPoint: booking.pickupPoint,
    dropoffPoint: booking.dropoffPoint,
    status: booking.status,
    totalPrice: booking.totalPrice ?? null,
    depositPaid: booking.depositPaid ?? 0,
    balancePaid: booking.balancePaid ?? 0,
    assignedAgentId: booking.assignedAgentId ?? null,
    reminderSentAt: toIso(booking.reminderSentAt),
    feedbackSentAt: toIso(booking.feedbackSentAt),
    postTourEmailSentAt: toIso(booking.postTourEmailSentAt),
    source: booking.source,
    createdAt: toIso(booking.createdAt),
    updatedAt: toIso(booking.updatedAt)
  };
}
async function executeN8nAction(input) {
  switch (input.action) {
    case "system.ping": {
      return {
        action: input.action,
        changed: false,
        pong: true,
        client: input.client ?? null,
        checkedAt: (/* @__PURE__ */ new Date()).toISOString()
      };
    }
    case "lead.update": {
      const data = {
        ...input.status ? { status: input.status } : {},
        ...input.notes ? { notes: input.notes } : {},
        ...input.convertedToBookingId ? { convertedToBookingId: input.convertedToBookingId } : {}
      };
      if (Object.keys(data).length === 0) {
        return finishN8nAction(input, {
          action: input.action,
          changed: false,
          reason: "no_fields_to_update"
        });
      }
      await updateLead(input.leadId, data);
      return finishN8nAction(input, {
        action: input.action,
        changed: true,
        leadId: input.leadId
      });
    }
    case "booking.update": {
      const data = {
        ...input.status ? { status: input.status } : {},
        ...input.notes ? { notes: input.notes } : {},
        ...input.assignedAgentId ? { assignedAgentId: input.assignedAgentId } : {},
        ...input.totalPrice != null ? { totalPrice: input.totalPrice } : {},
        ...input.depositPaid != null ? { depositPaid: input.depositPaid } : {},
        ...input.balancePaid != null ? { balancePaid: input.balancePaid } : {}
      };
      if (Object.keys(data).length === 0) {
        return finishN8nAction(input, {
          action: input.action,
          changed: false,
          reason: "no_fields_to_update"
        });
      }
      await updateBooking(input.bookingId, data);
      if (input.status === "completed") {
        await schedulePostTourReviewForBooking({
          bookingId: input.bookingId,
          completedAt: /* @__PURE__ */ new Date()
        });
      }
      return finishN8nAction(input, {
        action: input.action,
        changed: true,
        bookingId: input.bookingId
      });
    }
    case "booking.send_reminder": {
      const booking = await getBookingById(input.bookingId);
      if (!booking || !booking.contactEmail && !booking.contactWhatsApp && !booking.contactPhone) {
        return finishN8nAction(input, {
          action: input.action,
          changed: false,
          reason: "booking_not_found_or_missing_contact",
          bookingId: input.bookingId,
          sent: false
        });
      }
      if (booking.reminderSentAt) {
        return finishN8nAction(input, {
          action: input.action,
          changed: false,
          reason: "reminder_already_sent",
          bookingId: booking.id,
          sent: false
        });
      }
      const delivery = await sendBookingReminderWithFallback(booking);
      if (delivery.sent) await markReminderSent(booking.id);
      return finishN8nAction(input, {
        action: input.action,
        changed: delivery.sent,
        bookingId: booking.id,
        sent: delivery.sent,
        channel: delivery.channel
      });
    }
    case "booking.send_due_reminders": {
      const dueBookings = await getBookingsNeedingReminder();
      const batch = dueBookings.slice(0, input.limit);
      let sent = 0;
      let failed = 0;
      let skipped = 0;
      const bookingIds = [];
      for (const booking of batch) {
        if (!booking.contactEmail && !booking.contactWhatsApp && !booking.contactPhone) {
          skipped++;
          continue;
        }
        const delivery = await sendBookingReminderWithFallback(booking);
        if (delivery.sent) {
          await markReminderSent(booking.id);
          sent++;
          bookingIds.push(booking.id);
        } else {
          failed++;
        }
      }
      return finishN8nAction(input, {
        action: input.action,
        changed: sent > 0,
        attempted: batch.length,
        sent,
        failed,
        skipped,
        bookingIds
      });
    }
    case "post_tour_review.schedule": {
      const entry = await schedulePostTourReviewForBooking({
        bookingId: input.bookingId,
        delayMinutes: input.delayMinutes
      });
      return finishN8nAction(input, {
        action: input.action,
        changed: true,
        bookingId: input.bookingId,
        entry
      });
    }
    case "post_tour_review.process_due": {
      const result = await processDuePostTourReviewRequests();
      return finishN8nAction(input, {
        action: input.action,
        changed: true,
        result
      });
    }
    case "abandoned.send_recovery": {
      const leads2 = await getAbandonedLeads(24 * 365);
      const lead = leads2.find((item) => item.id === input.leadId);
      if (!lead || !lead.email && !lead.phone) {
        return finishN8nAction(input, {
          action: input.action,
          changed: false,
          reason: "lead_not_found_or_missing_contact",
          leadId: input.leadId
        });
      }
      if (lead.recoveryEmailSentAt) {
        return finishN8nAction(input, {
          action: input.action,
          changed: false,
          reason: "recovery_already_sent",
          leadId: input.leadId
        });
      }
      const delivery = await sendRecoveryWithFallback(lead);
      if (delivery.sent) await markRecoveryEmailSent(lead.id);
      return finishN8nAction(input, {
        action: input.action,
        changed: delivery.sent,
        leadId: lead.id,
        sent: delivery.sent,
        channel: delivery.channel
      });
    }
    case "abandoned.send_batch_recovery": {
      const leads2 = await getAbandonedLeads(24);
      const batch = leads2.filter((lead) => !lead.recoveryEmailSentAt && (lead.email || lead.phone)).slice(0, input.limit);
      let sent = 0;
      let failed = 0;
      for (const lead of batch) {
        const delivery = await sendRecoveryWithFallback(lead);
        if (delivery.sent) {
          await markRecoveryEmailSent(lead.id);
          sent++;
        } else {
          failed++;
        }
      }
      return finishN8nAction(input, {
        action: input.action,
        changed: sent > 0,
        attempted: batch.length,
        sent,
        failed
      });
    }
    case "newsletter.send": {
      const subscribers2 = await getAllActiveSubscribers();
      if (subscribers2.length === 0) {
        return finishN8nAction(input, {
          action: input.action,
          changed: false,
          reason: "no_active_subscribers",
          sent: 0
        });
      }
      const sent = await sendNewsletterEmail(
        input.blogPostId,
        subscribers2,
        input.subject
      );
      return finishN8nAction(input, {
        action: input.action,
        changed: sent > 0,
        blogPostId: input.blogPostId,
        sent
      });
    }
    case "ops.notify": {
      const auditTarget = getOpsNotifyAuditTarget(input);
      if (input.dedupeKey && input.cooldownMinutes) {
        const alreadyNotified = await hasRecentAuditLog({
          action: "n8n.ops.notify",
          resourceType: auditTarget.resourceType,
          resourceId: auditTarget.resourceId,
          since: new Date(Date.now() - input.cooldownMinutes * 60 * 1e3)
        });
        if (alreadyNotified) {
          return {
            action: input.action,
            changed: false,
            delivered: false,
            deduped: true,
            priority: input.priority
          };
        }
      }
      const delivered = await notifyOwner({
        title: input.priority === "info" ? input.title : `[${input.priority.toUpperCase()}] ${input.title}`,
        content: [
          input.content,
          input.resourceType ? `
Resource: ${input.resourceType}${input.resourceId ? ` #${input.resourceId}` : ""}` : ""
        ].join("")
      });
      return finishN8nAction(input, {
        action: input.action,
        changed: delivered,
        delivered,
        priority: input.priority
      });
    }
    default:
      throw new Error(
        `Unsupported n8n action: ${input.action}`
      );
  }
}
function registerN8nRoutes(app2) {
  app2.get("/api/n8n/leads/:id", async (req, res) => {
    if (!getAutomationSecret()) {
      res.status(503).json({ error: "n8n_api_secret_not_configured" });
      return;
    }
    if (!isAuthorized(req)) {
      res.status(401).json({ error: "unauthorized" });
      return;
    }
    const parsed = z3.coerce.number().int().positive().safeParse(req.params.id);
    if (!parsed.success) {
      res.status(400).json({ error: "invalid_lead_id" });
      return;
    }
    try {
      const lead = await getN8nLeadSnapshot(parsed.data);
      if (!lead) {
        res.status(404).json({ error: "lead_not_found" });
        return;
      }
      res.json({ lead });
    } catch (err) {
      console.error("[n8n] Failed to fetch lead snapshot", err);
      res.status(500).json({ error: "lead_snapshot_failed" });
    }
  });
  app2.get("/api/n8n/bookings/:id", async (req, res) => {
    if (!getAutomationSecret()) {
      res.status(503).json({ error: "n8n_api_secret_not_configured" });
      return;
    }
    if (!isAuthorized(req)) {
      res.status(401).json({ error: "unauthorized" });
      return;
    }
    const parsed = z3.coerce.number().int().positive().safeParse(req.params.id);
    if (!parsed.success) {
      res.status(400).json({ error: "invalid_booking_id" });
      return;
    }
    try {
      const booking = await getN8nBookingSnapshot(parsed.data);
      if (!booking) {
        res.status(404).json({ error: "booking_not_found" });
        return;
      }
      res.json({ booking });
    } catch (err) {
      console.error("[n8n] Failed to fetch booking snapshot", err);
      res.status(500).json({ error: "booking_snapshot_failed" });
    }
  });
  app2.get("/api/n8n/operations-snapshot", async (req, res) => {
    if (!getAutomationSecret()) {
      res.status(503).json({ error: "n8n_api_secret_not_configured" });
      return;
    }
    if (!isAuthorized(req)) {
      res.status(401).json({ error: "unauthorized" });
      return;
    }
    try {
      const [
        pendingBookings,
        newLeads24h,
        upcomingTours48h,
        staleLeads,
        leadSlaDue,
        coldLeadFollowupsDue,
        bookingsNeedingReminder,
        bookingsNeedingFeedback,
        failedWhatsAppMessages,
        postTourReviews
      ] = await Promise.all([
        getPendingBookingCount(),
        getNewLeadCount(24),
        getUpcomingTourCount(48),
        getStaleNewLeads(),
        getLeadSlaBreaches(10),
        getColdContactedLeads(),
        getBookingsNeedingReminder(),
        getBookingsNeedingFeedback(),
        getRecentFailedWhatsAppMessages(24),
        getWeeklyPostTourReviewMetrics()
      ]);
      res.json({
        generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        timezone: "Asia/Bangkok",
        counts: {
          pendingBookings,
          newLeads24h,
          upcomingTours48h,
          staleLeads: staleLeads.length,
          leadSlaDue: leadSlaDue.length,
          coldLeadFollowupsDue: coldLeadFollowupsDue.length,
          bookingRemindersDue: bookingsNeedingReminder.length,
          feedbackRequestsDue: bookingsNeedingFeedback.length,
          failedWhatsAppMessages: failedWhatsAppMessages.length
        },
        queues: {
          leadSlaDue: leadSlaDue.map((lead) => ({
            id: lead.id,
            name: lead.name,
            email: lead.email,
            phone: lead.phone ?? null,
            source: lead.source,
            status: lead.status,
            score: lead.score ?? 0,
            createdAt: toIso(lead.createdAt),
            updatedAt: toIso(lead.updatedAt)
          })),
          coldLeadFollowupsDue: coldLeadFollowupsDue.map((lead) => ({
            id: lead.id,
            name: lead.name,
            email: lead.email,
            phone: lead.phone ?? null,
            source: lead.source,
            status: lead.status,
            score: lead.score ?? 0,
            createdAt: toIso(lead.createdAt),
            updatedAt: toIso(lead.updatedAt)
          })),
          staleLeads: staleLeads.map((lead) => ({
            id: lead.id,
            name: lead.name,
            email: lead.email,
            phone: lead.phone ?? null,
            source: lead.source,
            status: lead.status,
            createdAt: toIso(lead.createdAt),
            updatedAt: toIso(lead.updatedAt)
          })),
          bookingRemindersDue: bookingsNeedingReminder.map((booking) => ({
            id: booking.id,
            contactName: booking.contactName,
            contactEmail: booking.contactEmail ?? null,
            contactPhone: booking.contactPhone,
            arrivalDate: toIso(booking.arrivalDate),
            departureDate: toIso(booking.departureDate),
            status: booking.status
          })),
          feedbackRequestsDue: bookingsNeedingFeedback.map((booking) => ({
            id: booking.id,
            contactName: booking.contactName,
            contactEmail: booking.contactEmail ?? null,
            contactPhone: booking.contactPhone,
            arrivalDate: toIso(booking.arrivalDate),
            departureDate: toIso(booking.departureDate),
            status: booking.status
          })),
          failedWhatsAppMessages: failedWhatsAppMessages.map((message) => ({
            id: message.id,
            whatsappMessageId: message.whatsappMessageId ?? null,
            phoneNumber: message.phoneNumber,
            direction: message.direction,
            status: message.status,
            isAutoReply: Boolean(message.isAutoReply),
            createdAt: toIso(message.createdAt)
          }))
        },
        postTourReviews
      });
    } catch (err) {
      console.error("[n8n] Failed to build operations snapshot", err);
      res.status(500).json({ error: "operations_snapshot_failed" });
    }
  });
  app2.post("/api/n8n/actions", async (req, res) => {
    if (!getAutomationSecret()) {
      res.status(503).json({ error: "n8n_api_secret_not_configured" });
      return;
    }
    if (!isAuthorized(req)) {
      res.status(401).json({ error: "unauthorized" });
      return;
    }
    const parsed = n8nActionSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "invalid_n8n_action",
        issues: parsed.error.issues
      });
      return;
    }
    try {
      const result = await executeN8nAction(parsed.data);
      res.json({ success: true, ...result });
    } catch (err) {
      console.error("[n8n] Failed to execute action", {
        action: parsed.data.action,
        err
      });
      res.status(500).json({ error: "n8n_action_failed" });
    }
  });
}

// server/_core/systemRouter.ts
init_notification();
import { z as z4 } from "zod";

// server/_core/trpc.ts
init_const();
import { initTRPC, TRPCError as TRPCError2 } from "@trpc/server";
import superjson from "superjson";

// server/_core/devWriteGuard.ts
var LOCAL_DB_HOSTS = /* @__PURE__ */ new Set([
  "localhost",
  "127.0.0.1",
  "::1",
  "[::1]",
  "mysql",
  // docker-compose / CI service names
  "db",
  "host.docker.internal"
]);
function databaseHost(url) {
  if (!url) return null;
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return null;
  }
}
function remoteDbWritesBlocked(env = process.env) {
  if (env.VERCEL) return false;
  if (env.NODE_ENV !== "development") return false;
  if (env.ALLOW_REMOTE_DB_WRITES === "1") return false;
  const host = databaseHost(env.DATABASE_URL);
  return host !== null && !LOCAL_DB_HOSTS.has(host);
}
var REMOTE_DB_WRITE_MESSAGE = "Blocked: this dev server is connected to a remote (production) database, so writes are disabled. Use a local DATABASE_URL, or set ALLOW_REMOTE_DB_WRITES=1 if you really mean to write to it.";

// server/_core/trpc.ts
var t = initTRPC.context().create({
  transformer: superjson
});
var base = t.procedure.use(({ type, next }) => {
  if (type === "mutation" && remoteDbWritesBlocked()) {
    throw new TRPCError2({
      code: "FORBIDDEN",
      message: REMOTE_DB_WRITE_MESSAGE
    });
  }
  return next();
});
var router = t.router;
var publicProcedure = base;
var requireUser = t.middleware(async (opts) => {
  const { ctx, next } = opts;
  if (!ctx.user) {
    throw new TRPCError2({ code: "UNAUTHORIZED", message: UNAUTHED_ERR_MSG });
  }
  return next({
    ctx: {
      ...ctx,
      user: ctx.user
    }
  });
});
var protectedProcedure = base.use(requireUser);
var adminProcedure = base.use(
  t.middleware(async (opts) => {
    const { ctx, next } = opts;
    if (!ctx.user || ctx.user.role !== "admin") {
      throw new TRPCError2({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
    }
    return next({
      ctx: {
        ...ctx,
        user: ctx.user
      }
    });
  })
);
var OWNER_ROLES = ["admin", "owner"];
var MANAGER_ROLES = ["admin", "owner", "manager"];
var AGENT_ROLES = ["admin", "owner", "manager", "agent"];
var ownerProcedure = base.use(
  t.middleware(async (opts) => {
    const { ctx, next } = opts;
    if (!ctx.user || !OWNER_ROLES.includes(ctx.user.role)) {
      throw new TRPCError2({
        code: "FORBIDDEN",
        message: "Owner access required"
      });
    }
    return next({ ctx: { ...ctx, user: ctx.user } });
  })
);
var managerProcedure = base.use(
  t.middleware(async (opts) => {
    const { ctx, next } = opts;
    if (!ctx.user || !MANAGER_ROLES.includes(ctx.user.role)) {
      throw new TRPCError2({
        code: "FORBIDDEN",
        message: "Manager access required"
      });
    }
    return next({ ctx: { ...ctx, user: ctx.user } });
  })
);
var agentProcedure = base.use(
  t.middleware(async (opts) => {
    const { ctx, next } = opts;
    if (!ctx.user || !AGENT_ROLES.includes(ctx.user.role)) {
      throw new TRPCError2({
        code: "FORBIDDEN",
        message: "Agent access required"
      });
    }
    return next({ ctx: { ...ctx, user: ctx.user } });
  })
);

// server/_core/systemRouter.ts
var systemRouter = router({
  health: publicProcedure.input(
    z4.object({
      timestamp: z4.number().min(0, "timestamp cannot be negative")
    })
  ).query(() => ({
    ok: true
  })),
  notifyOwner: adminProcedure.input(
    z4.object({
      title: z4.string().min(1, "title is required"),
      content: z4.string().min(1, "content is required")
    })
  ).mutation(async ({ input }) => {
    const delivered = await notifyOwner(input);
    return {
      success: delivered
    };
  })
});

// server/routes/auth.ts
init_const();

// server/routes/_helpers.ts
import { TRPCError as TRPCError3 } from "@trpc/server";

// server/securityHeaders.ts
var SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-XSS-Protection": "0",
  "Permissions-Policy": "geolocation=(), microphone=(), camera=(), payment=(), usb=()"
  // Note: Strict-Transport-Security should be set at reverse proxy level
  // (nginx, Cloudflare, etc.) rather than application level.
};
function setSecurityHeaders(res) {
  for (const [header, value] of Object.entries(SECURITY_HEADERS)) {
    res.setHeader(header, value);
  }
}

// server/routes/_helpers.ts
init_db();
var securePublicProcedure = publicProcedure.use(
  async ({ ctx, next }) => {
    setSecurityHeaders(ctx.res);
    return next();
  }
);
var secureProtectedProcedure = protectedProcedure.use(
  async ({ ctx, next }) => {
    setSecurityHeaders(ctx.res);
    return next();
  }
);
var secureOwnerProcedure = ownerProcedure.use(
  async ({ ctx, next }) => {
    setSecurityHeaders(ctx.res);
    return next();
  }
);
var secureManagerProcedure = managerProcedure.use(
  async ({ ctx, next }) => {
    setSecurityHeaders(ctx.res);
    return next();
  }
);
var secureAgentProcedure = agentProcedure.use(
  async ({ ctx, next }) => {
    setSecurityHeaders(ctx.res);
    return next();
  }
);
function checkAdminRateLimit(ctx) {
  const userId = ctx.user?.id ?? "unknown";
  const { allowed } = checkRateLimit(`admin:${userId}`, 100, 5 * 6e4);
  if (!allowed) {
    throw new TRPCError3({
      code: "TOO_MANY_REQUESTS",
      message: "Too many admin operations. Please try again later."
    });
  }
}

// server/routes/auth.ts
var authRouter = router({
  me: securePublicProcedure.query((opts) => opts.ctx.user),
  logout: securePublicProcedure.mutation(({ ctx }) => {
    const cookieOptions = getSessionCookieOptions(ctx.req);
    ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
    return { success: true };
  })
});

// server/routes/booking.ts
import { z as z5 } from "zod";
init_db();

// server/emailService.ts
init_notification();
function formatDate2(date2) {
  return date2.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function formatServices(data) {
  const services = [];
  if (data.includesHotels) services.push("Hotels");
  if (data.includesGuide) services.push("Hebrew-speaking Guide");
  if (data.includesTrip) services.push("4x4 Trip");
  if (data.includesFood) services.push("Kosher Meals");
  if (data.needsShabbatHotel) services.push("Shabbat Hotel");
  return services.length > 0 ? services.join(", ") : "None selected";
}
async function sendNewBookingNotification(data) {
  const title = `\u{1F389} New Booking: ${data.contactName}`;
  const content = `
**New Tour Booking Received!**

**Customer Details:**
- Name: ${data.contactName}
- Email: ${data.contactEmail}
- Phone: ${data.contactPhone}

**Trip Details:**
- Arrival: ${formatDate2(data.arrivalDate)}
- Departure: ${formatDate2(data.departureDate)}
- Adults: ${data.numberOfAdults}
- Children: ${data.numberOfChildren || 0}

**Services Requested:**
${formatServices(data)}

**Logistics:**
- Pickup: ${data.pickupPoint}
- Dropoff: ${data.dropoffPoint}
${data.suggestedDestinations ? `- Destinations: ${data.suggestedDestinations}` : ""}

${data.specialRequests ? `**Special Requests:**
${data.specialRequests}` : ""}

---
Please respond to this inquiry within 24 hours.
  `.trim();
  try {
    const result = await notifyOwner({ title, content });
    if (result) {
      console.log(
        `[Email] New booking notification sent for ${data.contactName}`
      );
    }
    return result;
  } catch (error) {
    console.error("[Email] Failed to send new booking notification:", error);
    return false;
  }
}

// server/resendEmailService.ts
import { Resend as Resend2 } from "resend";
var _resend4 = null;
function getResend4() {
  if (!_resend4 && process.env.RESEND_API_KEY) {
    _resend4 = new Resend2(process.env.RESEND_API_KEY);
  }
  return _resend4;
}
var NOTIFICATION_RECIPIENTS = [
  "wiro.adventures@gmail.com",
  "pasuthunjunkong@gmail.com"
];
var SENDER_EMAIL2 = "WIRO 4x4 Bookings <bookings@wiro4x4indochina.com>";
function formatDate3(date2) {
  return date2.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function formatServices2(data) {
  const services = [];
  if (data.includesHotels) services.push("\u{1F3E8} Hotels");
  if (data.includesGuide) services.push("\u{1F5E3}\uFE0F Hebrew-speaking Guide");
  if (data.includesTrip) services.push("\u{1F699} 4x4 Trip");
  if (data.includesFood) services.push("\u{1F37D}\uFE0F Kosher Meals");
  if (data.needsShabbatHotel) services.push("\u2721\uFE0F Shabbat Hotel");
  return services.length > 0 ? services.join("<br>") : "None selected";
}
async function sendNewBookingEmail(data) {
  const subject = `\u{1F389} New Booking Request: ${data.contactName}`;
  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: linear-gradient(135deg, #1a4d2e 0%, #2d6a4f 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
        <h1 style="margin: 0; font-size: 28px;">\u{1F699} WIRO 4x4</h1>
        <p style="margin: 10px 0 0 0; opacity: 0.9;">New Booking Request Received!</p>
      </div>
      
      <div style="background: #f9f9f9; padding: 30px; border: 1px solid #e0e0e0;">
        <h2 style="color: #1a4d2e; margin-top: 0;">\u{1F4CB} Customer Details</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; color: #666;">Name:</td>
            <td style="padding: 8px 0; font-weight: bold;">${escapeHtml(data.contactName)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666;">Email:</td>
            <td style="padding: 8px 0;"><a href="mailto:${data.contactEmail}" style="color: #1a4d2e;">${escapeHtml(data.contactEmail)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666;">Phone:</td>
            <td style="padding: 8px 0;"><a href="tel:${data.contactPhone}" style="color: #1a4d2e;">${escapeHtml(data.contactPhone)}</a></td>
          </tr>
        </table>
        
        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;">
        
        <h2 style="color: #1a4d2e;">\u{1F4C5} Trip Details</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; color: #666;">Arrival:</td>
            <td style="padding: 8px 0; font-weight: bold;">${formatDate3(data.arrivalDate)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666;">Departure:</td>
            <td style="padding: 8px 0; font-weight: bold;">${formatDate3(data.departureDate)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666;">Group Size:</td>
            <td style="padding: 8px 0; font-weight: bold;">${data.numberOfAdults} Adults${data.numberOfChildren ? `, ${data.numberOfChildren} Children` : ""}</td>
          </tr>
        </table>
        
        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;">
        
        <h2 style="color: #1a4d2e;">\u2728 Services Requested</h2>
        <p style="line-height: 1.8;">${formatServices2(data)}</p>
        
        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;">
        
        <h2 style="color: #1a4d2e;">\u{1F4CD} Logistics</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; color: #666;">Pickup:</td>
            <td style="padding: 8px 0;">${data.pickupPoint}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666;">Dropoff:</td>
            <td style="padding: 8px 0;">${data.dropoffPoint}</td>
          </tr>
          ${data.suggestedDestinations ? `
          <tr>
            <td style="padding: 8px 0; color: #666;">Destinations:</td>
            <td style="padding: 8px 0;">${data.suggestedDestinations}</td>
          </tr>
          ` : ""}
        </table>
        
        ${data.specialRequests ? `
        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;">
        <h2 style="color: #1a4d2e;">\u{1F4AC} Special Requests</h2>
        <p style="background: white; padding: 15px; border-radius: 5px; border-left: 4px solid #d4af37;">${data.specialRequests}</p>
        ` : ""}
        
        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;">
        <p style="color: #888; font-size: 12px; text-align: center;">
          \u{1F4A1} Sent from WIRO 4x4 Booking System
        </p>
      </div>
      
      <div style="background: #1a4d2e; color: white; padding: 20px; border-radius: 0 0 10px 10px; text-align: center;">
        <p style="margin: 0; font-size: 14px;">\u23F0 Please respond to this inquiry within 24 hours</p>
        <p style="margin: 10px 0 0 0; font-size: 12px; opacity: 0.8;">WIRO 4x4 - Kosher Off-Road Adventures in Chiang Mai</p>
      </div>
    </div>
  `;
  try {
    const resend = getResend4();
    if (!resend) {
      console.warn("[Resend] API key not configured, skipping email");
      return false;
    }
    const { data: result, error } = await resend.emails.send({
      from: SENDER_EMAIL2,
      to: NOTIFICATION_RECIPIENTS,
      subject,
      html: htmlContent
    });
    if (error) {
      console.error("[Resend] Failed to send new booking email:", error);
      captureException(error);
      return false;
    }
    console.log(
      `[Resend] New booking email sent successfully. ID: ${result?.id}`
    );
    return true;
  } catch (error) {
    console.error("[Resend] Error sending new booking email:", error);
    captureException(error);
    return false;
  }
}

// server/routes/booking.ts
init_bookingReminder();
init_upsellService();
init_postTourReviewService();
var bookingRouter = router({
  create: securePublicProcedure.input(bookingInputSchema).mutation(async ({ input, ctx }) => {
    const ip = ctx.req.headers["x-forwarded-for"] || ctx.req.headers["x-real-ip"] || "unknown";
    const { allowed } = checkRateLimit(`booking:${ip}`, 10, 6e4);
    if (!allowed) {
      throw new TRPCError3({
        code: "TOO_MANY_REQUESTS",
        message: "Too many booking requests. Please try again in a minute."
      });
    }
    const bookingData = {
      ...input,
      hasChildren: input.hasChildren ? 1 : 0,
      includesHotels: input.includesHotels ? 1 : 0,
      includesGuide: input.includesGuide ? 1 : 0,
      includesTrip: input.includesTrip ? 1 : 0,
      includesAttractions: input.includesAttractions ? 1 : 0,
      includesFood: input.includesFood ? 1 : 0,
      needsShabbatHotel: input.needsShabbatHotel ? 1 : 0
    };
    const result = await createBooking(bookingData);
    const bookingId = result[0]?.insertId ?? 0;
    dispatchN8nEventInBackground("booking.created", {
      bookingId,
      booking: {
        ...input,
        arrivalDate: input.arrivalDate.toISOString(),
        departureDate: input.departureDate.toISOString()
      },
      request: {
        referrer: ctx.req.headers.referer ?? ctx.req.headers.referrer ?? null,
        acceptLanguage: ctx.req.headers["accept-language"] ?? null
      }
    });
    findOrCreateCustomer({
      name: input.contactName,
      email: input.contactEmail || void 0,
      phone: input.contactPhone,
      source: input.source
    }).then(async (customerId) => {
      if (customerId) {
        const customer = await getCustomerById(customerId);
        if (customer && customer.stage === "prospect") {
          await updateCustomer(customerId, { stage: "active" });
        }
      }
    }).catch(console.error);
    await sendNewBookingNotification({
      contactName: input.contactName,
      contactEmail: input.contactEmail || "",
      contactPhone: input.contactPhone,
      arrivalDate: input.arrivalDate,
      departureDate: input.departureDate,
      numberOfAdults: input.numberOfAdults,
      numberOfChildren: input.numberOfChildren,
      includesHotels: input.includesHotels,
      includesGuide: input.includesGuide,
      includesTrip: input.includesTrip,
      includesFood: input.includesFood,
      needsShabbatHotel: input.needsShabbatHotel,
      pickupPoint: input.pickupPoint,
      dropoffPoint: input.dropoffPoint,
      suggestedDestinations: input.suggestedDestinations,
      specialRequests: input.specialRequests
    }).catch((err) => {
      console.error(
        "[Booking] Failed to send owner WhatsApp notification:",
        err
      );
      captureException(err);
    });
    await sendNewBookingEmail({
      contactName: input.contactName,
      contactEmail: input.contactEmail || "",
      contactPhone: input.contactPhone,
      arrivalDate: input.arrivalDate,
      departureDate: input.departureDate,
      numberOfAdults: input.numberOfAdults,
      numberOfChildren: input.numberOfChildren,
      includesHotels: input.includesHotels,
      includesGuide: input.includesGuide,
      includesTrip: input.includesTrip,
      includesFood: input.includesFood,
      needsShabbatHotel: input.needsShabbatHotel,
      pickupPoint: input.pickupPoint,
      dropoffPoint: input.dropoffPoint,
      suggestedDestinations: input.suggestedDestinations,
      specialRequests: input.specialRequests
    }).catch((err) => {
      console.error("[Booking] Failed to send Resend email:", err);
      captureException(err);
    });
    const tourType = input.includesTrip ? "Custom Tour" : "Tour Package";
    const pickupLocation = input.pickupPoint === "custom" ? input.customPickupLocation : input.pickupPoint;
    const totalGuests = input.numberOfAdults + (input.numberOfChildren || 0);
    if (input.contactEmail)
      sendCustomerConfirmation({
        customerName: input.contactName,
        customerEmail: input.contactEmail,
        tourDate: input.arrivalDate.toISOString(),
        tourType,
        groupSize: totalGuests,
        pickupLocation,
        pickupTime: "08:00",
        specialRequests: input.specialRequests,
        bookingId: `WIRO-${bookingId}`
      }).catch((err) => {
        console.error("[Booking] Failed to send customer confirmation:", err);
        captureException(err);
      });
    if (input.departureDate) {
      scheduleBookingReminder(bookingId, input.departureDate).catch((err) => {
        console.error("[Booking] Failed to schedule reminder:", err);
      });
    }
    return {
      success: true,
      message: "Booking created successfully",
      bookingId
    };
  }),
  list: secureProtectedProcedure.query(async () => {
    return await getAllBookings();
  }),
  listPaginated: secureProtectedProcedure.input(paginationInput).query(async ({ input }) => {
    const { page, pageSize } = input;
    const { items, total } = await getAllBookingsPaginated(page, pageSize);
    return {
      items,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  }),
  getById: secureProtectedProcedure.input(z5.object({ id: z5.number() })).query(async ({ input }) => {
    return await getBookingById(input.id);
  }),
  update: secureProtectedProcedure.input(
    z5.object({
      id: z5.number(),
      data: z5.object({
        status: z5.enum([
          "pending",
          "confirmed",
          "in_progress",
          "completed",
          "cancelled"
        ]).optional(),
        totalPrice: z5.number().optional(),
        depositPaid: z5.number().optional(),
        balancePaid: z5.number().optional(),
        assignedAgentId: z5.number().optional(),
        notes: z5.string().optional()
      })
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const oldBooking = await getBookingById(input.id);
    const oldStatus = oldBooking?.status;
    await updateBooking(input.id, input.data);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "booking",
      resourceId: input.id,
      newValue: JSON.stringify(input.data)
    });
    if (input.data.status && oldStatus && input.data.status !== oldStatus) {
      const name = oldBooking?.contactName ?? `#${input.id}`;
      dispatchN8nEventInBackground("booking.status_changed", {
        bookingId: input.id,
        oldStatus,
        newStatus: input.data.status,
        booking: oldBooking ?? null,
        updatedFields: input.data
      });
      if (input.data.status === "confirmed") {
        console.log(
          `[BookingStatus] Booking for ${name} confirmed (was: ${oldStatus}) \u2014 notification pending`
        );
      } else if (input.data.status === "cancelled") {
        console.log(
          `[BookingStatus] Booking for ${name} cancelled (was: ${oldStatus}) \u2014 notification pending`
        );
      } else {
        console.log(
          `[BookingStatus] Booking for ${name} status changed: ${oldStatus} -> ${input.data.status}`
        );
      }
      if (input.data.status === "completed") {
        dispatchN8nEventInBackground("booking.completed", {
          bookingId: input.id,
          completedAt: (/* @__PURE__ */ new Date()).toISOString(),
          booking: oldBooking ?? null
        });
        scheduleUpsell({
          bookingId: input.id,
          customerName: oldBooking?.contactName ?? `Booking #${input.id}`,
          customerEmail: oldBooking?.contactEmail,
          completedAt: /* @__PURE__ */ new Date()
        }).catch((err) => {
          console.error("[Booking] Failed to schedule upsell:", err);
        });
        schedulePostTourReviewForBooking({
          bookingId: input.id,
          completedAt: /* @__PURE__ */ new Date()
        }).catch((err) => {
          console.error(
            "[Booking] Failed to schedule post-tour review request:",
            err
          );
        });
      }
    }
    if (input.data.status === "confirmed") {
      generateDefaultFinancialRecords(input.id).catch(
        (err) => console.error(
          "[Booking] Failed to auto-generate financial records:",
          err
        )
      );
    }
    return { success: true };
  }),
  delete: secureProtectedProcedure.input(z5.object({ id: z5.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await deleteBooking(input.id);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "booking",
      resourceId: input.id
    });
    return { success: true };
  }),
  bulkDelete: secureProtectedProcedure.input(z5.object({ ids: z5.array(z5.number()).min(1) })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await bulkDeleteBookings(input.ids);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "booking",
      newValue: JSON.stringify({ ids: input.ids })
    });
    return { success: true, deleted: input.ids.length };
  }),
  sendReminder: secureProtectedProcedure.input(z5.object({ id: z5.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const booking = await getBookingById(input.id);
    if (!booking)
      throw new TRPCError3({
        code: "NOT_FOUND",
        message: "Booking not found"
      });
    await sendBookingReminder({
      customerName: booking.contactName,
      customerEmail: booking.contactEmail ?? "",
      tourDate: booking.arrivalDate?.toISOString() ?? "",
      tourType: "Custom Tour",
      groupSize: booking.numberOfAdults + (booking.numberOfChildren ?? 0),
      pickupLocation: booking.pickupPoint,
      pickupTime: "08:00",
      specialRequests: booking.specialRequests ?? void 0,
      bookingId: `WIRO-${booking.id}`
    });
    return { success: true };
  }),
  suggestAgent: secureProtectedProcedure.input(z5.object({ bookingId: z5.number() })).query(async ({ input }) => {
    const booking = await getBookingById(input.bookingId);
    if (!booking)
      throw new TRPCError3({
        code: "NOT_FOUND",
        message: "Booking not found"
      });
    const allAgents = await getAllAgents();
    const activeAgents = allAgents.filter((a) => a.status === "active");
    const agentStats = await getAgentPerformanceStats();
    const suggestions = [];
    for (const agent of activeAgents) {
      let score = 0;
      const overlapping = booking.arrivalDate && booking.departureDate ? await getAgentBookingsInDateRange(
        agent.id,
        booking.arrivalDate,
        booking.departureDate
      ) : [];
      if (overlapping.length === 0) score += 40;
      else score += Math.max(0, 40 - overlapping.length * 20);
      if (agent.specialties) {
        try {
          const specs = JSON.parse(agent.specialties);
          let matchCount = 0;
          if (booking.includesFood && specs.some((s) => s.toLowerCase().includes("kosher")))
            matchCount++;
          if (booking.includesGuide && specs.some((s) => s.toLowerCase().includes("guide")))
            matchCount++;
          if (booking.includesTrip && specs.some(
            (s) => s.toLowerCase().includes("adventure") || s.toLowerCase().includes("4x4")
          ))
            matchCount++;
          score += Math.min(25, matchCount * 10);
        } catch {
        }
      }
      score += (agent.rating ?? 5) / 5 * 20;
      const stats = agentStats.find((s) => s.id === agent.id);
      const activeBookings = stats?.activeBookings ?? 0;
      score += Math.max(0, 15 - activeBookings * 5);
      suggestions.push({
        agentId: agent.id,
        agentName: agent.name,
        score: Math.round(score),
        available: overlapping.length === 0,
        activeBookings,
        rating: agent.rating ?? 5
      });
    }
    suggestions.sort((a, b) => b.score - a.score);
    return suggestions;
  }),
  updateDate: secureProtectedProcedure.input(
    z5.object({
      id: z5.number(),
      arrivalDate: z5.string().or(z5.date()).transform((v) => new Date(v)),
      departureDate: z5.string().or(z5.date()).transform((v) => new Date(v))
    })
  ).mutation(async ({ ctx, input }) => {
    checkAdminRateLimit(ctx);
    await updateBooking(input.id, {
      arrivalDate: input.arrivalDate,
      departureDate: input.departureDate
    });
    await logAdminAction({
      userId: ctx.user?.id,
      action: "reschedule",
      resourceType: "booking",
      resourceId: input.id,
      newValue: JSON.stringify({
        arrivalDate: input.arrivalDate,
        departureDate: input.departureDate
      })
    });
    return { success: true };
  }),
  bulkEmail: secureProtectedProcedure.input(
    z5.object({
      bookingIds: z5.array(z5.number()).min(1),
      subject: z5.string().min(1).max(200),
      message: z5.string().min(1).max(5e3)
    })
  ).mutation(async ({ ctx, input }) => {
    checkAdminRateLimit(ctx);
    let sent = 0;
    let failed = 0;
    for (const id of input.bookingIds) {
      const booking = await getBookingById(id);
      if (booking?.contactEmail) {
        try {
          await sendBulkEmailToCustomer({
            to: booking.contactEmail,
            subject: input.subject,
            message: input.message,
            customerName: booking.contactName
          });
          sent++;
        } catch {
          failed++;
        }
      }
    }
    await logAdminAction({
      userId: ctx.user?.id,
      action: "bulk_email",
      resourceType: "booking",
      newValue: JSON.stringify({
        bookingIds: input.bookingIds,
        subject: input.subject,
        sent,
        failed
      })
    });
    return { sent, failed };
  })
});

// server/routes/agent.ts
import { z as z6 } from "zod";
init_db();
var agentRouter = router({
  create: secureProtectedProcedure.input(agentInputSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await createAgent(input);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "agent",
      newValue: JSON.stringify(input)
    });
    return { success: true, message: "Agent created successfully" };
  }),
  list: secureProtectedProcedure.query(async () => {
    return await getAllAgents();
  }),
  getById: secureProtectedProcedure.input(z6.object({ id: z6.number() })).query(async ({ input }) => {
    return await getAgentById(input.id);
  }),
  update: secureProtectedProcedure.input(
    z6.object({
      id: z6.number(),
      data: agentInputSchema.partial()
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await updateAgent(input.id, input.data);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "agent",
      resourceId: input.id,
      newValue: JSON.stringify(input.data)
    });
    return { success: true };
  }),
  delete: secureProtectedProcedure.input(z6.object({ id: z6.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await deleteAgent(input.id);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "agent",
      resourceId: input.id
    });
    return { success: true };
  }),
  bookings: secureProtectedProcedure.input(z6.object({ agentId: z6.number() })).query(async ({ input }) => {
    return await getBookingsByAgentId(input.agentId);
  }),
  stats: secureProtectedProcedure.query(async () => {
    return await getAgentPerformanceStats();
  }),
  updateAvailability: secureProtectedProcedure.input(
    z6.object({
      id: z6.number(),
      status: z6.enum(["active", "inactive", "on_leave"])
    })
  ).mutation(async ({ ctx, input }) => {
    checkAdminRateLimit(ctx);
    await updateAgent(input.id, { status: input.status });
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update_availability",
      resourceType: "agent",
      resourceId: input.id,
      newValue: JSON.stringify({ status: input.status })
    });
    return { success: true };
  })
});

// server/routes/lead.ts
import { z as z7 } from "zod";
init_db();

// server/autoResponse.ts
init_llm();
init_db();
init_const();
import { Resend as Resend3 } from "resend";
var SENDER_EMAIL3 = COMPANY_SENDER_EMAIL;
var _resend5 = null;
function getResend5() {
  if (!_resend5 && process.env.RESEND_API_KEY) {
    _resend5 = new Resend3(process.env.RESEND_API_KEY);
  }
  return _resend5;
}
async function sendAutoResponse(lead) {
  try {
    const resend = getResend5();
    if (!resend) {
      console.warn(
        "[AutoResponse] Resend API key not configured, skipping auto-response"
      );
      return false;
    }
    const activeTours = await getAllActiveTours();
    const tourList = activeTours.map(
      (t2) => `- ${t2.name}: ${t2.description?.substring(0, 100)}... (${t2.duration}, \u0E3F${t2.price})`
    ).join("\n");
    const prompt = `You are a friendly tour operator for WIRO 4x4, a kosher off-road tour company in Chiang Mai, Thailand.
Write a warm, personalized email response to a new inquiry.

Lead info:
- Name: ${lead.name}
- Source: ${lead.source || "website"}
- Interested in: ${lead.interestedTours || "Not specified"}
- Their message: ${lead.message || "No message provided"}

Available tours:
${tourList || "Various kosher off-road adventures in Northern Thailand"}

Requirements:
- Be warm and personal, use their name
- Suggest 2-3 relevant tours based on their interest
- Mention pricing overview
- Include WhatsApp number (${COMPANY_PHONE}) for quick questions
- Keep it under 300 words
- End with a clear call to action (book or WhatsApp for details)
- Do NOT use markdown formatting \u2014 this is a plain text email
- Sign off as "The WIRO 4x4 Team"`;
    const result = await invokeLLM({
      messages: [
        {
          role: "system",
          content: "You write warm, professional emails for a kosher tour operator. Be concise and helpful."
        },
        { role: "user", content: prompt }
      ]
    });
    const responseText = typeof result.choices[0]?.message?.content === "string" ? result.choices[0].message.content : "";
    if (!responseText) {
      console.error("[AutoResponse] LLM returned empty response");
      return false;
    }
    const { error } = await resend.emails.send({
      from: `${COMPANY_NAME} <${SENDER_EMAIL3}>`,
      to: [lead.email],
      subject: `Welcome to WIRO 4x4! Let's plan your Chiang Mai adventure`,
      html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><style>
  body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
  .container { max-width: 600px; margin: 0 auto; padding: 20px; }
  .header { background: linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
  .content { background: #fff; padding: 25px; border: 1px solid #e0e0e0; }
  .footer { background: #f8f9fa; padding: 15px; text-align: center; border-radius: 0 0 10px 10px; color: #666; font-size: 13px; }
  .whatsapp-btn { display: inline-block; background: #25D366; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 15px 0; }
</style></head>
<body>
  <div class="container">
    <div class="header">
      <h2 style="margin:0;">Welcome to WIRO 4x4!</h2>
      <p style="margin:5px 0 0 0;opacity:0.9;">Kosher Off-Road Adventures in Chiang Mai</p>
    </div>
    <div class="content">
      ${responseText.split("\n").map((line) => line.trim() ? `<p>${line}</p>` : "").join("")}
      <div style="text-align:center;margin:20px 0;">
        <a href="https://wa.me/${COMPANY_WHATSAPP}" class="whatsapp-btn">Chat on WhatsApp</a>
      </div>
    </div>
    <div class="footer">
      <p><strong>${COMPANY_NAME}</strong></p>
      <p>${COMPANY_PHONE} | ${SENDER_EMAIL3}</p>
      <p><a href="${COMPANY_WEBSITE}">${COMPANY_WEBSITE}</a></p>
    </div>
  </div>
</body>
</html>`
    });
    if (error) {
      console.error("[AutoResponse] Failed to send:", error);
      return false;
    }
    console.log(`[AutoResponse] Auto-response sent to ${lead.email}`);
    return true;
  } catch (error) {
    console.error("[AutoResponse] Error:", error);
    return false;
  }
}

// server/routes/lead.ts
init_eliNotify();

// server/leadScoring.ts
init_db();
init_schema();
function getScoreTier(score) {
  if (score >= 75) return "hot";
  if (score >= 50) return "warm";
  if (score >= 25) return "cool";
  return "cold";
}
function calculateLeadScore(lead, allLeadEmails) {
  const details = {
    sourceQuality: { points: 0, max: 20, reason: "" },
    contactCompleteness: { points: 0, max: 15, reason: "" },
    messageQuality: { points: 0, max: 20, reason: "" },
    recency: { points: 0, max: 20, reason: "" },
    engagementSignals: { points: 0, max: 15, reason: "" },
    statusBonus: { points: 0, max: 10, reason: "" }
  };
  const source = (lead.source ?? "other").toLowerCase();
  const sourceMap = {
    "booking-form": 20,
    "contact-page": 15,
    whatsapp: 15,
    "quick-inquiry": 10,
    referral: 20,
    website: 10,
    instagram: 10,
    facebook: 10
  };
  details.sourceQuality.points = sourceMap[source] ?? 5;
  details.sourceQuality.reason = `Source: ${source} (${details.sourceQuality.points}pts)`;
  let contactPts = 0;
  const contactReasons = [];
  if (lead.name && lead.name.trim().length > 0) {
    contactPts += 5;
    contactReasons.push("name (+5)");
  }
  if (lead.email && lead.email.trim().length > 0) {
    contactPts += 5;
    contactReasons.push("email (+5)");
  }
  if (lead.phone && lead.phone.trim().length > 0) {
    contactPts += 10;
    contactReasons.push("phone (+10)");
  }
  details.contactCompleteness.points = Math.min(15, contactPts);
  details.contactCompleteness.reason = contactReasons.length > 0 ? contactReasons.join(", ") : "No contact info";
  let messagePts = 0;
  const messageReasons = [];
  const msg = lead.message ?? "";
  if (msg.length > 100) {
    messagePts += 10;
    messageReasons.push("detailed message (+10)");
  } else if (msg.length > 0) {
    messagePts += 5;
    messageReasons.push("short message (+5)");
  }
  if (/\b\d{1,2}[\/-]\d{1,2}\b|\bjan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec\b|\bdate\b/i.test(
    msg
  )) {
    messagePts += 5;
    messageReasons.push("mentions dates (+5)");
  }
  if (/\b\d+\s*(people|person|pax|adult|kid|child|group)\b/i.test(msg) || /group\s*size/i.test(msg)) {
    messagePts += 5;
    messageReasons.push("mentions group size (+5)");
  }
  if (/kosher|shabbat|sabbath|שבת|כשר/i.test(msg)) {
    messagePts += 5;
    messageReasons.push("mentions kosher/shabbat (+5)");
  }
  details.messageQuality.points = Math.min(20, messagePts);
  details.messageQuality.reason = messageReasons.length > 0 ? messageReasons.join(", ") : "No message";
  const now = /* @__PURE__ */ new Date();
  const ageMs = now.getTime() - new Date(lead.createdAt).getTime();
  const ageDays = ageMs / (1e3 * 60 * 60 * 24);
  if (ageDays < 1) {
    details.recency.points = 20;
    details.recency.reason = "Less than 1 day old (+20)";
  } else if (ageDays < 3) {
    details.recency.points = 15;
    details.recency.reason = "1-3 days old (+15)";
  } else if (ageDays < 7) {
    details.recency.points = 10;
    details.recency.reason = "3-7 days old (+10)";
  } else if (ageDays < 14) {
    details.recency.points = 5;
    details.recency.reason = "1-2 weeks old (+5)";
  } else {
    details.recency.points = 0;
    details.recency.reason = "Over 2 weeks old (+0)";
  }
  let engagementPts = 0;
  const engagementReasons = [];
  if (lead.recoveryEmailSentAt) {
    engagementPts += 5;
    engagementReasons.push("recovery email sent (+5)");
  }
  if (allLeadEmails && lead.email) {
    const leadEmail = lead.email.toLowerCase();
    const sameEmailCount = allLeadEmails.filter(
      (e) => e.toLowerCase() === leadEmail
    ).length;
    if (sameEmailCount > 1) {
      engagementPts += 10;
      engagementReasons.push(`repeat inquiry x${sameEmailCount} (+10)`);
    }
  }
  if (lead.interestedTours) {
    try {
      const tours2 = JSON.parse(lead.interestedTours);
      if (Array.isArray(tours2) && tours2.length > 0) {
        engagementPts += 5;
        engagementReasons.push(`interested in ${tours2.length} tour(s) (+5)`);
      }
    } catch {
      if (lead.interestedTours.length > 0) {
        engagementPts += 3;
        engagementReasons.push("tour interest noted (+3)");
      }
    }
  }
  details.engagementSignals.points = Math.min(15, engagementPts);
  details.engagementSignals.reason = engagementReasons.length > 0 ? engagementReasons.join(", ") : "No engagement signals";
  if (lead.status === "quoted") {
    details.statusBonus.points = 10;
    details.statusBonus.reason = "Status: quoted (+10)";
  } else if (lead.status === "contacted") {
    details.statusBonus.points = 5;
    details.statusBonus.reason = "Status: contacted (+5)";
  } else {
    details.statusBonus.points = 0;
    details.statusBonus.reason = `Status: ${lead.status} (+0)`;
  }
  const score = Math.max(
    0,
    Math.min(
      100,
      details.sourceQuality.points + details.contactCompleteness.points + details.messageQuality.points + details.recency.points + details.engagementSignals.points + details.statusBonus.points
    )
  );
  return {
    score,
    tier: getScoreTier(score),
    details
  };
}
async function recalculateAllLeadScores() {
  const db = await getDb();
  if (!db) return { updated: 0, total: 0 };
  const allLeads = await db.select().from(leads);
  const activeLeads = allLeads.filter(
    (l) => ["new", "contacted", "quoted"].includes(l.status)
  );
  const allEmails = allLeads.map((l) => l.email).filter((email) => email !== null);
  let updated = 0;
  for (const lead of activeLeads) {
    const result = calculateLeadScore(lead, allEmails);
    await updateLeadScore(
      lead.id,
      result.score,
      JSON.stringify(result.details)
    );
    updated++;
  }
  if (updated > 0) {
    console.log(
      `[LeadScoring] Updated scores for ${updated}/${activeLeads.length} leads`
    );
  }
  return { updated, total: activeLeads.length };
}

// server/routes/lead.ts
var leadRouter = router({
  create: securePublicProcedure.input(leadInputSchema).mutation(async ({ input, ctx }) => {
    const ip = ctx.req.headers["x-forwarded-for"] || ctx.req.headers["x-real-ip"] || "unknown";
    const { allowed } = checkRateLimit(`lead:${ip}`, 10, 6e4);
    if (!allowed) {
      throw new TRPCError3({
        code: "TOO_MANY_REQUESTS",
        message: "Too many requests. Please try again in a minute."
      });
    }
    await createLead(input);
    findOrCreateCustomer({
      name: input.name,
      email: input.email,
      phone: input.phone || void 0,
      source: input.source || "website"
    }).catch(console.error);
    const allLeads = await getAllLeads();
    const newLead = allLeads[0];
    if (newLead) {
      const allEmails = allLeads.map((l) => l.email).filter((email) => email !== null);
      const result = calculateLeadScore(newLead, allEmails);
      updateLeadScore(
        newLead.id,
        result.score,
        JSON.stringify(result.details)
      ).catch(
        (err) => console.error("[Lead] Failed to update lead score:", err)
      );
      dispatchN8nEventInBackground("lead.created", {
        lead: newLead,
        score: result.score,
        scoreDetails: result.details,
        source: input.source ?? "website",
        request: {
          referrer: ctx.req.headers.referer ?? ctx.req.headers.referrer ?? null,
          acceptLanguage: ctx.req.headers["accept-language"] ?? null
        }
      });
    }
    await notifyNewLead({
      name: input.name,
      email: input.email,
      phone: input.phone ?? void 0,
      source: input.source ?? void 0,
      interestedTours: input.interestedTours ?? void 0,
      message: input.message ?? void 0
    }).catch((err) => console.error("[Lead] Eli notify failed:", err));
    sendAutoResponse({
      name: input.name,
      email: input.email,
      phone: input.phone ?? void 0,
      source: input.source ?? void 0,
      interestedTours: input.interestedTours ?? void 0,
      message: input.message ?? void 0
    }).catch(
      (err) => console.error("[Lead] Failed to send auto-response:", err)
    );
    return { success: true, message: "Lead captured successfully" };
  }),
  createFromWhatsApp: secureProtectedProcedure.input(adminLeadInputSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const parsedCapsule = input.attributionCapsule ? parseAttributionCapsule(input.attributionCapsule) : null;
    if (input.attributionCapsule && !parsedCapsule) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "Invalid attribution capsule"
      });
    }
    const registeredSource = getWhatsAppSource(
      parsedCapsule?.sourceCode ?? input.sourceCode ?? ""
    );
    if (input.sourceCode && !registeredSource) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "Unknown WhatsApp source code"
      });
    }
    const lead = {
      name: input.name,
      email: input.email || null,
      phone: input.phone,
      source: "whatsapp",
      interestedTours: input.interestedTours,
      message: input.message,
      status: input.status,
      sourceCode: registeredSource?.code ?? null,
      sourceChannel: parsedCapsule?.channel ?? registeredSource?.channelFallback ?? null,
      landingPage: parsedCapsule?.landingPath ?? null,
      language: registeredSource?.language ?? input.language ?? null,
      utmSource: parsedCapsule?.utmSource ?? null,
      utmMedium: parsedCapsule?.utmMedium ?? null,
      utmCampaign: parsedCapsule?.utmCampaign ?? null,
      travelDate: input.travelDate,
      groupSize: input.groupSize,
      estimatedValueThb: input.estimatedValueThb,
      lostReason: input.lostReason
    };
    await createLead(lead);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "lead",
      newValue: JSON.stringify(lead)
    });
    return { success: true };
  }),
  list: secureProtectedProcedure.query(async () => {
    return await getAllLeads();
  }),
  listPaginated: secureProtectedProcedure.input(
    paginationInput.extend({
      sortBy: z7.enum(["score", "date"]).default("score")
    })
  ).query(async ({ input }) => {
    const { page, pageSize, sortBy } = input;
    const { items, total } = sortBy === "score" ? await getAllLeadsPaginatedByScore(page, pageSize) : await getAllLeadsPaginated(page, pageSize);
    return {
      items,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  }),
  update: secureProtectedProcedure.input(
    z7.object({
      id: z7.number(),
      data: adminLeadUpdateSchema
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const existingLead = await getLeadById(input.id);
    if (!existingLead) {
      throw new TRPCError3({ code: "NOT_FOUND", message: "Lead not found" });
    }
    const { attributionCapsule, sourceCode, completed, ...outcomeFields } = input.data;
    const updates = { ...outcomeFields };
    if (attributionCapsule !== void 0) {
      const parsed = parseAttributionCapsule(attributionCapsule);
      if (!parsed) {
        throw new TRPCError3({
          code: "BAD_REQUEST",
          message: "Invalid attribution capsule"
        });
      }
      const source = getWhatsAppSource(parsed.sourceCode);
      Object.assign(updates, {
        sourceCode: parsed.sourceCode,
        sourceChannel: parsed.channel,
        landingPage: parsed.landingPath,
        language: source?.language ?? null,
        utmSource: parsed.utmSource,
        utmMedium: parsed.utmMedium,
        utmCampaign: parsed.utmCampaign
      });
    } else if (sourceCode !== void 0) {
      const source = sourceCode ? getWhatsAppSource(sourceCode) : void 0;
      if (sourceCode && !source) {
        throw new TRPCError3({
          code: "BAD_REQUEST",
          message: "Unknown WhatsApp source code"
        });
      }
      Object.assign(updates, {
        sourceCode,
        sourceChannel: source?.channelFallback ?? null,
        landingPage: null,
        language: source?.language ?? null,
        utmSource: null,
        utmMedium: null,
        utmCampaign: null
      });
    }
    const effectiveStatus = input.data.status ?? existingLead.status;
    if (existingLead.completedAt && effectiveStatus !== "converted" && completed !== false) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "Set completed to false in the same update before moving a completed lead away from converted"
      });
    }
    if (completed !== void 0) {
      if (completed && effectiveStatus !== "converted") {
        throw new TRPCError3({
          code: "BAD_REQUEST",
          message: "Only converted leads can be marked completed"
        });
      }
      Object.assign(updates, { completedAt: completed ? /* @__PURE__ */ new Date() : null });
    }
    const effectiveLostReason = input.data.lostReason !== void 0 ? input.data.lostReason : existingLead.lostReason;
    if (effectiveStatus === "lost" && !effectiveLostReason?.trim()) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "Lost reason is required when status is lost"
      });
    }
    await updateLead(input.id, updates);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "lead",
      resourceId: input.id,
      newValue: JSON.stringify(updates)
    });
    return { success: true };
  }),
  delete: secureProtectedProcedure.input(z7.object({ id: z7.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await deleteLead(input.id);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "lead",
      resourceId: input.id
    });
    return { success: true };
  }),
  bulkDelete: secureProtectedProcedure.input(z7.object({ ids: z7.array(z7.number()).min(1) })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await bulkDeleteLeads(input.ids);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "lead",
      newValue: JSON.stringify({ ids: input.ids })
    });
    return { success: true, deleted: input.ids.length };
  })
});

// server/routes/financial.ts
import { z as z8 } from "zod";
init_db();
var financialRouter = router({
  create: secureProtectedProcedure.input(financialRecordInputSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await createFinancialRecord(input);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "financial",
      newValue: JSON.stringify(input)
    });
    return { success: true };
  }),
  listByBooking: secureProtectedProcedure.input(z8.object({ bookingId: z8.number() })).query(async ({ input }) => {
    return await getFinancialRecordsByBookingId(input.bookingId);
  }),
  listAll: secureProtectedProcedure.query(async () => {
    return await getAllFinancialRecords();
  }),
  listAllPaginated: secureProtectedProcedure.input(paginationInput).query(async ({ input }) => {
    const { page, pageSize } = input;
    const { items, total } = await getAllFinancialRecordsPaginated(
      page,
      pageSize
    );
    return {
      items,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  }),
  update: secureProtectedProcedure.input(
    z8.object({
      id: z8.number(),
      data: z8.object({
        type: z8.enum(["revenue", "cost", "refund"]).optional(),
        category: z8.string().optional(),
        amount: z8.number().optional(),
        description: z8.string().optional(),
        paymentMethod: z8.string().optional(),
        notes: z8.string().optional()
      })
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await updateFinancialRecord(input.id, input.data);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "financial",
      resourceId: input.id,
      newValue: JSON.stringify(input.data)
    });
    return { success: true };
  }),
  delete: secureProtectedProcedure.input(z8.object({ id: z8.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await deleteFinancialRecord(input.id);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "financial",
      resourceId: input.id
    });
    return { success: true };
  }),
  stats: secureProtectedProcedure.query(async () => {
    return await getFinancialStats();
  }),
  statsByTour: secureProtectedProcedure.query(async () => {
    return await getFinancialStatsByTour();
  }),
  statsByAgent: secureProtectedProcedure.query(async () => {
    return await getFinancialStatsByAgent();
  })
});

// server/routes/gallery.ts
import { z as z9 } from "zod";
import { randomUUID as randomUUID2 } from "crypto";
init_db();

// server/storage.ts
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

// server/_core/env.ts
var REQUIRED_VARS = [
  "DATABASE_URL",
  "JWT_SECRET",
  "R2_ACCOUNT_ID",
  "R2_ACCESS_KEY_ID",
  "R2_SECRET_ACCESS_KEY",
  "R2_BUCKET_NAME",
  "R2_PUBLIC_URL",
  "OWNER_EMAIL"
];
var isTestEnv = process.env.NODE_ENV === "test" || process.env.VITEST === "true";
if (!isTestEnv) {
  for (const varName of REQUIRED_VARS) {
    if (!process.env[varName]) {
      throw new Error(`Missing required environment variable: ${varName}`);
    }
  }
}
var ENV = {
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
  r2AccountId: process.env.R2_ACCOUNT_ID,
  r2AccessKeyId: process.env.R2_ACCESS_KEY_ID,
  r2SecretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  r2BucketName: process.env.R2_BUCKET_NAME,
  r2PublicUrl: process.env.R2_PUBLIC_URL,
  ownerEmail: process.env.OWNER_EMAIL,
  isProduction: process.env.NODE_ENV === "production",
  // Lazy-init services (optional)
  resendApiKey: process.env.RESEND_API_KEY ?? "",
  openaiApiKey: process.env.OPENAI_API_KEY ?? "",
  anthropicApiKey: process.env.ANTHROPIC_API_KEY ?? ""
};

// server/storage.ts
var _s3Client = null;
function getS3Client() {
  if (!_s3Client) {
    _s3Client = new S3Client({
      region: "auto",
      endpoint: `https://${ENV.r2AccountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: ENV.r2AccessKeyId,
        secretAccessKey: ENV.r2SecretAccessKey
      }
    });
  }
  return _s3Client;
}
function normalizeKey(relKey) {
  return relKey.replace(/^\/+/, "");
}
async function storagePut(relKey, data, contentType = "application/octet-stream") {
  const key = normalizeKey(relKey);
  await getS3Client().send(
    new PutObjectCommand({
      Bucket: ENV.r2BucketName,
      Key: key,
      Body: typeof data === "string" ? Buffer.from(data) : data,
      ContentType: contentType
    })
  );
  const url = `${ENV.r2PublicUrl}/${key}`;
  return { key, url };
}

// server/routes/gallery.ts
var galleryRouter = router({
  list: securePublicProcedure.input(
    z9.object({
      limit: z9.number().min(1).max(200).optional()
    }).optional()
  ).query(async ({ input }) => {
    const photos = await getAllPublishedPhotos(input?.limit);
    return photos.map((p) => ({ ...p, imageUrl: p.s3Url }));
  }),
  listFeatured: securePublicProcedure.query(async () => {
    const photos = await getFeaturedPhotos();
    return photos.map((p) => ({ ...p, imageUrl: p.s3Url }));
  }),
  listPaginated: securePublicProcedure.input(
    paginationInput.extend({
      category: z9.string().optional()
    })
  ).query(async ({ input }) => {
    const { page, pageSize, category } = input;
    const { items, total } = await getPublishedPhotosPaginated(
      page,
      pageSize,
      category
    );
    return {
      items: items.map((p) => ({ ...p, imageUrl: p.s3Url })),
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  }),
  listAll: secureProtectedProcedure.query(async () => {
    const photos = await getAllGalleryPhotos();
    return photos.map((p) => ({ ...p, imageUrl: p.s3Url }));
  }),
  listAllPaginated: secureProtectedProcedure.input(paginationInput).query(async ({ input }) => {
    const { page, pageSize } = input;
    const { items, total } = await getAllGalleryPhotosPaginated(
      page,
      pageSize
    );
    return {
      items: items.map((p) => ({ ...p, imageUrl: p.s3Url })),
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  }),
  create: secureProtectedProcedure.input(
    z9.object({
      title: z9.string().min(1),
      imageUrl: z9.string().min(1),
      description: z9.string().optional(),
      category: z9.enum([
        "tours",
        "vehicles",
        "destinations",
        "activities",
        "food",
        "accommodation",
        "other"
      ]).default("other"),
      sortOrder: z9.number().default(0),
      isPublished: z9.boolean().default(true)
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const url = new URL(input.imageUrl, "https://placeholder.local");
    await createGalleryPhoto({
      title: input.title,
      s3Key: url.pathname,
      s3Url: input.imageUrl,
      description: input.description,
      category: input.category,
      sortOrder: input.sortOrder,
      isPublished: input.isPublished ? 1 : 0
    });
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "gallery",
      newValue: JSON.stringify({
        title: input.title,
        category: input.category
      })
    });
    return { success: true };
  }),
  update: secureProtectedProcedure.input(
    z9.object({
      id: z9.number(),
      data: z9.object({
        title: z9.string().optional(),
        imageUrl: z9.string().optional(),
        description: z9.string().optional(),
        category: z9.enum([
          "tours",
          "vehicles",
          "destinations",
          "activities",
          "food",
          "accommodation",
          "other"
        ]).optional(),
        sortOrder: z9.number().optional(),
        isPublished: z9.boolean().optional(),
        isFeatured: z9.boolean().optional()
      })
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const updateData = {};
    if (input.data.title !== void 0) updateData.title = input.data.title;
    if (input.data.imageUrl !== void 0) {
      updateData.s3Url = input.data.imageUrl;
      const url = new URL(input.data.imageUrl, "https://placeholder.local");
      updateData.s3Key = url.pathname;
    }
    if (input.data.description !== void 0)
      updateData.description = input.data.description;
    if (input.data.category !== void 0)
      updateData.category = input.data.category;
    if (input.data.sortOrder !== void 0)
      updateData.sortOrder = input.data.sortOrder;
    if (input.data.isPublished !== void 0)
      updateData.isPublished = input.data.isPublished ? 1 : 0;
    if (input.data.isFeatured !== void 0)
      updateData.isFeatured = input.data.isFeatured ? 1 : 0;
    await updateGalleryPhoto(input.id, updateData);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "gallery",
      resourceId: input.id,
      newValue: JSON.stringify(input.data)
    });
    return { success: true };
  }),
  delete: secureProtectedProcedure.input(z9.object({ id: z9.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await deleteGalleryPhoto(input.id);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "gallery",
      resourceId: input.id
    });
    return { success: true };
  }),
  upload: secureProtectedProcedure.input(
    z9.object({
      filename: z9.string(),
      contentType: z9.string(),
      base64Data: z9.string()
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const ALLOWED_TYPES = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif"
    ];
    if (!ALLOWED_TYPES.includes(input.contentType)) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "Invalid file type. Allowed: JPEG, PNG, WebP, GIF"
      });
    }
    const fileSize = Buffer.byteLength(input.base64Data, "base64");
    if (fileSize > 10 * 1024 * 1024) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "File too large. Maximum size is 10MB."
      });
    }
    const ext = input.contentType.split("/")[1] === "jpeg" ? "jpg" : input.contentType.split("/")[1];
    const safeFilename = `${randomUUID2()}.${ext}`;
    const key = `gallery/${safeFilename}`;
    const buffer = Buffer.from(input.base64Data, "base64");
    let result;
    try {
      result = await storagePut(key, buffer, input.contentType);
    } catch (err) {
      captureException(err);
      throw new TRPCError3({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to upload file to storage",
        cause: err
      });
    }
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "gallery_upload",
      newValue: JSON.stringify({ key: result.key })
    });
    return { url: result.url, key: result.key };
  }),
  // Public: user-submitted photo upload
  submitUserPhoto: securePublicProcedure.input(
    z9.object({
      metadata: userPhotoSubmissionSchema,
      filename: z9.string(),
      contentType: z9.string(),
      base64Data: z9.string()
    })
  ).mutation(async ({ input, ctx }) => {
    const ip = ctx.req?.headers?.["x-forwarded-for"]?.toString().split(",")[0] || ctx.req?.socket?.remoteAddress || "unknown";
    const { allowed } = checkRateLimit(`user_photo:${ip}`, 5, 60 * 60 * 1e3);
    if (!allowed) {
      throw new TRPCError3({
        code: "TOO_MANY_REQUESTS",
        message: "Too many photo uploads. Please try again later."
      });
    }
    const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
    if (!ALLOWED_TYPES.includes(input.contentType)) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "Invalid file type. Allowed: JPG, PNG, WebP"
      });
    }
    const fileSize = Buffer.byteLength(input.base64Data, "base64");
    if (fileSize > 10 * 1024 * 1024) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "File too large. Maximum size is 10MB."
      });
    }
    const ext = input.contentType.split("/")[1] === "jpeg" ? "jpg" : input.contentType.split("/")[1];
    const safeFilename = `${randomUUID2()}.${ext}`;
    const key = `gallery/user-submissions/${safeFilename}`;
    const buffer = Buffer.from(input.base64Data, "base64");
    let result;
    try {
      result = await storagePut(key, buffer, input.contentType);
    } catch (err) {
      captureException(err);
      throw new TRPCError3({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to upload photo. Please try again.",
        cause: err
      });
    }
    await createGalleryPhoto({
      title: input.metadata.title,
      s3Key: result.key,
      s3Url: result.url,
      category: input.metadata.category,
      isPublished: 0,
      isUserSubmitted: 1,
      uploadedBy: input.metadata.name,
      uploadedByEmail: input.metadata.email,
      tourDate: input.metadata.tourDate || null
    });
    return { success: true };
  })
});

// server/routes/review.ts
import { z as z10 } from "zod";
init_db();
init_postTourReviewService();
var reviewRouter = router({
  create: securePublicProcedure.input(
    z10.object({
      bookingId: z10.number().int().positive().optional(),
      reviewRequestId: z10.number().int().positive().optional(),
      name: z10.string().min(1, "Name is required"),
      email: z10.string().email("Invalid email"),
      rating: z10.number().min(1).max(5),
      text: z10.string().min(1, "Review text is required"),
      tourType: z10.string().optional(),
      source: z10.string().max(50).optional()
    })
  ).mutation(async ({ input, ctx }) => {
    const ip = ctx.req.headers["x-forwarded-for"] || ctx.req.headers["x-real-ip"] || "unknown";
    const { allowed } = checkRateLimit(`review:${ip}`, 5, 6e4);
    if (!allowed) {
      throw new TRPCError3({
        code: "TOO_MANY_REQUESTS",
        message: "Too many review submissions. Please try again in a minute."
      });
    }
    await createReview({
      ...input,
      source: input.source ?? (input.reviewRequestId ? "whatsapp_post_tour" : "website"),
      isApproved: 0,
      isPublished: 0
    });
    dispatchN8nEventInBackground("review.submitted", {
      review: {
        ...input,
        source: input.source ?? (input.reviewRequestId ? "whatsapp_post_tour" : "website"),
        status: "pending"
      },
      request: {
        referrer: ctx.req.headers.referer ?? ctx.req.headers.referrer ?? null,
        acceptLanguage: ctx.req.headers["accept-language"] ?? null
      }
    });
    try {
      await trackPostTourReviewSubmission({
        reviewRequestId: input.reviewRequestId,
        bookingId: input.bookingId,
        rating: input.rating,
        text: input.text,
        reviewerName: input.name
      });
    } catch (err) {
      console.error("[Review] Failed to track post-tour submission:", err);
    }
    return { success: true, message: "Review submitted for approval" };
  }),
  markClicked: securePublicProcedure.input(z10.object({ reviewRequestId: z10.number().int().positive() })).mutation(async ({ input }) => {
    await trackPostTourReviewLinkClick(input.reviewRequestId);
    return { success: true };
  }),
  listPublic: securePublicProcedure.query(async () => {
    return await getApprovedReviews();
  }),
  listAll: secureProtectedProcedure.query(async () => {
    const all = await getAllReviews();
    return all.map((r) => ({
      ...r,
      status: r.isApproved === 1 ? "approved" : r.isPublished === 0 && r.isApproved === 0 ? "pending" : "rejected"
    }));
  }),
  listAllPaginated: secureProtectedProcedure.input(paginationInput).query(async ({ input }) => {
    const { page, pageSize } = input;
    const { items, total } = await getAllReviewsPaginated(page, pageSize);
    return {
      items: items.map((r) => ({
        ...r,
        status: r.isApproved === 1 ? "approved" : r.isPublished === 0 && r.isApproved === 0 ? "pending" : "rejected"
      })),
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  }),
  stats: secureProtectedProcedure.query(async () => {
    return await getReviewStats();
  }),
  update: secureProtectedProcedure.input(
    z10.object({
      id: z10.number(),
      data: z10.object({
        status: z10.enum(["pending", "approved", "rejected"]).optional(),
        adminResponse: z10.string().optional()
      })
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const updateData = {};
    if (input.data.adminResponse !== void 0)
      updateData.adminResponse = input.data.adminResponse;
    if (input.data.status === "approved") {
      updateData.isApproved = 1;
      updateData.isPublished = 1;
    } else if (input.data.status === "rejected") {
      updateData.isApproved = 0;
      updateData.isPublished = 0;
    } else if (input.data.status === "pending") {
      updateData.isApproved = 0;
      updateData.isPublished = 0;
    }
    await updateReview(input.id, updateData);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "review",
      resourceId: input.id,
      newValue: JSON.stringify(input.data)
    });
    dispatchN8nEventInBackground("review.status_updated", {
      reviewId: input.id,
      status: input.data.status ?? null,
      adminResponse: input.data.adminResponse ?? null,
      updatedBy: ctx.user?.email ?? null
    });
    return { success: true };
  }),
  delete: secureProtectedProcedure.input(z10.object({ id: z10.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await deleteReview(input.id);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "review",
      resourceId: input.id
    });
    return { success: true };
  }),
  bulkApprove: secureProtectedProcedure.input(z10.object({ ids: z10.array(z10.number()).min(1) })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await bulkApproveReviews(input.ids);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "review",
      newValue: JSON.stringify({ ids: input.ids, action: "bulk_approve" })
    });
    return { success: true, approved: input.ids.length };
  }),
  bulkDelete: secureProtectedProcedure.input(z10.object({ ids: z10.array(z10.number()).min(1) })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await bulkDeleteReviews(input.ids);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "review",
      newValue: JSON.stringify({ ids: input.ids })
    });
    return { success: true, deleted: input.ids.length };
  })
});

// server/routes/payment.ts
import { z as z11 } from "zod";
init_db();

// server/stripe.ts
var _stripe = null;
var _stripeInitAttempted = false;
function getStripeClient() {
  if (_stripeInitAttempted) return _stripe;
  _stripeInitAttempted = true;
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    console.warn(
      "[Stripe] STRIPE_SECRET_KEY not set \u2014 payment features disabled"
    );
    return null;
  }
  try {
    const StripeConstructor = __require("stripe").default ?? __require("stripe");
    _stripe = new StripeConstructor(secretKey, {
      apiVersion: "2024-12-18.acacia"
    });
    console.log("[Stripe] Client initialized successfully");
    return _stripe;
  } catch (err) {
    console.warn("[Stripe] Failed to initialize client:", err);
    _stripe = null;
    return null;
  }
}
var APP_URL = process.env.APP_URL || process.env.VITE_APP_URL || "https://wiro4x4.manus.space";
function ensureStripe() {
  const stripe = getStripeClient();
  if (!stripe) {
    throw new Error(
      "Stripe integration not yet configured. Set STRIPE_SECRET_KEY to enable payments."
    );
  }
  return stripe;
}
async function createCheckoutSession(bookingId, amount, type, customerEmail) {
  const stripe = ensureStripe();
  const typeLabels = {
    deposit: "Deposit",
    balance: "Balance",
    full: "Full Payment"
  };
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "thb",
          product_data: {
            name: `WIRO 4x4 Tour - ${typeLabels[type]}`,
            description: `Booking #${bookingId} \u2014 ${typeLabels[type]} payment`
          },
          // Stripe expects the smallest currency unit.
          // For THB the smallest unit is satang (1 THB = 100 satang).
          unit_amount: amount * 100
        },
        quantity: 1
      }
    ],
    mode: "payment",
    success_url: `${APP_URL}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${APP_URL}/booking/cancel`,
    customer_email: customerEmail || void 0,
    metadata: {
      bookingId: String(bookingId),
      type,
      amount: String(amount)
    }
  });
  if (!session.url) {
    throw new Error("Stripe did not return a checkout URL");
  }
  return { url: session.url, sessionId: session.id };
}
async function getSessionStatus(sessionId) {
  const stripe = ensureStripe();
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  return {
    status: session.status ?? "unknown",
    paymentStatus: session.payment_status,
    amountPaid: session.amount_total ? session.amount_total / 100 : void 0,
    customerEmail: session.customer_email ?? void 0,
    bookingId: session.metadata?.bookingId ? Number(session.metadata.bookingId) : void 0
  };
}
async function createRefund(paymentIntentId, amount) {
  const stripe = ensureStripe();
  const refund = await stripe.refunds.create({
    payment_intent: paymentIntentId,
    amount: amount ? amount * 100 : void 0
    // full refund if no amount
  });
  return {
    refundId: refund.id,
    status: refund.status ?? "unknown",
    amount: refund.amount / 100
  };
}

// server/stripeService.ts
init_db();
async function initiateCheckout(bookingId, amount, type, customerEmail) {
  const booking = await getBookingById(bookingId);
  if (!booking) {
    throw new Error(`Booking #${bookingId} not found`);
  }
  const existingPayments = await getPaymentsByBookingId(bookingId);
  const hasPendingDuplicate = existingPayments.some(
    (p) => p.type === type && p.status === "pending"
  );
  if (hasPendingDuplicate) {
    throw new Error(
      `A pending ${type} payment already exists for booking #${bookingId}`
    );
  }
  const { url, sessionId } = await createCheckoutSession(
    bookingId,
    amount,
    type,
    customerEmail
  );
  await createPayment({
    bookingId,
    type,
    amount,
    stripeSessionId: sessionId,
    status: "pending",
    paymentMethod: "card"
  });
  return { url, sessionId };
}
async function verifyAndCompleteSession(sessionId) {
  const existingPayment = await getPaymentBySessionId(sessionId);
  if (existingPayment && existingPayment.status === "completed") {
    return {
      status: "complete",
      paymentStatus: "paid",
      amountPaid: existingPayment.amount,
      bookingId: existingPayment.bookingId,
      alreadyCompleted: true
    };
  }
  const session = await getSessionStatus(sessionId);
  if (session.paymentStatus === "paid" && existingPayment) {
    await updatePayment(existingPayment.id, {
      status: "completed",
      paidAt: /* @__PURE__ */ new Date()
    });
    if (existingPayment.type === "deposit") {
      await updateBooking(existingPayment.bookingId, {
        depositPaid: 1
      });
    } else if (existingPayment.type === "balance" || existingPayment.type === "full") {
      await updateBooking(existingPayment.bookingId, {
        balancePaid: 1
      });
    }
    const booking = await getBookingById(existingPayment.bookingId);
    if (booking) {
      await sendPaymentConfirmationEmail({
        customerName: booking.contactName,
        customerEmail: booking.contactEmail ?? "",
        amount: existingPayment.amount,
        type: existingPayment.type,
        bookingId: existingPayment.bookingId
      }).catch((err) => {
        console.error(
          "[StripeService] Failed to send confirmation email:",
          err
        );
      });
    }
  }
  return {
    status: session.status,
    paymentStatus: session.paymentStatus,
    amountPaid: session.amountPaid,
    bookingId: session.bookingId,
    alreadyCompleted: false
  };
}
async function processRefund(paymentId, amount, reason) {
  const originalPayment = await getPaymentById(paymentId);
  if (!originalPayment) {
    throw new Error(`Payment #${paymentId} not found`);
  }
  if (originalPayment.status !== "completed") {
    throw new Error(
      `Payment #${paymentId} is not completed (status: ${originalPayment.status})`
    );
  }
  if (!originalPayment.stripePaymentIntentId) {
    throw new Error(
      `Payment #${paymentId} has no Stripe PaymentIntent ID for refund`
    );
  }
  const refundAmount = amount || originalPayment.amount;
  const refundResult = await createRefund(
    originalPayment.stripePaymentIntentId,
    amount
  );
  await createPayment({
    bookingId: originalPayment.bookingId,
    type: "refund",
    amount: refundAmount,
    status: "completed",
    stripePaymentIntentId: refundResult.refundId,
    paymentMethod: "card",
    notes: reason || void 0,
    paidAt: /* @__PURE__ */ new Date()
  });
  await updatePayment(paymentId, {
    status: "refunded"
  });
  return refundResult;
}

// server/routes/payment.ts
var paymentRouter = router({
  listByBooking: secureProtectedProcedure.input(z11.object({ bookingId: z11.number() })).query(async ({ input }) => {
    return await getPaymentsByBookingId(input.bookingId);
  }),
  listAll: secureProtectedProcedure.query(async () => {
    return await getAllPayments();
  }),
  stats: secureProtectedProcedure.query(async () => {
    return await getPaymentStats();
  }),
  isConfigured: secureProtectedProcedure.query(async () => {
    return { configured: !!process.env.STRIPE_SECRET_KEY };
  }),
  createCheckout: secureProtectedProcedure.input(createCheckoutSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const booking = await getBookingById(input.bookingId);
    if (!booking) {
      throw new TRPCError3({
        code: "NOT_FOUND",
        message: "Booking not found"
      });
    }
    try {
      const result = await initiateCheckout(
        input.bookingId,
        input.amount,
        input.type,
        booking.contactEmail ?? void 0
      );
      await logAdminAction({
        userId: ctx.user?.id,
        action: "create",
        resourceType: "payment",
        resourceId: input.bookingId,
        newValue: JSON.stringify({
          type: input.type,
          amount: input.amount,
          sessionId: result.sessionId
        })
      });
      return { url: result.url, sessionId: result.sessionId };
    } catch (err) {
      captureException(err);
      throw new TRPCError3({
        code: "INTERNAL_SERVER_ERROR",
        message: err.message || "Failed to create checkout session"
      });
    }
  }),
  verifySession: securePublicProcedure.input(verifySessionSchema).query(async ({ input }) => {
    try {
      const result = await verifyAndCompleteSession(input.sessionId);
      return {
        success: result.paymentStatus === "paid",
        bookingId: result.bookingId,
        status: result.status,
        paymentStatus: result.paymentStatus,
        amountPaid: result.amountPaid,
        alreadyCompleted: result.alreadyCompleted
      };
    } catch (err) {
      captureException(err);
      throw new TRPCError3({
        code: "INTERNAL_SERVER_ERROR",
        message: err.message || "Failed to verify session"
      });
    }
  }),
  createPaymentLink: secureProtectedProcedure.input(createCheckoutSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const booking = await getBookingById(input.bookingId);
    if (!booking) {
      throw new TRPCError3({
        code: "NOT_FOUND",
        message: "Booking not found"
      });
    }
    try {
      const result = await initiateCheckout(
        input.bookingId,
        input.amount,
        input.type,
        booking.contactEmail ?? void 0
      );
      await logAdminAction({
        userId: ctx.user?.id,
        action: "create",
        resourceType: "payment_link",
        resourceId: input.bookingId,
        newValue: JSON.stringify({
          type: input.type,
          amount: input.amount,
          url: result.url
        })
      });
      return { url: result.url, sessionId: result.sessionId };
    } catch (err) {
      captureException(err);
      throw new TRPCError3({
        code: "INTERNAL_SERVER_ERROR",
        message: err.message || "Failed to create payment link"
      });
    }
  }),
  refund: secureProtectedProcedure.input(refundSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    try {
      const result = await processRefund(
        input.paymentId,
        input.amount,
        input.reason
      );
      await logAdminAction({
        userId: ctx.user?.id,
        action: "create",
        resourceType: "refund",
        resourceId: input.paymentId,
        newValue: JSON.stringify({
          refundId: result.refundId,
          amount: result.amount,
          reason: input.reason
        })
      });
      return { success: true, ...result };
    } catch (err) {
      captureException(err);
      throw new TRPCError3({
        code: "INTERNAL_SERVER_ERROR",
        message: err.message || "Failed to process refund"
      });
    }
  }),
  recordManual: secureProtectedProcedure.input(manualPaymentInputSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const booking = await getBookingById(input.bookingId);
    if (!booking) {
      throw new TRPCError3({
        code: "NOT_FOUND",
        message: "Booking not found"
      });
    }
    const totalPrice = booking.totalPrice ?? 0;
    const alreadyPaid = await getBookingTotalPaid(input.bookingId);
    const remainingAfterPayment = totalPrice - alreadyPaid - input.amount;
    const paymentType = remainingAfterPayment > 0 ? "deposit" : "full";
    await createPayment({
      bookingId: input.bookingId,
      type: paymentType,
      amount: input.amount,
      currency: input.currency,
      status: "completed",
      paymentMethod: input.paymentMethod,
      notes: input.notes,
      paidAt: /* @__PURE__ */ new Date()
    });
    await createFinancialRecord({
      bookingId: input.bookingId,
      type: "revenue",
      category: "manual_payment",
      amount: input.amount,
      currency: input.currency,
      description: `Manual ${input.paymentMethod} payment`,
      paymentMethod: input.paymentMethod,
      paymentDate: /* @__PURE__ */ new Date(),
      notes: input.notes
    });
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "payment",
      resourceId: input.bookingId,
      newValue: JSON.stringify({
        type: paymentType,
        amount: input.amount,
        paymentMethod: input.paymentMethod,
        currency: input.currency
      })
    });
    return { success: true, paymentType };
  })
});

// server/routes/tour.ts
import { z as z12 } from "zod";
init_db();
function generateSlug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function resolveTourCreateSlug(name, suppliedSlug) {
  const result = tourAndPackageSlugSchema.safeParse(
    suppliedSlug || generateSlug(name)
  );
  if (!result.success) {
    throw new TRPCError3({
      code: "BAD_REQUEST",
      message: result.error.issues[0]?.message ?? "Invalid tour slug",
      cause: result.error
    });
  }
  return result.data;
}
var tourRouter = router({
  list: securePublicProcedure.query(async () => {
    return await getAllActiveTours();
  }),
  getBySlug: securePublicProcedure.input(z12.object({ slug: z12.string() })).query(async ({ input }) => {
    return await getTourBySlug(input.slug) ?? null;
  }),
  listAll: secureProtectedProcedure.query(async () => {
    return await getAllTours();
  }),
  listAllPaginated: secureProtectedProcedure.input(paginationInput).query(async ({ input }) => {
    const { page, pageSize } = input;
    const { items, total } = await getAllToursPaginated(page, pageSize);
    return {
      items,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  }),
  create: secureProtectedProcedure.input(tourInputSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const slug = resolveTourCreateSlug(input.name, input.slug);
    await createTour({
      ...input,
      slug,
      isKosher: input.isKosher ? 1 : 0,
      isPrivate: input.isPrivate ? 1 : 0,
      isShabbatOk: input.isShabbatOk ? 1 : 0,
      isActive: input.isActive ? 1 : 0
    });
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "tour",
      newValue: JSON.stringify({ name: input.name })
    });
    return { success: true, message: "Tour created successfully" };
  }),
  update: secureProtectedProcedure.input(
    z12.object({
      id: z12.number(),
      data: tourInputSchema.partial()
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const updateData = {};
    const fields = [
      "name",
      "nameHe",
      "slug",
      "description",
      "descriptionHe",
      "duration",
      "difficulty",
      "price",
      "groupMinSize",
      "groupMaxSize",
      "imageUrl",
      "highlights",
      "highlightsHe",
      "includedItems",
      "itinerary",
      "sortOrder"
    ];
    for (const field of fields) {
      if (input.data[field] !== void 0)
        updateData[field] = input.data[field];
    }
    if (input.data.isKosher !== void 0)
      updateData.isKosher = input.data.isKosher ? 1 : 0;
    if (input.data.isPrivate !== void 0)
      updateData.isPrivate = input.data.isPrivate ? 1 : 0;
    if (input.data.isShabbatOk !== void 0)
      updateData.isShabbatOk = input.data.isShabbatOk ? 1 : 0;
    if (input.data.isActive !== void 0)
      updateData.isActive = input.data.isActive ? 1 : 0;
    await updateTour(input.id, updateData);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "tour",
      resourceId: input.id,
      newValue: JSON.stringify(input.data)
    });
    return { success: true };
  }),
  delete: secureProtectedProcedure.input(z12.object({ id: z12.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await deleteTour(input.id);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "tour",
      resourceId: input.id
    });
    return { success: true };
  })
});

// server/routes/blog.ts
import { z as z13 } from "zod";
init_db();

// server/aiContentGenerator.ts
import Anthropic from "@anthropic-ai/sdk";
var _client = null;
function getClient() {
  if (!_client) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error(
        "ANTHROPIC_API_KEY environment variable is required for AI content generation"
      );
    }
    _client = new Anthropic({ apiKey });
  }
  return _client;
}
function buildSystemPrompt(tourData) {
  const tourList = tourData.length > 0 ? tourData.map(
    (t2) => `- ${t2.name} (${t2.nameHe}): ${t2.duration}, ${t2.price}THB \u2014 /tours/${t2.slug}`
  ).join("\n") : "No tour data available.";
  return `You are a content writer for WIRO 4x4, a kosher off-road tour company in Chiang Mai, Northern Thailand.

Brand voice: adventurous yet professional, warm and welcoming to Israeli travelers. You are experts in Northern Thailand, kosher dining, and off-road 4x4 adventures.

Available tours:
${tourList}

Writing rules:
- Write content in Markdown format (use ##, ###, -, **, etc.)
- Include internal links to tour pages using /tours/<slug> format
- Optimize for SEO: use the topic keywords naturally in headings and first paragraph
- Be specific with local knowledge (place names, Thai words, practical tips)
- Hebrew content must be natural Hebrew, NOT machine-translated

You MUST respond with a valid JSON object containing these exact fields:
- title: English title (SEO-optimized)
- titleHe: Hebrew title
- slug: URL-friendly slug (lowercase, hyphens)
- excerpt: 1-2 sentence English summary for preview cards
- excerptHe: Hebrew summary
- content: Full English article in Markdown
- contentHe: Full Hebrew article in Markdown
- category: One of: "Travel Tips", "Food & Kosher", "Culture", "Adventure", "Guides"
- tags: Comma-separated lowercase tags

Respond ONLY with the JSON object, no other text.`;
}
async function generateBlogDraft(options) {
  const client = getClient();
  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 4096,
    system: buildSystemPrompt(options.tourData),
    messages: [
      {
        role: "user",
        content: `Write a ${options.length}-word ${options.tone} blog article about: "${options.topic}"`
      }
    ]
  });
  const text2 = response.content[0]?.type === "text" ? response.content[0].text : "";
  try {
    const parsed = JSON.parse(text2);
    return {
      title: parsed.title || options.topic,
      titleHe: parsed.titleHe || "",
      slug: parsed.slug || options.topic.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      excerpt: parsed.excerpt || "",
      excerptHe: parsed.excerptHe || "",
      content: parsed.content || "",
      contentHe: parsed.contentHe || "",
      category: parsed.category || "Travel Tips",
      tags: parsed.tags || ""
    };
  } catch {
    return {
      title: options.topic,
      titleHe: "",
      slug: options.topic.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      excerpt: text2.slice(0, 200),
      excerptHe: "",
      content: text2,
      contentHe: "",
      category: "Travel Tips",
      tags: ""
    };
  }
}

// server/imageOptimizer.ts
var sharpModule = null;
async function getSharp() {
  if (sharpModule) return sharpModule;
  try {
    sharpModule = (await import("sharp")).default;
    return sharpModule;
  } catch {
    console.warn(
      "[imageOptimizer] sharp not available, returning images unoptimized"
    );
    return null;
  }
}
async function optimizeUploadedImage(inputBuffer, options = {}) {
  const {
    maxWidth = 1920,
    maxHeight = 1080,
    quality = 80,
    format = "webp"
  } = options;
  const originalSize = inputBuffer.length;
  const sharp = await getSharp();
  if (!sharp) {
    return {
      buffer: inputBuffer,
      contentType: "image/jpeg",
      extension: "jpg",
      originalSize,
      optimizedSize: originalSize
    };
  }
  try {
    let pipeline = sharp(inputBuffer).resize(maxWidth, maxHeight, {
      fit: "inside",
      withoutEnlargement: true
    });
    let contentType;
    let extension;
    if (format === "webp") {
      pipeline = pipeline.webp({ quality });
      contentType = "image/webp";
      extension = "webp";
    } else {
      pipeline = pipeline.jpeg({ quality, progressive: true });
      contentType = "image/jpeg";
      extension = "jpg";
    }
    const buffer = await pipeline.toBuffer();
    return {
      buffer,
      contentType,
      extension,
      originalSize,
      optimizedSize: buffer.length
    };
  } catch (err) {
    console.error(
      "[imageOptimizer] Failed to optimize, returning original:",
      err
    );
    return {
      buffer: inputBuffer,
      contentType: "image/jpeg",
      extension: "jpg",
      originalSize,
      optimizedSize: originalSize
    };
  }
}

// server/routes/blog.ts
var blogRouter = router({
  list: securePublicProcedure.query(async () => {
    return await getAllPublishedBlogPosts();
  }),
  getBySlug: securePublicProcedure.input(z13.object({ slug: z13.string() })).query(async ({ input }) => {
    return await getPublishedBlogPostBySlug(input.slug);
  }),
  listAll: secureProtectedProcedure.query(async () => {
    return await getAllBlogPosts();
  }),
  listAllPaginated: secureProtectedProcedure.input(paginationInput).query(async ({ input }) => {
    const { page, pageSize } = input;
    const { items, total } = await getAllBlogPostsPaginated(page, pageSize);
    return {
      items,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  }),
  create: secureProtectedProcedure.input(blogPostInputSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const { scheduledAt, ...rest } = input;
    let publishedAt;
    if (input.isPublished) {
      publishedAt = scheduledAt ? new Date(scheduledAt) : /* @__PURE__ */ new Date();
    }
    await createBlogPost({
      ...rest,
      isPublished: input.isPublished ? 1 : 0,
      publishedAt
    });
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "blog",
      newValue: JSON.stringify({ title: input.title, slug: input.slug })
    });
    return { success: true, message: "Blog post created successfully" };
  }),
  update: secureProtectedProcedure.input(
    z13.object({
      id: z13.number(),
      data: blogPostInputSchema.partial()
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const updateData = {};
    const fields = [
      "title",
      "titleHe",
      "slug",
      "excerpt",
      "excerptHe",
      "content",
      "contentHe",
      "coverImage",
      "category",
      "tags",
      "author"
    ];
    for (const field of fields) {
      if (input.data[field] !== void 0)
        updateData[field] = input.data[field];
    }
    if (input.data.isPublished !== void 0) {
      updateData.isPublished = input.data.isPublished ? 1 : 0;
      if (input.data.isPublished) {
        updateData.publishedAt = input.data.scheduledAt ? new Date(input.data.scheduledAt) : /* @__PURE__ */ new Date();
      }
    } else if (input.data.scheduledAt !== void 0) {
      updateData.publishedAt = new Date(input.data.scheduledAt);
    }
    await updateBlogPost(input.id, updateData);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "blog",
      resourceId: input.id,
      newValue: JSON.stringify(input.data)
    });
    return { success: true };
  }),
  delete: secureProtectedProcedure.input(z13.object({ id: z13.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await deleteBlogPost(input.id);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "blog",
      resourceId: input.id
    });
    return { success: true };
  }),
  uploadImage: secureProtectedProcedure.input(
    z13.object({
      fileName: z13.string().min(1),
      fileData: z13.string().min(1),
      // base64
      contentType: z13.string().default("image/jpeg")
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const rawBuffer = Buffer.from(input.fileData, "base64");
    const {
      buffer,
      contentType: optimizedType,
      extension
    } = await optimizeUploadedImage(rawBuffer, {
      maxWidth: 1920,
      maxHeight: 1080,
      quality: 80
    });
    const baseName = input.fileName.replace(/\.[^.]+$/, "");
    const key = `blog/${Date.now()}-${baseName}.${extension}`;
    const { url } = await storagePut(key, buffer, optimizedType);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "upload_image",
      resourceType: "blog",
      newValue: JSON.stringify({ fileName: input.fileName, url })
    });
    return { url };
  }),
  generateDraft: secureProtectedProcedure.input(
    z13.object({
      topic: z13.string().min(1),
      tone: z13.enum(["informative", "adventurous", "practical"]).default("informative"),
      length: z13.number().min(300).max(3e3).default(1e3)
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const tours2 = await getAllActiveTours();
    const tourData = tours2.map((t2) => ({
      name: t2.name,
      nameHe: t2.nameHe,
      slug: t2.slug,
      description: t2.description,
      price: t2.price,
      duration: t2.duration
    }));
    const draft = await generateBlogDraft({ ...input, tourData });
    await logAdminAction({
      userId: ctx.user?.id,
      action: "generate_draft",
      resourceType: "blog",
      newValue: JSON.stringify({ topic: input.topic })
    });
    return draft;
  })
});

// server/routes/newsletter.ts
import { z as z14 } from "zod";
init_db();
var newsletterRouter = router({
  subscribe: securePublicProcedure.input(
    z14.object({
      email: z14.string().email(),
      name: z14.string().optional(),
      language: z14.string().default("en")
    })
  ).mutation(async ({ input, ctx }) => {
    const ip = ctx.req.headers["x-forwarded-for"] || ctx.req.headers["x-real-ip"] || "unknown";
    const { allowed } = checkRateLimit(`newsletter:${ip}`, 5, 6e4);
    if (!allowed) {
      throw new TRPCError3({
        code: "TOO_MANY_REQUESTS",
        message: "Too many requests. Please try again later."
      });
    }
    const existing = await getSubscriberByEmail(input.email);
    if (existing) {
      return { success: true, message: "Already subscribed" };
    }
    await createSubscriber(input);
    dispatchN8nEventInBackground("newsletter.subscribed", {
      subscriber: input,
      request: {
        referrer: ctx.req.headers.referer ?? ctx.req.headers.referrer ?? null,
        acceptLanguage: ctx.req.headers["accept-language"] ?? null
      }
    });
    return { success: true, message: "Successfully subscribed!" };
  }),
  unsubscribe: securePublicProcedure.input(z14.object({ email: z14.string().email() })).mutation(async ({ input }) => {
    await deactivateSubscriber(input.email);
    return { success: true, message: "Unsubscribed successfully" };
  }),
  list: secureProtectedProcedure.query(async () => {
    return await getAllSubscribers();
  }),
  send: secureProtectedProcedure.input(
    z14.object({
      blogPostId: z14.number(),
      subject: z14.string().optional()
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const subscribers2 = await getAllActiveSubscribers();
    if (subscribers2.length === 0) {
      return { success: true, sent: 0, message: "No active subscribers" };
    }
    const sent = await sendNewsletterEmail(
      input.blogPostId,
      subscribers2,
      input.subject
    );
    await logAdminAction({
      userId: ctx.user?.id,
      action: "send_newsletter",
      resourceType: "newsletter",
      newValue: JSON.stringify({
        blogPostId: input.blogPostId,
        recipientCount: sent
      })
    });
    dispatchN8nEventInBackground("newsletter.sent", {
      blogPostId: input.blogPostId,
      subject: input.subject ?? null,
      recipientCount: sent,
      sentBy: ctx.user?.email ?? null
    });
    return { success: true, sent, message: `Sent to ${sent} subscribers` };
  })
});

// server/routes/health.ts
import { sql as sql22 } from "drizzle-orm";
init_db();
var healthRouter = router({
  readiness: securePublicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      throw new TRPCError3({
        code: "INTERNAL_SERVER_ERROR",
        message: "Database not available"
      });
    }
    try {
      await db.select({ val: sql22`1` }).from(sql22`dual`);
      return { status: "ready", database: "connected" };
    } catch (err) {
      captureException(err);
      throw new TRPCError3({
        code: "INTERNAL_SERVER_ERROR",
        message: "Database check failed"
      });
    }
  }),
  liveness: securePublicProcedure.query(() => {
    return { status: "alive", timestamp: (/* @__PURE__ */ new Date()).toISOString() };
  })
});

// server/routes/crm.ts
import { z as z15 } from "zod";
init_db();
var crmRouter = router({
  listCustomers: secureManagerProcedure.input(paginationInput).query(async ({ input }) => {
    const { page, pageSize } = input;
    const { items, total } = await getAllCustomersPaginated(page, pageSize);
    return {
      items,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  }),
  getCustomer: secureManagerProcedure.input(z15.object({ id: z15.number() })).query(async ({ input }) => {
    const customer = await getCustomerById(input.id);
    if (!customer) return null;
    const activities = await getActivitiesByCustomerId(input.id);
    const timeline = await getCustomerTimeline(
      customer.email ?? void 0,
      customer.phone ?? void 0
    );
    return { customer, activities, timeline };
  }),
  createCustomer: secureManagerProcedure.input(customerInputSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await createCustomer(input);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "customer",
      newValue: JSON.stringify(input)
    });
    return { success: true };
  }),
  updateCustomer: secureManagerProcedure.input(z15.object({ id: z15.number(), data: customerInputSchema.partial() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await updateCustomer(input.id, input.data);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "customer",
      resourceId: input.id,
      newValue: JSON.stringify(input.data)
    });
    return { success: true };
  }),
  deleteCustomer: secureOwnerProcedure.input(z15.object({ id: z15.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await deleteCustomer(input.id);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "customer",
      resourceId: input.id
    });
    return { success: true };
  }),
  addActivity: secureAgentProcedure.input(customerActivityInputSchema).mutation(async ({ input, ctx }) => {
    await createCustomerActivity({
      ...input,
      createdBy: ctx.user?.name ?? ctx.user?.email ?? "unknown"
    });
    await updateCustomer(input.customerId, { lastContactAt: /* @__PURE__ */ new Date() });
    return { success: true };
  }),
  completeActivity: secureAgentProcedure.input(z15.object({ id: z15.number() })).mutation(async ({ input }) => {
    await completeActivity(input.id);
    return { success: true };
  }),
  getPipelineStats: secureManagerProcedure.query(async () => {
    return await getCustomerPipelineStats();
  }),
  movePipeline: secureManagerProcedure.input(
    z15.object({
      customerId: z15.number(),
      stage: z15.enum(["prospect", "active", "completed", "vip", "inactive"])
    })
  ).mutation(async ({ input, ctx }) => {
    await updateCustomer(input.customerId, { stage: input.stage });
    await createCustomerActivity({
      customerId: input.customerId,
      type: "status_change",
      content: `Stage changed to ${input.stage}`,
      createdBy: ctx.user?.name ?? "unknown"
    });
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "customer",
      resourceId: input.customerId,
      newValue: JSON.stringify({ stage: input.stage })
    });
    return { success: true };
  })
});

// server/routes/admin.ts
import { z as z16 } from "zod";
init_db();
var adminRouter = router({
  listUsers: secureOwnerProcedure.query(async () => {
    return await getAllAdminUsers();
  }),
  updateUserRole: secureOwnerProcedure.input(updateUserRoleSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    if (input.userId === ctx.user?.id) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "Cannot change your own role"
      });
    }
    await updateUserRole(input.userId, input.role);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "user",
      resourceId: input.userId,
      newValue: JSON.stringify({ role: input.role })
    });
    return { success: true };
  }),
  removeUser: secureOwnerProcedure.input(z16.object({ userId: z16.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    if (input.userId === ctx.user?.id) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "Cannot remove your own admin access"
      });
    }
    await removeAdminAccess(input.userId);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "user",
      resourceId: input.userId
    });
    return { success: true };
  })
});

// server/routes/settings.ts
import { z as z17 } from "zod";
init_db();
var settingsRouter = router({
  getAll: secureProtectedProcedure.query(async () => {
    const rows = await getAllSettings();
    const map = {};
    for (const row of rows) {
      map[row.key] = row.value;
    }
    return map;
  }),
  get: secureProtectedProcedure.input(z17.object({ key: z17.string() })).query(async ({ input }) => {
    return getSetting(input.key);
  }),
  update: secureProtectedProcedure.input(settingsUpdateSchema).mutation(async ({ ctx, input }) => {
    checkAdminRateLimit(ctx);
    await upsertSetting(input.key, input.value);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update_setting",
      resourceType: "settings",
      newValue: JSON.stringify({ key: input.key, value: input.value })
    });
    return { success: true };
  })
});

// server/routes/dashboard.ts
import { sql as sql23, eq as eq30, and as and18, gte as gte10, lte as lte7, count as count3, sum as sum2 } from "drizzle-orm";
init_db();
init_db();
init_schema();
var dashboardRouter = router({
  stats: secureProtectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      return {
        bookingsByDay: [],
        revenueByDay: [],
        leadConversion: { total: 0, converted: 0, rate: 0 },
        postTourReviews: {
          windowStart: "",
          windowEnd: "",
          volume: 0,
          completedTours: 0,
          reviewed: 0,
          completionRate: 0,
          lowRatingExceptions: 0
        },
        upcomingTours: [],
        pendingBookings: 0,
        newLeads: 0
      };
    }
    const now = /* @__PURE__ */ new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1e3);
    const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1e3);
    const bookingsByDay = await db.select({
      date: sql23`DATE(${bookings.createdAt})`.as("date"),
      count: count3().as("count")
    }).from(bookings).where(gte10(bookings.createdAt, thirtyDaysAgo)).groupBy(sql23`DATE(${bookings.createdAt})`).orderBy(sql23`DATE(${bookings.createdAt})`);
    const revenueByDay = await db.select({
      date: sql23`DATE(${financialRecords.createdAt})`.as("date"),
      total: sum2(financialRecords.amount).as("total")
    }).from(financialRecords).where(
      and18(
        eq30(financialRecords.type, "revenue"),
        gte10(financialRecords.createdAt, thirtyDaysAgo)
      )
    ).groupBy(sql23`DATE(${financialRecords.createdAt})`).orderBy(sql23`DATE(${financialRecords.createdAt})`);
    const [leadStats] = await db.select({
      total: count3().as("total"),
      converted: sql23`SUM(CASE WHEN ${leads.status} = 'converted' THEN 1 ELSE 0 END)`.as(
        "converted"
      )
    }).from(leads);
    const upcomingTours = await db.select().from(bookings).where(
      and18(
        gte10(bookings.arrivalDate, sql23`CURDATE()`),
        lte7(bookings.arrivalDate, sevenDaysFromNow),
        sql23`${bookings.status} IN ('confirmed', 'in_progress')`
      )
    ).orderBy(bookings.arrivalDate).limit(10);
    const [pendingCount] = await db.select({ count: count3().as("count") }).from(bookings).where(eq30(bookings.status, "pending"));
    const [newLeadsCount] = await db.select({ count: count3().as("count") }).from(leads).where(eq30(leads.status, "new"));
    const postTourReviews = await getWeeklyPostTourReviewMetrics();
    return {
      bookingsByDay: bookingsByDay.map((r) => ({
        date: r.date,
        count: Number(r.count)
      })),
      revenueByDay: revenueByDay.map((r) => ({
        date: r.date,
        total: Number(r.total) || 0
      })),
      leadConversion: {
        total: Number(leadStats?.total) || 0,
        converted: Number(leadStats?.converted) || 0,
        rate: leadStats?.total && Number(leadStats.total) > 0 ? Math.round(
          Number(leadStats.converted) / Number(leadStats.total) * 100
        ) : 0
      },
      postTourReviews,
      upcomingTours,
      pendingBookings: Number(pendingCount?.count) || 0,
      newLeads: Number(newLeadsCount?.count) || 0
    };
  }),
  badgeCounts: secureProtectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      return {
        crm: 0,
        bookings: 0,
        calendar: 0,
        leads: 0,
        reviews: 0,
        blog: 0
      };
    }
    const now = /* @__PURE__ */ new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1e3);
    const tomorrow = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1e3);
    const [pendingBookings] = await db.select({ count: count3() }).from(bookings).where(eq30(bookings.status, "pending"));
    const [newLeads] = await db.select({ count: count3() }).from(leads).where(eq30(leads.status, "new"));
    const [pendingReviews] = await db.select({ count: count3() }).from(reviews).where(eq30(reviews.isApproved, 0));
    const [draftPosts] = await db.select({ count: count3() }).from(blogPosts).where(eq30(blogPosts.isPublished, 0));
    const [newCustomers] = await db.select({ count: count3() }).from(customers).where(gte10(customers.createdAt, weekAgo));
    const [todayTours] = await db.select({ count: count3() }).from(bookings).where(
      and18(
        gte10(bookings.arrivalDate, sql23`CURDATE()`),
        lte7(bookings.arrivalDate, tomorrow),
        sql23`${bookings.status} IN ('confirmed', 'in_progress')`
      )
    );
    return {
      crm: Number(newCustomers?.count) || 0,
      bookings: Number(pendingBookings?.count) || 0,
      calendar: Number(todayTours?.count) || 0,
      leads: Number(newLeads?.count) || 0,
      reviews: Number(pendingReviews?.count) || 0,
      blog: Number(draftPosts?.count) || 0
    };
  })
});

// server/routes/stats.ts
init_db();
import { formatDistanceToNow } from "date-fns";
var statsRouter = router({
  public: securePublicProcedure.query(async () => {
    return await getPublicStats();
  }),
  recentBookings: securePublicProcedure.query(async () => {
    const rows = await getRecentBookings(5);
    return rows.map((r) => ({
      firstName: r.firstName,
      tourName: r.tourName,
      timeAgo: formatDistanceToNow(new Date(r.createdAt), { addSuffix: true })
    }));
  })
});

// server/routes/bookingDraft.ts
import { z as z18 } from "zod";
import crypto2 from "crypto";
init_db();

// server/abandonedBookingEmail.ts
import { Resend as Resend4 } from "resend";
var _resend6 = null;
function getResend6() {
  if (!_resend6 && process.env.RESEND_API_KEY) {
    _resend6 = new Resend4(process.env.RESEND_API_KEY);
  }
  return _resend6;
}
var SITE_URL2 = process.env.SITE_URL || "https://www.wiro4x4indochina.com";
async function sendBookingRecoveryEmail(email, name, resumeToken) {
  const resend = getResend6();
  if (!resend) {
    console.warn(
      "[AbandonedBooking] Resend API key not configured, skipping email"
    );
    return false;
  }
  const resumeLink = `${SITE_URL2}/book?token=${resumeToken}`;
  try {
    const { error } = await resend.emails.send({
      from: "WIRO 4x4 <updates@wiro4x4indochina.com>",
      to: email,
      subject: "Complete your WIRO 4x4 booking",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <p>Hi ${name || "there"},</p>
          <p>You started booking a tour with us but didn't finish. Your details are saved!</p>
          <p style="text-align: center; margin: 24px 0;">
            <a href="${resumeLink}" style="background:#D4AF37;color:#1C1C1C;padding:12px 24px;text-decoration:none;border-radius:99px;font-weight:bold;display:inline-block;">
              Continue Booking
            </a>
          </p>
          <p>Or reply to this email if you have any questions.</p>
          <p>\u2014 WIRO 4x4 Team</p>
        </div>
      `
    });
    if (error) {
      console.error("[AbandonedBooking] Failed to send recovery email:", error);
      captureException(error);
      return false;
    }
    console.log("[AbandonedBooking] Recovery email sent to", email);
    return true;
  } catch (error) {
    console.error("[AbandonedBooking] Error sending recovery email:", error);
    captureException(error);
    return false;
  }
}

// server/routes/bookingDraft.ts
var bookingDraftRouter = router({
  save: securePublicProcedure.input(bookingDraftInputSchema).mutation(async ({ input, ctx }) => {
    const ip = ctx.req.headers["x-forwarded-for"] || ctx.req.headers["x-real-ip"] || "unknown";
    const { allowed } = checkRateLimit(`bookingDraft:${ip}`, 10, 6e4);
    if (!allowed) {
      throw new TRPCError3({
        code: "TOO_MANY_REQUESTS",
        message: "Too many draft save requests. Please try again in a minute."
      });
    }
    const resumeToken = crypto2.randomBytes(32).toString("hex");
    const id = await createBookingDraft({
      ...input,
      resumeToken
    });
    return { id, resumeToken };
  }),
  getByToken: securePublicProcedure.input(z18.object({ token: z18.string().min(1) })).query(async ({ input }) => {
    const draft = await getBookingDraftByToken(input.token);
    if (!draft || draft.status !== "active") return null;
    return draft;
  }),
  listActive: secureProtectedProcedure.query(async () => {
    return await listActiveBookingDrafts();
  }),
  updateStatus: secureProtectedProcedure.input(
    z18.object({
      id: z18.number(),
      status: z18.enum(["active", "converted", "expired"]),
      convertedToBookingId: z18.number().optional()
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await updateBookingDraftStatus(
      input.id,
      input.status,
      input.convertedToBookingId
    );
    return { success: true };
  }),
  sendRecoveryEmail: secureProtectedProcedure.input(z18.object({ draftId: z18.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const drafts = await listActiveBookingDrafts();
    const draft = drafts.find((d) => d.id === input.draftId);
    if (!draft?.contactEmail) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "No email for this draft"
      });
    }
    const sent = await sendBookingRecoveryEmail(
      draft.contactEmail,
      draft.contactName || "",
      draft.resumeToken
    );
    return { sent };
  })
});

// server/routes/analytics.ts
init_db();
init_schema();
init_analytics();
import { count as count4, gte as gte11 } from "drizzle-orm";
var analyticsRouter = router({
  /** Existing booking funnel (30 days). */
  funnelData: secureProtectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) return { steps: [], conversionRate: 0 };
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1e3);
    const [completedResult] = await db.select({ count: count4() }).from(bookings).where(gte11(bookings.createdAt, thirtyDaysAgo));
    const [draftsResult] = await db.select({ count: count4() }).from(bookingDrafts).where(gte11(bookingDrafts.createdAt, thirtyDaysAgo));
    const completed = completedResult?.count ?? 0;
    const abandoned = draftsResult?.count ?? 0;
    const started = completed + abandoned;
    return {
      steps: [
        {
          name: "Bookings Started",
          nameHe: "\u05D4\u05D6\u05DE\u05E0\u05D5\u05EA \u05D4\u05EA\u05D7\u05D9\u05DC\u05D5",
          count: started
        },
        {
          name: "Completed",
          nameHe: "\u05D4\u05D5\u05E9\u05DC\u05DE\u05D5",
          count: completed
        },
        {
          name: "Abandoned",
          nameHe: "\u05E0\u05E0\u05D8\u05E9\u05D5",
          count: abandoned
        }
      ],
      conversionRate: started > 0 ? Math.round(completed / started * 100) : 0
    };
  }),
  /** KPI overview for the analytics dashboard. */
  overview: secureProtectedProcedure.query(async () => {
    return await getAnalyticsOverview();
  }),
  /** Revenue grouped by month (last 12 months). */
  revenueByMonth: secureProtectedProcedure.query(async () => {
    return await getRevenueByMonth();
  }),
  /** Booking count by month (last 12 months). */
  bookingsByMonth: secureProtectedProcedure.query(async () => {
    return await getBookingsByMonth();
  }),
  /** Lead funnel: count of leads in each status. */
  leadFunnel: secureProtectedProcedure.query(async () => {
    return await getLeadFunnel();
  }),
  /** Lead source attribution, outcomes, estimated value, and losses. */
  attribution: secureProtectedProcedure.query(async () => {
    return await getAttributionAnalytics();
  }),
  /** Most booked tours with revenue. */
  topTours: secureProtectedProcedure.query(async () => {
    return await getTopTours();
  }),
  /** Last 10 bookings + leads combined, sorted by date. */
  recentActivity: secureProtectedProcedure.query(async () => {
    return await getRecentActivity();
  })
});

// server/routes/package.ts
import { z as z19 } from "zod";
init_db();

// shared/pricing.ts
var PACKAGE_DISCOUNTS = {
  2: 0.1,
  3: 0.15,
  4: 0.2,
  5: 0.25
};
function calculatePackageDiscount(tourCount, tourTotal, overridePercent) {
  const decimalDiscount = overridePercent != null ? overridePercent / 100 : PACKAGE_DISCOUNTS[tourCount] ?? 0;
  const discountPercent = Math.round(decimalDiscount * 100);
  const savings = Math.round(tourTotal * decimalDiscount);
  const discountedPrice = tourTotal - savings;
  return { discountedPrice, savings, discountPercent };
}

// server/routes/package.ts
function generateSlug2(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function resolvePackageCreateSlug(name, suppliedSlug) {
  const result = tourAndPackageSlugSchema.safeParse(
    suppliedSlug || generateSlug2(name)
  );
  if (!result.success) {
    throw new TRPCError3({
      code: "BAD_REQUEST",
      message: result.error.issues[0]?.message ?? "Invalid package slug",
      cause: result.error
    });
  }
  return result.data;
}
function resolvePackage(pkg, toursMap) {
  const tourSlugs = JSON.parse(pkg.tourSlugs);
  const resolvedTours = tourSlugs.map((slug) => toursMap.get(slug)).filter((t2) => t2 != null);
  const originalPrice = resolvedTours.reduce((sum3, t2) => sum3 + t2.price, 0);
  const { discountedPrice, savings, discountPercent } = calculatePackageDiscount(
    resolvedTours.length,
    originalPrice,
    pkg.discountPercent ?? void 0
  );
  return {
    ...pkg,
    tourSlugs,
    resolvedTours,
    originalPrice,
    discountedPrice,
    savings,
    discountPercent
  };
}
var packageRouter = router({
  /** Public: list published packages with resolved tour data + pricing */
  list: securePublicProcedure.query(async () => {
    const [packages, tours2] = await Promise.all([
      getPublishedTourPackages(),
      getAllActiveTours()
    ]);
    const toursMap = new Map(tours2.map((t2) => [t2.slug, t2]));
    return packages.map((pkg) => resolvePackage(pkg, toursMap));
  }),
  /** Public: single package by slug */
  getBySlug: securePublicProcedure.input(z19.object({ slug: z19.string() })).query(async ({ input }) => {
    const pkg = await getTourPackageBySlug(input.slug);
    if (!pkg) return void 0;
    const tours2 = await getAllActiveTours();
    const toursMap = new Map(tours2.map((t2) => [t2.slug, t2]));
    return resolvePackage(pkg, toursMap);
  }),
  /** Admin: list all packages including unpublished */
  listAll: secureProtectedProcedure.query(async () => {
    const [packages, tours2] = await Promise.all([
      getAllTourPackages(),
      getAllActiveTours()
    ]);
    const toursMap = new Map(tours2.map((t2) => [t2.slug, t2]));
    return packages.map((pkg) => resolvePackage(pkg, toursMap));
  }),
  /** Admin: create a package */
  create: secureProtectedProcedure.input(tourPackageInputSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const slug = resolvePackageCreateSlug(input.name, input.slug);
    await createTourPackage({
      name: input.name,
      nameHe: input.nameHe,
      slug,
      description: input.description ?? null,
      descriptionHe: input.descriptionHe ?? null,
      tourSlugs: JSON.stringify(input.tourSlugs),
      discountPercent: input.discountPercent ?? null,
      coverImage: input.coverImage ?? null,
      isPublished: input.isPublished ? 1 : 0
    });
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "tourPackage",
      newValue: JSON.stringify({ name: input.name })
    });
    return { success: true, message: "Package created successfully" };
  }),
  /** Admin: update a package */
  update: secureProtectedProcedure.input(
    z19.object({
      id: z19.number(),
      data: tourPackageInputSchema.partial()
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const updateData = {};
    const fields = [
      "name",
      "nameHe",
      "slug",
      "description",
      "descriptionHe",
      "coverImage"
    ];
    for (const field of fields) {
      if (input.data[field] !== void 0)
        updateData[field] = input.data[field];
    }
    if (input.data.tourSlugs !== void 0)
      updateData.tourSlugs = JSON.stringify(input.data.tourSlugs);
    if (input.data.discountPercent !== void 0)
      updateData.discountPercent = input.data.discountPercent;
    if (input.data.isPublished !== void 0)
      updateData.isPublished = input.data.isPublished ? 1 : 0;
    await updateTourPackage(input.id, updateData);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "tourPackage",
      resourceId: input.id,
      newValue: JSON.stringify(input.data)
    });
    return { success: true };
  }),
  /** Admin: delete a package */
  delete: secureProtectedProcedure.input(z19.object({ id: z19.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await deleteTourPackage(input.id);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "tourPackage",
      resourceId: input.id
    });
    return { success: true };
  })
});

// server/routes/accounting.ts
import { z as z20 } from "zod";
init_db();

// shared/accounting.ts
function generateInvoiceNumber(prefix, date2, sequence) {
  const yyyy = date2.getFullYear();
  const mm = String(date2.getMonth() + 1).padStart(2, "0");
  const seq = String(sequence).padStart(4, "0");
  return `${prefix}-${yyyy}${mm}-${seq}`;
}
function calculateDepreciation(purchaseCost, usefulLifeMonths, opts) {
  const monthlyAmount = Math.round(purchaseCost / usefulLifeMonths);
  const elapsed = opts?.monthsElapsed ?? 0;
  const depreciated = monthlyAmount * elapsed;
  const currentValue = Math.max(0, purchaseCost - depreciated);
  return {
    monthlyAmount,
    annualAmount: monthlyAmount * 12,
    currentValue
  };
}

// server/routes/accounting.ts
var INVOICE_PREFIX = {
  tax_invoice: "INV",
  receipt: "RCP",
  wht_certificate: "WHT"
};
var accountingRouter = router({
  // ── Invoices ────────────────────────────────────────────────
  createInvoice: secureProtectedProcedure.input(invoiceInputSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const prefix = INVOICE_PREFIX[input.type];
    const now = /* @__PURE__ */ new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const yearMonth = `${yyyy}${mm}`;
    const sequence = await getNextInvoiceSequence(prefix, yearMonth);
    const invoiceNumber = generateInvoiceNumber(prefix, now, sequence);
    await createInvoice({ ...input, invoiceNumber });
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "invoice",
      newValue: JSON.stringify({ ...input, invoiceNumber })
    });
    return { success: true, invoiceNumber };
  }),
  listInvoices: secureProtectedProcedure.input(paginationInput).query(async ({ input }) => {
    const { page, pageSize } = input;
    const { items, total } = await getAllInvoicesPaginated(page, pageSize);
    return {
      items,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  }),
  getInvoice: secureProtectedProcedure.input(z20.object({ id: z20.number() })).query(async ({ input }) => {
    return await getInvoiceById(input.id);
  }),
  updateInvoiceStatus: secureProtectedProcedure.input(
    z20.object({
      id: z20.number(),
      status: z20.enum(["unpaid", "paid", "partial", "cancelled"]),
      paymentDate: z20.string().optional(),
      paymentMethod: z20.string().optional()
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const paymentDate = input.paymentDate ? new Date(input.paymentDate) : void 0;
    await updateInvoiceStatus(
      input.id,
      input.status,
      paymentDate,
      input.paymentMethod
    );
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "invoice",
      resourceId: input.id,
      newValue: JSON.stringify(input)
    });
    return { success: true };
  }),
  // ── Journal Entries ─────────────────────────────────────────
  recordEntry: secureProtectedProcedure.input(accountingEntryInputSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const createdBy = ctx.user?.email ?? "system";
    await createAccountingEntry({ ...input, createdBy });
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "accounting_entry",
      newValue: JSON.stringify(input)
    });
    return { success: true };
  }),
  listEntries: secureProtectedProcedure.input(
    paginationInput.extend({
      accountCode: z20.string().optional(),
      startDate: z20.string().optional(),
      endDate: z20.string().optional()
    })
  ).query(async ({ input }) => {
    const { page, pageSize, accountCode, startDate, endDate } = input;
    const { items, total } = await getAccountingEntriesPaginated(
      page,
      pageSize,
      { accountCode, startDate, endDate }
    );
    return {
      items,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  }),
  trialBalance: secureProtectedProcedure.query(async () => {
    return await getTrialBalance();
  }),
  // ── Tax Filings ─────────────────────────────────────────────
  createFiling: secureProtectedProcedure.input(taxFilingInputSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await createTaxFiling(input);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "tax_filing",
      newValue: JSON.stringify(input)
    });
    return { success: true };
  }),
  listFilings: secureProtectedProcedure.input(paginationInput).query(async ({ input }) => {
    const { page, pageSize } = input;
    const { items, total } = await getAllTaxFilingsPaginated(page, pageSize);
    return {
      items,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  }),
  markFiled: secureProtectedProcedure.input(
    z20.object({
      id: z20.number(),
      status: z20.enum(["pending", "prepared", "filed", "late"])
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const filedAt = input.status === "filed" ? /* @__PURE__ */ new Date() : void 0;
    await updateTaxFilingStatus(input.id, input.status, filedAt);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "tax_filing",
      resourceId: input.id,
      newValue: JSON.stringify(input)
    });
    return { success: true };
  }),
  upcomingDeadlines: secureProtectedProcedure.query(async () => {
    return await getUpcomingFilings();
  })
});

// server/routes/inventory.ts
import { z as z21 } from "zod";
init_db();
var inventoryRouter = router({
  create: secureProtectedProcedure.input(inventoryInputSchema).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    let monthlyDepreciation;
    let currentValue;
    if (input.purchaseCost && input.usefulLifeMonths) {
      const dep = calculateDepreciation(
        input.purchaseCost,
        input.usefulLifeMonths
      );
      monthlyDepreciation = dep.monthlyAmount;
      currentValue = input.currentValue ?? dep.currentValue;
    }
    await createInventoryItem({
      ...input,
      monthlyDepreciation,
      currentValue
    });
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "inventory",
      newValue: JSON.stringify(input)
    });
    return { success: true };
  }),
  list: secureProtectedProcedure.input(paginationInput).query(async ({ input }) => {
    const { page, pageSize } = input;
    const { items, total } = await getAllInventoryPaginated(page, pageSize);
    return {
      items,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  }),
  get: secureProtectedProcedure.input(z21.object({ id: z21.number() })).query(async ({ input }) => {
    return await getInventoryById(input.id);
  }),
  update: secureProtectedProcedure.input(
    z21.object({
      id: z21.number(),
      data: inventoryInputSchema.partial()
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await updateInventoryItem(input.id, input.data);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "inventory",
      resourceId: input.id,
      newValue: JSON.stringify(input.data)
    });
    return { success: true };
  }),
  delete: secureProtectedProcedure.input(z21.object({ id: z21.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await deleteInventoryItem(input.id);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "inventory",
      resourceId: input.id
    });
    return { success: true };
  }),
  summary: secureProtectedProcedure.query(async () => {
    return await getInventorySummary();
  })
});

// server/estimateEmailService.ts
init_const();
import { Resend as Resend5 } from "resend";
var resendClient = null;
function getResendClient() {
  if (!resendClient && process.env.RESEND_API_KEY) {
    resendClient = new Resend5(process.env.RESEND_API_KEY);
  }
  return resendClient;
}
async function sendEstimateEmail({
  toEmail,
  estimateData
}) {
  const client = getResendClient();
  if (!client) {
    console.warn(
      "[Estimate Email] Resend API key not configured - skipping estimate email"
    );
    return;
  }
  const {
    selectedTours,
    adults,
    children,
    arrivalDate,
    departureDate,
    total,
    language
  } = estimateData;
  const isHebrew = language === "he";
  const tourList = selectedTours.map(
    (t2) => `  - ${isHebrew ? t2.nameHe : t2.nameEn} (\u0E3F${t2.basePrice.toLocaleString()})`
  ).join("\n");
  const services = [];
  if (estimateData.includesHotels)
    services.push(isHebrew ? "\u05DE\u05DC\u05D5\u05E0\u05D5\u05EA" : "Hotels");
  if (estimateData.includesFood)
    services.push(isHebrew ? "\u05D0\u05E8\u05D5\u05D7\u05D5\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA" : "Kosher Meals");
  if (estimateData.includesAttractions)
    services.push(
      isHebrew ? `${estimateData.attractionCount} \u05D0\u05D8\u05E8\u05E7\u05E6\u05D9\u05D5\u05EA` : `${estimateData.attractionCount} Attractions`
    );
  if (estimateData.needsShabbatHotel)
    services.push(isHebrew ? "\u05DE\u05DC\u05D5\u05DF \u05E9\u05D1\u05EA" : "Shabbat Hotel");
  const subject = isHebrew ? `\u05D4\u05E2\u05E8\u05DB\u05EA \u05DE\u05D7\u05D9\u05E8 \u05DC\u05D8\u05D9\u05D5\u05DC - WIRO 4x4` : `Your Trip Estimate - WIRO 4x4`;
  const htmlContent = `
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%); color: white; padding: 30px 20px; text-align: center; border-radius: 10px 10px 0 0; }
          .header h1 { margin: 0; font-size: 28px; }
          .content { background: #ffffff; padding: 30px 20px; border: 1px solid #e0e0e0; }
          .section { margin: 20px 0; }
          .section h2 { color: #2d5016; font-size: 18px; border-bottom: 2px solid #f5a623; padding-bottom: 5px; }
          .tour-list { background: #f8f9fa; padding: 15px; border-radius: 8px; font-family: monospace; white-space: pre-line; }
          .info-row { margin: 10px 0; }
          .info-label { font-weight: bold; color: #2d5016; }
          .total { background: #fff3cd; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0; border: 2px solid #f5a623; }
          .total-amount { font-size: 36px; font-weight: bold; color: #2d5016; }
          .footer { background: #f8f9fa; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; color: #666; font-size: 14px; }
          .cta { background: #4a7c2c; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 20px 0; font-weight: bold; }
          .note { background: #e8f5e9; padding: 15px; border-radius: 8px; margin: 20px 0; font-size: 13px; color: #555; border-left: 4px solid #4a7c2c; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>${isHebrew ? "\u{1F699} \u05D4\u05E2\u05E8\u05DB\u05EA \u05DE\u05D7\u05D9\u05E8 \u05DC\u05D8\u05D9\u05D5\u05DC \u05E9\u05DC\u05DA" : "\u{1F699} Your Trip Estimate"}</h1>
            <p>${isHebrew ? "WIRO 4x4 - \u05D4\u05E8\u05E4\u05EA\u05E7\u05D0\u05D5\u05EA \u05D0\u05D5\u05E4-\u05E8\u05D5\u05D3 \u05DB\u05E9\u05E8\u05D5\u05EA" : "WIRO 4x4 - Kosher Off-Road Adventures"}</p>
          </div>

          <div class="content">
            <div class="section">
              <h2>${isHebrew ? "\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E0\u05D1\u05D7\u05E8\u05D9\u05DD" : "Selected Tours"}</h2>
              <div class="tour-list">${tourList}</div>
            </div>

            <div class="section">
              <h2>${isHebrew ? "\u05E4\u05E8\u05D8\u05D9 \u05E7\u05D1\u05D5\u05E6\u05D4" : "Group Details"}</h2>
              <div class="info-row">
                <span class="info-label">${isHebrew ? "\u05DE\u05D1\u05D5\u05D2\u05E8\u05D9\u05DD" : "Adults"}:</span> ${adults}
              </div>
              <div class="info-row">
                <span class="info-label">${isHebrew ? "\u05D9\u05DC\u05D3\u05D9\u05DD" : "Children"}:</span> ${children.length} ${children.length > 0 ? `(${isHebrew ? "\u05D2\u05D9\u05DC\u05D0\u05D9\u05DD" : "ages"}: ${children.join(", ")})` : ""}
              </div>
            </div>

            <div class="section">
              <h2>${isHebrew ? "\u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD" : "Dates"}</h2>
              <div class="info-row">
                <span class="info-label">${isHebrew ? "\u05D4\u05D2\u05E2\u05D4" : "Arrival"}:</span> ${arrivalDate}
              </div>
              <div class="info-row">
                <span class="info-label">${isHebrew ? "\u05D9\u05E6\u05D9\u05D0\u05D4" : "Departure"}:</span> ${departureDate}
              </div>
            </div>

            ${services.length > 0 ? `
              <div class="section">
                <h2>${isHebrew ? "\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD \u05E0\u05D5\u05E1\u05E4\u05D9\u05DD" : "Additional Services"}</h2>
                <ul>
                  ${services.map((s) => `<li>${s}</li>`).join("")}
                </ul>
              </div>
            ` : ""}

            <div class="total">
              <div>${isHebrew ? "\u05E1\u05D4\u05F4\u05DB \u05DE\u05E9\u05D5\u05E2\u05E8" : "Estimated Total"}</div>
              <div class="total-amount">\u0E3F${total.toLocaleString()}</div>
            </div>

            <div style="text-align: center;">
              <a href="https://wa.me/66816401397?text=${encodeURIComponent(
    isHebrew ? `\u05E9\u05DC\u05D5\u05DD! \u05E7\u05D9\u05D1\u05DC\u05EA\u05D9 \u05D0\u05EA \u05D4\u05E2\u05E8\u05DB\u05EA \u05D4\u05DE\u05D7\u05D9\u05E8 \u05DC-${total.toLocaleString()} \u05D1\u05D0\u05D8. \u05D0\u05E9\u05DE\u05D7 \u05DC\u05E4\u05E8\u05D8\u05D9\u05DD \u05E0\u05D5\u05E1\u05E4\u05D9\u05DD.` : `Hello! I received the estimate for \u0E3F${total.toLocaleString()}. I'd like more details.`
  )}" class="cta">
                ${isHebrew ? "\u{1F4F1} \u05E6\u05D5\u05E8 \u05E7\u05E9\u05E8 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4" : "\u{1F4F1} Contact Us on WhatsApp"}
              </a>
            </div>

            <div class="note">
              ${isHebrew ? "\u{1F4A1} \u05D4\u05D4\u05E2\u05E8\u05DB\u05D4 \u05EA\u05E7\u05E4\u05D4 \u05DC-7 \u05D9\u05DE\u05D9\u05DD. \u05DE\u05D7\u05D9\u05E8\u05D9\u05DD \u05E2\u05E9\u05D5\u05D9\u05D9\u05DD \u05DC\u05D4\u05E9\u05EA\u05E0\u05D5\u05EA \u05D1\u05D4\u05EA\u05D0\u05DD \u05DC\u05E2\u05D5\u05E0\u05D4 \u05D5\u05DC\u05D6\u05DE\u05D9\u05E0\u05D5\u05EA. \u05E6\u05E8\u05D5 \u05D0\u05D9\u05EA\u05E0\u05D5 \u05E7\u05E9\u05E8 \u05DC\u05E7\u05D1\u05DC\u05EA \u05D4\u05E6\u05E2\u05EA \u05DE\u05D7\u05D9\u05E8 \u05DE\u05D3\u05D5\u05D9\u05E7\u05EA." : "\u{1F4A1} This estimate is valid for 7 days. Prices may vary based on season and availability. Contact us for a detailed quote."}
            </div>
          </div>

          <div class="footer">
            <p><strong>WIRO 4x4 - Kosher Off-Road Adventures</strong></p>
            <p>${isHebrew ? "\u{1F4DE} \u05D8\u05DC\u05E4\u05D5\u05DF/\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4" : "\u{1F4DE} Phone/WhatsApp"}: +66 81 640 1397</p>
            <p>${isHebrew ? "\u{1F4E7} \u05D0\u05D9\u05DE\u05D9\u05D9\u05DC" : "\u{1F4E7} Email"}: ${COMPANY_SENDER_EMAIL}</p>
            <p style="margin-top: 15px; font-size: 12px;">
              ${isHebrew ? "\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9, \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3 | www.wiro4x4indochina.com" : "Chiang Mai, Thailand | www.wiro4x4indochina.com"}
            </p>
          </div>
        </div>
      </body>
    </html>
  `;
  try {
    await client.emails.send({
      from: `WIRO 4x4 <${COMPANY_SENDER_EMAIL}>`,
      to: toEmail,
      subject,
      html: htmlContent
    });
    console.log(`[Estimate Email] Sent estimate to ${toEmail} (${language})`);
  } catch (error) {
    console.error("[Estimate Email] Failed to send:", error);
    captureException(error);
    throw error;
  }
}

// server/routes/estimate.ts
var estimateRouter = router({
  sendEmail: securePublicProcedure.input(estimateEmailInputSchema).mutation(async ({ input, ctx }) => {
    const ip = ctx.req.headers["x-forwarded-for"] || ctx.req.headers["x-real-ip"] || "unknown";
    const { allowed } = checkRateLimit(`estimate-email:${ip}`, 3, 6e4);
    if (!allowed) {
      throw new TRPCError3({
        code: "TOO_MANY_REQUESTS",
        message: "Too many requests. Please try again later."
      });
    }
    await sendEstimateEmail({
      toEmail: input.email,
      estimateData: input
    });
    dispatchN8nEventInBackground("estimate.requested", {
      estimate: input,
      request: {
        referrer: ctx.req.headers.referer ?? ctx.req.headers.referrer ?? null,
        acceptLanguage: ctx.req.headers["accept-language"] ?? null
      }
    });
    return { success: true };
  })
});

// server/routes/abandoned.ts
import { z as z22 } from "zod";
init_db();
var abandonedRouter = router({
  /**
   * List abandoned leads: status='new', created >24h ago, recovery email not yet sent.
   * Optionally include already-emailed leads with `includeEmailed`.
   */
  list: secureProtectedProcedure.input(
    z22.object({
      includeEmailed: z22.boolean().optional()
    }).optional()
  ).query(async ({ input }) => {
    const leads2 = await getAbandonedLeads(24);
    if (input?.includeEmailed) {
      return leads2;
    }
    return leads2.filter((l) => !l.recoveryEmailSentAt);
  }),
  /**
   * Count of abandoned leads that haven't received a recovery email yet.
   */
  count: secureProtectedProcedure.query(async () => {
    const leads2 = await getAbandonedLeads(24);
    const unsent = leads2.filter((l) => !l.recoveryEmailSentAt);
    return { total: leads2.length, unsent: unsent.length };
  }),
  /**
   * Send a recovery email to a single lead (admin-triggered).
   */
  sendRecoveryEmail: secureProtectedProcedure.input(z22.object({ leadId: z22.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const leads2 = await getAbandonedLeads(24);
    const lead = leads2.find((l) => l.id === input.leadId);
    if (!lead) {
      const allLeads = await getAbandonedLeads(24 * 365);
      const foundLead = allLeads.find((l) => l.id === input.leadId);
      if (!foundLead) {
        return { success: false, message: "Lead not found or not abandoned" };
      }
      const sent2 = await sendAbandonedBookingEmail(foundLead);
      if (sent2) {
        await markRecoveryEmailSent(foundLead.id);
        await logAdminAction({
          userId: ctx.user?.id,
          action: "update",
          resourceType: "lead",
          resourceId: foundLead.id,
          newValue: JSON.stringify({ recoveryEmailSent: true })
        });
        dispatchN8nEventInBackground("abandoned.recovery_sent", {
          leadId: foundLead.id,
          email: foundLead.email,
          source: foundLead.source,
          sentBy: ctx.user?.email ?? null
        });
      }
      return {
        success: sent2,
        message: sent2 ? "Recovery email sent successfully" : "Failed to send recovery email"
      };
    }
    if (lead.recoveryEmailSentAt) {
      return {
        success: false,
        message: "Recovery email already sent to this lead"
      };
    }
    const sent = await sendAbandonedBookingEmail(lead);
    if (sent) {
      await markRecoveryEmailSent(lead.id);
      await logAdminAction({
        userId: ctx.user?.id,
        action: "update",
        resourceType: "lead",
        resourceId: lead.id,
        newValue: JSON.stringify({ recoveryEmailSent: true })
      });
      dispatchN8nEventInBackground("abandoned.recovery_sent", {
        leadId: lead.id,
        email: lead.email,
        source: lead.source,
        sentBy: ctx.user?.email ?? null
      });
    }
    return {
      success: sent,
      message: sent ? "Recovery email sent successfully" : "Failed to send recovery email"
    };
  }),
  /**
   * Send recovery emails to all unsent abandoned leads (max 10 per batch).
   */
  sendBatchRecovery: secureProtectedProcedure.mutation(async ({ ctx }) => {
    checkAdminRateLimit(ctx);
    const leads2 = await getAbandonedLeads(24);
    const unsent = leads2.filter((l) => !l.recoveryEmailSentAt && l.email);
    const batch = unsent.slice(0, 10);
    let sentCount = 0;
    let failedCount = 0;
    for (const lead of batch) {
      const sent = await sendAbandonedBookingEmail(lead);
      if (sent) {
        await markRecoveryEmailSent(lead.id);
        sentCount++;
      } else {
        failedCount++;
      }
    }
    dispatchN8nEventInBackground("abandoned.batch_recovery_sent", {
      attempted: batch.length,
      sent: sentCount,
      failed: failedCount,
      remaining: Math.max(0, unsent.length - batch.length),
      sentBy: ctx.user?.email ?? null,
      leadIds: batch.map((lead) => lead.id)
    });
    if (sentCount > 0) {
      await logAdminAction({
        userId: ctx.user?.id,
        action: "update",
        resourceType: "lead",
        newValue: JSON.stringify({
          batchRecoveryEmails: { sent: sentCount, failed: failedCount }
        })
      });
    }
    return {
      success: true,
      sent: sentCount,
      failed: failedCount,
      remaining: Math.max(0, unsent.length - batch.length)
    };
  })
});

// server/routes/availability.ts
import { z as z23 } from "zod";
init_db();
var availabilityRouter = router({
  /**
   * Public: Get availability for a tour for a given month.
   * Returns array of { date, available, isBlocked, notes }.
   * Dates without records are considered fully available (default 10 slots).
   */
  getByTour: securePublicProcedure.input(
    z23.object({
      tourId: z23.number(),
      year: z23.number().min(2024).max(2030),
      month: z23.number().min(1).max(12)
    })
  ).query(async ({ input }) => {
    const { tourId, year, month } = input;
    const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
    const lastDay = new Date(year, month, 0).getDate();
    const endDate = `${year}-${String(month).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;
    const records = await getTourAvailabilityByRange(
      tourId,
      startDate,
      endDate
    );
    const recordMap = new Map(records.map((r) => [r.date, r]));
    const tour = await getTourById(tourId);
    const defaultSlots = tour?.groupMaxSize ?? 10;
    const result = [];
    for (let day = 1; day <= lastDay; day++) {
      const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const record = recordMap.get(dateStr);
      if (record) {
        result.push({
          date: dateStr,
          available: record.isBlocked ? 0 : record.maxSlots - record.bookedSlots,
          isBlocked: record.isBlocked === 1,
          notes: record.notes,
          maxSlots: record.maxSlots,
          bookedSlots: record.bookedSlots
        });
      } else {
        result.push({
          date: dateStr,
          available: defaultSlots,
          isBlocked: false,
          notes: null,
          maxSlots: defaultSlots,
          bookedSlots: 0
        });
      }
    }
    return result;
  }),
  /**
   * Admin: Update availability for a specific tour+date.
   */
  update: secureProtectedProcedure.input(
    z23.object({
      tourId: z23.number(),
      date: z23.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      maxSlots: z23.number().min(0).max(100).optional(),
      isBlocked: z23.boolean().optional(),
      notes: z23.string().max(500).nullable().optional()
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const { tourId, date: date2, maxSlots, isBlocked, notes } = input;
    await upsertTourAvailability(tourId, date2, {
      maxSlots,
      isBlocked: isBlocked !== void 0 ? isBlocked ? 1 : 0 : void 0,
      notes
    });
    void logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "tourAvailability",
      resourceId: tourId,
      newValue: JSON.stringify({ tourId, date: date2, maxSlots, isBlocked, notes })
    });
    return { success: true };
  }),
  /**
   * Admin: Bulk update a range of dates (block/unblock).
   */
  bulkUpdate: secureProtectedProcedure.input(
    z23.object({
      tourId: z23.number(),
      dates: z23.array(z23.string().regex(/^\d{4}-\d{2}-\d{2}$/)).min(1).max(90),
      maxSlots: z23.number().min(0).max(100).optional(),
      isBlocked: z23.boolean().optional(),
      notes: z23.string().max(500).nullable().optional()
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const { tourId, dates, maxSlots, isBlocked, notes } = input;
    await bulkUpdateTourAvailability(tourId, dates, {
      maxSlots,
      isBlocked: isBlocked !== void 0 ? isBlocked ? 1 : 0 : void 0,
      notes
    });
    void logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "tourAvailability",
      resourceId: tourId,
      newValue: JSON.stringify({
        tourId,
        dateCount: dates.length,
        isBlocked,
        notes
      })
    });
    return { success: true };
  })
});

// server/routes/tripPhotos.ts
import { z as z24 } from "zod";
import { randomUUID as randomUUID3 } from "crypto";
init_db();

// server/tripPhotoEmailService.ts
import { Resend as Resend6 } from "resend";
init_const();
var _resend7 = null;
function getResend7() {
  if (!_resend7 && process.env.RESEND_API_KEY) {
    _resend7 = new Resend6(process.env.RESEND_API_KEY);
  }
  return _resend7;
}
var SENDER_EMAIL4 = "WIRO 4x4 Photos <bookings@wiro4x4indochina.com>";
async function sendTripPhotoAlbumEmail(data) {
  const subject = `\u{1F4F8} Your Adventure Photos Are Ready! - ${data.albumTitle}`;
  const previewSection = data.firstPhotoUrl ? `
        <div style="margin: 20px 0; text-align: center;">
          <img
            src="${data.firstPhotoUrl}"
            alt="Preview photo from your trip"
            style="max-width: 100%; max-height: 300px; border-radius: 8px; object-fit: cover;"
          />
          <p style="color: #888; font-size: 13px; margin-top: 8px;">
            ${data.photoCount} photo${data.photoCount !== 1 ? "s" : ""} from your adventure
          </p>
        </div>` : "";
  const personalMessageSection = data.personalMessage ? `
        <div style="background: #f0f7f4; border-left: 4px solid #d4af37; padding: 15px 20px; border-radius: 0 8px 8px 0; margin: 20px 0;">
          <p style="color: #666; font-size: 13px; margin: 0 0 5px 0; font-style: italic;">A personal note from your guide:</p>
          <p style="color: #333; margin: 0; line-height: 1.6;">${escapeHtml(data.personalMessage)}</p>
        </div>` : "";
  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: linear-gradient(135deg, #1a4d2e 0%, #2d6a4f 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
        <h1 style="margin: 0; font-size: 28px;">\u{1F699} WIRO 4x4</h1>
        <p style="margin: 10px 0 0 0; opacity: 0.9; font-size: 18px;">Your Adventure Photos Are Ready!</p>
      </div>

      <div style="background: #f9f9f9; padding: 30px; border: 1px solid #e0e0e0;">
        <p style="font-size: 16px; color: #333; margin-top: 0;">
          Hi ${escapeHtml(data.customerName)},
        </p>

        <p style="color: #555; line-height: 1.6;">
          Thank you for adventuring with us! We've prepared a private photo album from your trip.
          Click the button below to view and download your photos.
        </p>

        <h2 style="color: #1a4d2e; margin-bottom: 5px;">${escapeHtml(data.albumTitle)}</h2>

        ${previewSection}
        ${personalMessageSection}

        <div style="text-align: center; margin: 30px 0;">
          <a
            href="${data.albumUrl}"
            style="display: inline-block; background: linear-gradient(135deg, #d4af37 0%, #c9a033 100%); color: #1a1a1a; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: bold; font-size: 18px; letter-spacing: 0.5px;"
          >
            \u{1F4F8} View Your Photos
          </a>
        </div>

        <div style="background: #fff8e7; border: 1px solid #f0e6c8; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p style="color: #8a7030; margin: 0; font-size: 14px;">
            \u23F0 <strong>Note:</strong> Your photos will be available for 90 days.
            We recommend downloading them to keep them forever!
          </p>
        </div>

        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 25px 0;">

        <p style="color: #888; font-size: 13px; text-align: center;">
          Questions about your photos? Reach out via
          <a href="${COMPANY_WHATSAPP_URL}" style="color: #1a4d2e;">WhatsApp</a>
        </p>
      </div>

      <div style="background: #1a4d2e; color: white; padding: 20px; border-radius: 0 0 10px 10px; text-align: center;">
        <p style="margin: 0; font-size: 14px;">\u{1F31F} Thank you for adventuring with us!</p>
        <p style="margin: 8px 0 0 0; font-size: 12px; opacity: 0.8;">
          ${COMPANY_NAME}
        </p>
        <p style="margin: 8px 0 0 0;">
          <a href="${COMPANY_WEBSITE}" style="color: #d4af37; text-decoration: none; font-size: 12px;">${COMPANY_WEBSITE}</a>
        </p>
      </div>
    </div>
  `;
  try {
    const resend = getResend7();
    if (!resend) {
      console.warn(
        "[Resend] API key not configured, skipping trip photo email"
      );
      return false;
    }
    const { data: result, error } = await resend.emails.send({
      from: SENDER_EMAIL4,
      to: data.customerEmail,
      subject,
      html: htmlContent
    });
    if (error) {
      console.error("[Resend] Failed to send trip photo email:", error);
      captureException(error);
      return false;
    }
    console.log(
      `[Resend] Trip photo email sent to ${data.customerEmail}. ID: ${result?.id}`
    );
    return true;
  } catch (error) {
    console.error("[Resend] Error sending trip photo email:", error);
    captureException(error);
    return false;
  }
}

// server/routes/tripPhotos.ts
init_const();
var tripPhotosRouter = router({
  // ── Admin: Create album for a booking ────────────────────────────
  createAlbum: secureProtectedProcedure.input(
    z24.object({
      bookingId: z24.number(),
      title: z24.string().min(1).max(255),
      message: z24.string().max(2e3).optional(),
      expiresAt: z24.string().optional()
      // ISO date string
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const accessToken = randomUUID3().replace(/-/g, "") + randomUUID3().replace(/-/g, "").slice(0, 32);
    await createTripPhotoAlbum({
      bookingId: input.bookingId,
      accessToken,
      title: input.title,
      message: input.message ?? null,
      isActive: 1,
      viewCount: 0,
      expiresAt: input.expiresAt ? new Date(input.expiresAt) : null
    });
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "trip_photo_album",
      newValue: JSON.stringify({
        bookingId: input.bookingId,
        title: input.title
      })
    });
    return { success: true, accessToken };
  }),
  // ── Admin: Upload photo to an album ──────────────────────────────
  uploadPhoto: secureProtectedProcedure.input(
    z24.object({
      albumId: z24.number(),
      filename: z24.string(),
      contentType: z24.string(),
      base64Data: z24.string(),
      caption: z24.string().max(255).optional(),
      sortOrder: z24.number().default(0)
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const ALLOWED_TYPES = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif"
    ];
    if (!ALLOWED_TYPES.includes(input.contentType)) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "Invalid file type. Allowed: JPEG, PNG, WebP, GIF"
      });
    }
    const fileSize = Buffer.byteLength(input.base64Data, "base64");
    if (fileSize > 15 * 1024 * 1024) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "File too large. Maximum size is 15MB."
      });
    }
    const album = await getTripPhotoAlbumById(input.albumId);
    if (!album) {
      throw new TRPCError3({
        code: "NOT_FOUND",
        message: "Album not found"
      });
    }
    const ext = input.contentType.split("/")[1] === "jpeg" ? "jpg" : input.contentType.split("/")[1];
    const safeFilename = `${randomUUID3()}.${ext}`;
    const key = `trip-photos/${album.accessToken}/${safeFilename}`;
    const buffer = Buffer.from(input.base64Data, "base64");
    let result;
    try {
      result = await storagePut(key, buffer, input.contentType);
    } catch (err) {
      captureException(err);
      throw new TRPCError3({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to upload file to storage",
        cause: err
      });
    }
    await createTripPhoto({
      albumId: input.albumId,
      s3Key: result.key,
      s3Url: result.url,
      caption: input.caption ?? null,
      sortOrder: input.sortOrder
    });
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "trip_photo",
      newValue: JSON.stringify({
        albumId: input.albumId,
        key: result.key
      })
    });
    return { url: result.url, key: result.key };
  }),
  // ── Admin: Delete photo from album ───────────────────────────────
  deletePhoto: secureProtectedProcedure.input(z24.object({ id: z24.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await deleteTripPhoto(input.id);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "trip_photo",
      resourceId: input.id
    });
    return { success: true };
  }),
  // ── Admin: List all albums with booking info ─────────────────────
  listAlbums: secureProtectedProcedure.query(async () => {
    const albums = await getAllTripPhotoAlbums();
    const albumsWithCounts = await Promise.all(
      albums.map(async (a) => {
        const photoCount = await getAlbumPhotoCount(a.album.id);
        return {
          ...a.album,
          title: a.album.title ?? "Untitled album",
          bookingContactName: a.bookingContactName,
          bookingContactEmail: a.bookingContactEmail,
          photoCount
        };
      })
    );
    return albumsWithCounts;
  }),
  // ── Admin: Get album photos ──────────────────────────────────────
  getAlbumPhotos: secureProtectedProcedure.input(z24.object({ albumId: z24.number() })).query(async ({ input }) => {
    const photos = await getTripPhotosByAlbumId(input.albumId);
    return photos.filter((photo) => photo.s3Url !== null).map((photo) => ({ ...photo, s3Url: photo.s3Url }));
  }),
  // ── Admin: Update album ──────────────────────────────────────────
  updateAlbum: secureProtectedProcedure.input(
    z24.object({
      id: z24.number(),
      data: z24.object({
        title: z24.string().min(1).max(255).optional(),
        message: z24.string().max(2e3).nullable().optional(),
        isActive: z24.boolean().optional(),
        expiresAt: z24.string().nullable().optional()
      })
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const updateData = {};
    if (input.data.title !== void 0) updateData.title = input.data.title;
    if (input.data.message !== void 0)
      updateData.message = input.data.message;
    if (input.data.isActive !== void 0)
      updateData.isActive = input.data.isActive ? 1 : 0;
    if (input.data.expiresAt !== void 0)
      updateData.expiresAt = input.data.expiresAt ? new Date(input.data.expiresAt) : null;
    await updateTripPhotoAlbum(input.id, updateData);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "trip_photo_album",
      resourceId: input.id,
      newValue: JSON.stringify(input.data)
    });
    return { success: true };
  }),
  // ── Admin: Delete album ──────────────────────────────────────────
  deleteAlbum: secureProtectedProcedure.input(z24.object({ id: z24.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await deleteTripPhotoAlbum(input.id);
    await logAdminAction({
      userId: ctx.user?.id,
      action: "delete",
      resourceType: "trip_photo_album",
      resourceId: input.id
    });
    return { success: true };
  }),
  // ── Admin: Send album email to customer ──────────────────────────
  sendAlbumEmail: secureProtectedProcedure.input(z24.object({ albumId: z24.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const album = await getTripPhotoAlbumById(input.albumId);
    if (!album) {
      throw new TRPCError3({
        code: "NOT_FOUND",
        message: "Album not found"
      });
    }
    const booking = await getBookingById(album.bookingId);
    if (!booking) {
      throw new TRPCError3({
        code: "NOT_FOUND",
        message: "Booking not found for this album"
      });
    }
    if (!booking.contactEmail) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "No email address found for this booking"
      });
    }
    const photos = await getTripPhotosByAlbumId(album.id);
    const albumUrl = `${COMPANY_WEBSITE}/album/${album.accessToken}`;
    const success = await sendTripPhotoAlbumEmail({
      customerName: booking.contactName,
      customerEmail: booking.contactEmail,
      albumTitle: album.title ?? "Your WIRO 4x4 trip photos",
      albumUrl,
      personalMessage: album.message,
      photoCount: photos.length,
      firstPhotoUrl: photos[0]?.s3Url ?? null
    });
    if (!success) {
      throw new TRPCError3({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to send email. Check email configuration."
      });
    }
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "trip_photo_email",
      newValue: JSON.stringify({
        albumId: album.id,
        sentTo: booking.contactEmail
      })
    });
    return { success: true };
  }),
  // ── Public: Get album by access token ────────────────────────────
  getAlbum: securePublicProcedure.input(z24.object({ token: z24.string().min(1) })).query(async ({ input }) => {
    const album = await getTripPhotoAlbumByToken(input.token);
    if (!album) {
      throw new TRPCError3({
        code: "NOT_FOUND",
        message: "Album not found"
      });
    }
    if (!album.isActive) {
      throw new TRPCError3({
        code: "FORBIDDEN",
        message: "This album is no longer available"
      });
    }
    if (album.expiresAt && new Date(album.expiresAt) < /* @__PURE__ */ new Date()) {
      throw new TRPCError3({
        code: "FORBIDDEN",
        message: "This album has expired"
      });
    }
    incrementAlbumViewCount(album.id).catch(() => {
    });
    const photos = await getTripPhotosByAlbumId(album.id);
    const booking = await getBookingById(album.bookingId);
    return {
      title: album.title ?? "Your WIRO 4x4 trip photos",
      message: album.message,
      createdAt: album.createdAt,
      customerName: booking?.contactName ?? "Guest",
      photos: photos.filter((photo) => photo.s3Url !== null).map((photo) => ({
        id: photo.id,
        url: photo.s3Url,
        caption: photo.caption,
        sortOrder: photo.sortOrder
      }))
    };
  })
});

// server/googleReviewsService.ts
var CACHE_TTL_MS = 60 * 60 * 1e3;
var cache = null;
function getConfig2() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!apiKey || !placeId) return null;
  return { apiKey, placeId };
}
function isGoogleReviewsConfigured() {
  return getConfig2() !== null;
}
function getCacheStatus() {
  const configured = isGoogleReviewsConfigured();
  if (!cache) {
    return { configured, cacheAge: null, reviewCount: 0 };
  }
  return {
    configured,
    cacheAge: Date.now() - cache.fetchedAt,
    reviewCount: cache.reviews.length
  };
}
async function fetchGoogleReviews(forceRefresh = false) {
  const config = getConfig2();
  if (!config) return [];
  if (!forceRefresh && cache && Date.now() - cache.fetchedAt < CACHE_TTL_MS) {
    return cache.reviews;
  }
  try {
    const url = `https://places.googleapis.com/v1/places/${config.placeId}?fields=reviews,displayName&languageCode=en`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "X-Goog-Api-Key": config.apiKey,
        "X-Goog-FieldMask": "reviews,displayName"
      }
    });
    if (!response.ok) {
      const errText = await response.text().catch(() => "Unknown error");
      console.error(
        `[GoogleReviews] API request failed (${response.status}): ${errText}`
      );
      return cache?.reviews ?? [];
    }
    const data = await response.json();
    const reviews2 = (data.reviews ?? []).map(
      (r) => ({
        author: r.authorAttribution?.displayName ?? "Anonymous",
        rating: r.rating ?? 5,
        text: r.text?.text ?? r.originalText?.text ?? "",
        relativeTime: r.relativePublishTimeDescription ?? "",
        profilePhoto: r.authorAttribution?.photoUri ?? null,
        googleReviewUrl: r.googleMapsUri ?? null
      })
    );
    cache = { reviews: reviews2, fetchedAt: Date.now() };
    return reviews2;
  } catch (err) {
    console.error("[GoogleReviews] Failed to fetch:", err);
    return cache?.reviews ?? [];
  }
}
function clearGoogleReviewsCache() {
  cache = null;
}

// server/routes/googleReviews.ts
var googleReviewsRouter = router({
  /** Public: return cached Google reviews (or empty array if not configured). */
  list: securePublicProcedure.query(async () => {
    return await fetchGoogleReviews();
  }),
  /** Admin: force-refresh the Google reviews cache. */
  refresh: secureProtectedProcedure.mutation(async ({ ctx }) => {
    checkAdminRateLimit(ctx);
    clearGoogleReviewsCache();
    const reviews2 = await fetchGoogleReviews(true);
    return { success: true, count: reviews2.length };
  }),
  /** Admin: return API configuration status and cache info. */
  getStatus: secureProtectedProcedure.query(async () => {
    return getCacheStatus();
  })
});

// server/routes/whatsappAdmin.ts
import { z as z25 } from "zod";
init_db();
init_whatsappService();
init_db();
var whatsappAdminRouter = router({
  /** List WhatsApp messages with pagination and optional phone filter */
  listMessages: secureProtectedProcedure.input(
    z25.object({
      page: z25.number().min(1).default(1),
      pageSize: z25.number().min(1).max(100).default(20),
      phoneFilter: z25.string().optional()
    })
  ).query(async ({ input }) => {
    const { page, pageSize, phoneFilter } = input;
    const result = await getAllWhatsAppMessagesPaginated(
      page,
      pageSize,
      phoneFilter
    );
    return {
      ...result,
      page,
      pageSize,
      totalPages: Math.ceil(result.total / pageSize)
    };
  }),
  /** Send a manual WhatsApp message to a phone number */
  sendMessage: secureProtectedProcedure.input(
    z25.object({
      to: z25.string().min(1),
      text: z25.string().min(1).max(4096)
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    if (!isWhatsAppConfigured()) {
      return {
        success: false,
        messageId: null,
        error: "WhatsApp API not configured. Set WHATSAPP_API_TOKEN and WHATSAPP_PHONE_NUMBER_ID environment variables."
      };
    }
    const result = await sendManualMessage(input.to, input.text);
    await logAdminAction({
      userId: ctx.user?.id ?? 0,
      action: "create",
      resourceType: "whatsappMessage",
      newValue: JSON.stringify({
        to: input.to,
        textLength: input.text.length,
        success: result.success
      })
    });
    return { ...result, error: null };
  }),
  /** Get WhatsApp messaging stats */
  getStats: secureProtectedProcedure.query(async () => {
    const stats = await getWhatsAppMessageStats();
    const configured = isWhatsAppConfigured();
    const autoReplyEnabled = await getSetting("whatsapp_auto_reply_enabled");
    return {
      ...stats,
      isConfigured: configured,
      autoReplyEnabled: autoReplyEnabled !== false
    };
  }),
  /** Update auto-reply settings */
  updateAutoReply: secureProtectedProcedure.input(
    z25.object({
      enabled: z25.boolean()
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    await upsertSetting("whatsapp_auto_reply_enabled", input.enabled);
    await logAdminAction({
      userId: ctx.user?.id ?? 0,
      action: "update",
      resourceType: "whatsappSettings",
      newValue: JSON.stringify({ autoReplyEnabled: input.enabled })
    });
    return { success: true, autoReplyEnabled: input.enabled };
  })
});

// server/routes/leadScoring.ts
import { z as z26 } from "zod";
init_db();
var leadScoringRouter = router({
  /**
   * Recalculate scores for all active leads (new/contacted/quoted).
   */
  scoreAll: secureProtectedProcedure.mutation(async ({ ctx }) => {
    checkAdminRateLimit(ctx);
    const result = await recalculateAllLeadScores();
    return {
      success: true,
      message: `Rescored ${result.updated} of ${result.total} active leads`,
      ...result
    };
  }),
  /**
   * Score a single lead by ID.
   */
  scoreLead: secureProtectedProcedure.input(z26.object({ id: z26.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const allLeads = await getAllLeads();
    const lead = allLeads.find((l) => l.id === input.id);
    if (!lead) {
      return { success: false, message: "Lead not found", score: 0 };
    }
    const allEmails = allLeads.map((l) => l.email).filter((email) => email !== null);
    const result = calculateLeadScore(lead, allEmails);
    await updateLeadScore(
      lead.id,
      result.score,
      JSON.stringify(result.details)
    );
    return {
      success: true,
      message: `Lead scored: ${result.score} (${result.tier})`,
      score: result.score,
      tier: result.tier,
      details: result.details
    };
  }),
  /**
   * Get top leads sorted by score (leaderboard).
   */
  getLeaderboard: secureProtectedProcedure.input(
    z26.object({
      minScore: z26.number().min(0).max(100).optional(),
      limit: z26.number().min(1).max(100).default(20)
    })
  ).query(async ({ input }) => {
    const leads2 = await getLeadsByScore(input.minScore);
    return leads2.slice(0, input.limit);
  }),
  /**
   * Get leads paginated, sorted by score (highest first).
   */
  listByScore: secureProtectedProcedure.input(paginationInput).query(async ({ input }) => {
    const { page, pageSize } = input;
    const { items, total } = await getAllLeadsPaginatedByScore(
      page,
      pageSize
    );
    return {
      items,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  })
});

// server/routes/postTourEmail.ts
import { z as z27 } from "zod";
init_db();

// server/postTourEmailService.ts
import { Resend as Resend7 } from "resend";
init_const();
init_db();
var _resend8 = null;
function getResend8() {
  if (!_resend8 && process.env.RESEND_API_KEY) {
    _resend8 = new Resend7(process.env.RESEND_API_KEY);
  }
  return _resend8;
}
var SENDER_EMAIL5 = COMPANY_SENDER_EMAIL;
function normalizePhone2(phone) {
  if (!phone) return null;
  const normalized = phone.replace(/[^0-9+]/g, "").trim();
  return normalized.length > 0 ? normalized : null;
}
function getReferralCodeFromSource(source) {
  if (!source) return null;
  const match = source.match(/^referral:\s*([^:]+)$/i);
  return match?.[1]?.trim() || null;
}
function appendReferralQuery(baseUrl, referralCode) {
  if (!referralCode) return baseUrl;
  const separator = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${separator}ref=${encodeURIComponent(referralCode)}`;
}
function generatePostTourEmailHtml({
  booking,
  albumToken
}) {
  const customerName = escapeHtml(booking.contactName);
  const tourDate = booking.departureDate ? new Date(booking.departureDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }) : "";
  const tourDateHe = booking.departureDate ? new Date(booking.departureDate).toLocaleDateString("he-IL", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }) : "";
  const referralCode = getReferralCodeFromSource(booking.source);
  const reviewUrl = appendReferralQuery(
    `${COMPANY_WEBSITE}/reviews`,
    referralCode
  );
  const albumUrl = albumToken ? `${COMPANY_WEBSITE}/album/${albumToken}` : null;
  const bookNextUrl = appendReferralQuery(
    `${COMPANY_WEBSITE}/packages`,
    referralCode
  );
  const whatsappUrl = `https://wa.me/${COMPANY_WHATSAPP}?text=${encodeURIComponent("Hi WIRO 4x4! I just completed my tour and wanted to share feedback.")}`;
  const googleReviewUrl = `https://search.google.com/local/writereview?placeid=ChIJByjTCcj1dDAR_WIRO4x4`;
  const starRating = [1, 2, 3, 4, 5].map(
    (n) => `<a href="${reviewUrl}" style="text-decoration:none;font-size:32px;color:#f5a623;" title="${n} stars">&#9733;</a>`
  ).join("");
  const albumSection = albumUrl ? `
      <div style="background:#e3f2fd;padding:20px;border-radius:8px;margin:25px 0;border-left:4px solid #1976d2;text-align:center;">
        <h3 style="margin-top:0;color:#1976d2;">\u{1F4F8} Your Adventure Photos Are Ready!</h3>
        <p style="color:#333;">We've curated the best moments from your trip. View and download your personal photo album:</p>
        <a href="${albumUrl}" style="display:inline-block;background:#1976d2;color:white;padding:14px 32px;text-decoration:none;border-radius:8px;font-weight:bold;margin:10px 0;">View Your Photos</a>
      </div>
      <div dir="rtl" style="background:#e3f2fd;padding:20px;border-radius:8px;margin:25px 0;border-left:none;border-right:4px solid #1976d2;text-align:center;">
        <h3 style="margin-top:0;color:#1976d2;">\u{1F4F8} \u05EA\u05DE\u05D5\u05E0\u05D5\u05EA \u05D4\u05D4\u05E8\u05E4\u05EA\u05E7\u05D4 \u05E9\u05DC\u05DB\u05DD \u05DE\u05D5\u05DB\u05E0\u05D5\u05EA!</h3>
        <p style="color:#333;">\u05D0\u05E1\u05E4\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D2\u05E2\u05D9\u05DD \u05D4\u05D8\u05D5\u05D1\u05D9\u05DD \u05D1\u05D9\u05D5\u05EA\u05E8 \u05DE\u05D4\u05D8\u05D9\u05D5\u05DC \u05E9\u05DC\u05DB\u05DD. \u05E6\u05E4\u05D5 \u05D5\u05D4\u05D5\u05E8\u05D9\u05D3\u05D5 \u05D0\u05EA \u05D0\u05DC\u05D1\u05D5\u05DD \u05D4\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA \u05D4\u05D0\u05D9\u05E9\u05D9:</p>
        <a href="${albumUrl}" style="display:inline-block;background:#1976d2;color:white;padding:14px 32px;text-decoration:none;border-radius:8px;font-weight:bold;margin:10px 0;">\u05E6\u05E4\u05D5 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA</a>
      </div>
    ` : "";
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%); color: white; padding: 35px 20px; text-align: center; border-radius: 10px 10px 0 0; }
    .header h1 { margin: 0; font-size: 26px; }
    .header p { margin: 10px 0 0 0; opacity: 0.9; font-size: 16px; }
    .content { background: #ffffff; padding: 30px 20px; border-left: 1px solid #e0e0e0; border-right: 1px solid #e0e0e0; }
    .review-box { background: #fff8e1; padding: 25px; border-radius: 8px; margin: 25px 0; border-left: 4px solid #f5a623; text-align: center; }
    .cta-button { display: inline-block; background: #f5a623; color: white; padding: 14px 32px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 10px 0; font-size: 16px; }
    .cta-button:hover { background: #e6951a; }
    .google-button { display: inline-block; background: #4285f4; color: white; padding: 12px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 10px 0; font-size: 14px; }
    .next-trip { background: #e8f5e9; padding: 20px; border-radius: 8px; margin: 25px 0; border-left: 4px solid #4a7c2c; text-align: center; }
    .whatsapp-link { background: #25d366; color: white; padding: 12px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block; margin: 10px 0; }
    .divider { border: none; border-top: 1px solid #eee; margin: 30px 0; }
    .footer { background: #f8f9fa; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; border-top: 1px solid #e0e0e0; color: #666; font-size: 13px; }
  </style>
</head>
<body>
  <div class="container">
    <!-- English Section -->
    <div class="header">
      <h1>How Was Your Adventure? \u{1F33F}</h1>
      <p>We'd love to hear about your experience!</p>
    </div>

    <div class="content">
      <p>Dear ${escapeHtml(customerName)},</p>

      <p>We hope you had an incredible time on your tour with <strong>WIRO 4x4</strong>${tourDate ? ` on ${tourDate}` : ""}! The mountains, waterfalls, and hidden trails of Northern Thailand are truly special, and we're so glad we got to share them with you.</p>

      <p>Your feedback means the world to us and helps other travelers discover our tours. Would you take a moment to rate your experience?</p>

      <!-- Star Rating -->
      <div class="review-box">
        <p style="font-size:18px;font-weight:bold;color:#2d5016;margin-bottom:10px;">How would you rate your trip?</p>
        <div style="margin:15px 0;">${starRating}</div>
        <p style="font-size:14px;color:#666;margin-bottom:15px;">Tap a star or click below to leave a detailed review</p>
        <a href="${reviewUrl}" class="cta-button">Leave a Review</a>
      </div>

      <!-- Google Reviews -->
      <div style="text-align:center;margin:20px 0;">
        <p style="font-size:14px;color:#666;">Also help us on Google:</p>
        <a href="${googleReviewUrl}" class="google-button">\u2B50 Review on Google</a>
      </div>

      ${albumSection}

      <!-- Book Next Trip -->
      <div class="next-trip">
        <h3 style="margin-top:0;color:#2d5016;">Ready for Your Next Adventure?</h3>
        <p>Explore our multi-day packages and discover more of Northern Thailand's hidden gems.</p>
        <a href="${bookNextUrl}" style="display:inline-block;background:#2d5016;color:white;padding:14px 32px;text-decoration:none;border-radius:8px;font-weight:bold;margin:10px 0;">Explore Packages</a>
      </div>

      <!-- WhatsApp -->
      <div style="text-align:center;margin:20px 0;">
        <p style="font-size:14px;color:#666;">Prefer to share feedback directly?</p>
        <a href="${whatsappUrl}" class="whatsapp-link">\u{1F4AC} Chat on WhatsApp</a>
      </div>

      <p>Thank you for being part of the WIRO 4x4 family. We hope to see you again!</p>

      <p style="margin-top:30px;">
        <strong>The WIRO 4x4 Team</strong><br>
        <em>Kosher Off-Road Adventures in Chiang Mai</em>
      </p>

      <hr class="divider">

      <!-- Hebrew Section -->
      <div dir="rtl" style="text-align:right;">
        <h2 style="color:#2d5016;">?\u05D0\u05D9\u05DA \u05D4\u05D9\u05D4 \u05D4\u05D8\u05D9\u05D5\u05DC \u{1F33F}</h2>
        <p>${escapeHtml(customerName)} \u05D4\u05D9\u05E7\u05E8/\u05D4,</p>

        <p>\u05D0\u05E0\u05D7\u05E0\u05D5 \u05DE\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05E0\u05D4\u05E0\u05D9\u05EA\u05DD \u05DE\u05D4\u05D8\u05D9\u05D5\u05DC \u05E2\u05DD <strong>WIRO 4x4</strong>${tourDateHe ? ` \u05D1-${tourDateHe}` : ""}! \u05D4\u05D4\u05E8\u05D9\u05DD, \u05D4\u05DE\u05E4\u05DC\u05D9\u05DD \u05D5\u05D4\u05E9\u05D1\u05D9\u05DC\u05D9\u05DD \u05D4\u05E0\u05E1\u05EA\u05E8\u05D9\u05DD \u05E9\u05DC \u05E6\u05E4\u05D5\u05DF \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3 \u05D4\u05DD \u05D1\u05D0\u05DE\u05EA \u05DE\u05D9\u05D5\u05D7\u05D3\u05D9\u05DD, \u05D5\u05D0\u05E0\u05D7\u05E0\u05D5 \u05E9\u05DE\u05D7\u05D9\u05DD \u05E9\u05D6\u05DB\u05D9\u05E0\u05D5 \u05DC\u05D7\u05DC\u05D5\u05E7 \u05D0\u05D5\u05EA\u05DD \u05D0\u05D9\u05EA\u05DB\u05DD.</p>

        <p>\u05D4\u05DE\u05E9\u05D5\u05D1 \u05E9\u05DC\u05DB\u05DD \u05D7\u05E9\u05D5\u05D1 \u05DC\u05E0\u05D5 \u05DE\u05D0\u05D5\u05D3 \u05D5\u05E2\u05D5\u05D6\u05E8 \u05DC\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D0\u05D7\u05E8\u05D9\u05DD \u05DC\u05D2\u05DC\u05D5\u05EA \u05D0\u05EA \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5. \u05EA\u05D5\u05DB\u05DC\u05D5 \u05DC\u05D4\u05E7\u05D3\u05D9\u05E9 \u05E8\u05D2\u05E2 \u05DC\u05D3\u05E8\u05D2 \u05D0\u05EA \u05D4\u05D7\u05D5\u05D5\u05D9\u05D4?</p>

        <div style="background:#fff8e1;padding:25px;border-radius:8px;margin:25px 0;border-right:4px solid #f5a623;border-left:none;text-align:center;">
          <p style="font-size:18px;font-weight:bold;color:#2d5016;margin-bottom:10px;">\u05D0\u05D9\u05DA \u05D4\u05D9\u05D9\u05EA\u05DD \u05DE\u05D3\u05E8\u05D2\u05D9\u05DD \u05D0\u05EA \u05D4\u05D8\u05D9\u05D5\u05DC?</p>
          <div style="margin:15px 0;">${starRating}</div>
          <a href="${reviewUrl}" class="cta-button">\u05D4\u05E9\u05D0\u05D9\u05E8\u05D5 \u05D7\u05D5\u05D5\u05EA \u05D3\u05E2\u05EA</a>
        </div>

        <div style="text-align:center;margin:20px 0;">
          <p style="font-size:14px;color:#666;">\u05E2\u05D6\u05E8\u05D5 \u05DC\u05E0\u05D5 \u05D2\u05DD \u05D1\u05D2\u05D5\u05D2\u05DC:</p>
          <a href="${googleReviewUrl}" class="google-button">\u2B50 \u05D7\u05D5\u05D5\u05EA \u05D3\u05E2\u05EA \u05D1\u05D2\u05D5\u05D2\u05DC</a>
        </div>

        <div style="background:#e8f5e9;padding:20px;border-radius:8px;margin:25px 0;border-right:4px solid #4a7c2c;border-left:none;text-align:center;">
          <h3 style="margin-top:0;color:#2d5016;">\u05DE\u05D5\u05DB\u05E0\u05D9\u05DD \u05DC\u05D4\u05E8\u05E4\u05EA\u05E7\u05D4 \u05D4\u05D1\u05D0\u05D4?</h3>
          <p>\u05D2\u05DC\u05D5 \u05D0\u05EA \u05D7\u05D1\u05D9\u05DC\u05D5\u05EA \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5 \u05D5\u05D7\u05E7\u05E8\u05D5 \u05E2\u05D5\u05D3 \u05DE\u05D4\u05D0\u05D5\u05E6\u05E8\u05D5\u05EA \u05D4\u05E0\u05E1\u05EA\u05E8\u05D9\u05DD \u05E9\u05DC \u05E6\u05E4\u05D5\u05DF \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3.</p>
          <a href="${bookNextUrl}" style="display:inline-block;background:#2d5016;color:white;padding:14px 32px;text-decoration:none;border-radius:8px;font-weight:bold;margin:10px 0;">\u05D2\u05DC\u05D5 \u05D7\u05D1\u05D9\u05DC\u05D5\u05EA</a>
        </div>

        <div style="text-align:center;margin:20px 0;">
          <a href="${whatsappUrl}" class="whatsapp-link">\u{1F4AC} \u05E9\u05DC\u05D7\u05D5 \u05D4\u05D5\u05D3\u05E2\u05D4 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4</a>
        </div>

        <p>\u05EA\u05D5\u05D3\u05D4 \u05E9\u05D0\u05EA\u05DD \u05D7\u05DC\u05E7 \u05DE\u05DE\u05E9\u05E4\u05D7\u05EA WIRO 4x4. \u05E0\u05E9\u05DE\u05D7 \u05DC\u05E8\u05D0\u05D5\u05EA\u05DB\u05DD \u05E9\u05D5\u05D1!</p>

        <p style="margin-top:30px;">
          <strong>\u05E6\u05D5\u05D5\u05EA WIRO 4x4</strong><br>
          <em>\u05D4\u05E8\u05E4\u05EA\u05E7\u05D0\u05D5\u05EA \u05E9\u05D8\u05D7 \u05DB\u05E9\u05E8\u05D5\u05EA \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9</em>
        </p>
      </div>
    </div>

    <div class="footer">
      <p><strong>${COMPANY_NAME}</strong></p>
      <p>Chiang Mai, Thailand</p>
      <p>${COMPANY_PHONE} | ${SENDER_EMAIL5}</p>
      <p style="margin-top:10px;font-size:11px;color:#999;">
        This is an automated email sent 2 days after your tour. If you've already left a review, thank you!
        <br>You're receiving this because you booked a tour with WIRO 4x4.
      </p>
    </div>
  </div>
</body>
</html>
  `;
}
async function sendPostTourEmail(booking, albumToken) {
  try {
    const resend = getResend8();
    if (!resend) {
      console.warn(
        "[PostTourEmail] Resend API key not configured, skipping email"
      );
      return false;
    }
    if (!booking.contactEmail) {
      console.warn(
        `[PostTourEmail] No email for booking #${booking.id}, skipping`
      );
      return false;
    }
    const html = generatePostTourEmailHtml({ booking, albumToken });
    const { data, error } = await resend.emails.send({
      from: `${COMPANY_NAME} <${SENDER_EMAIL5}>`,
      to: [booking.contactEmail],
      subject: `How was your adventure? We'd love your feedback! | ?\u05D0\u05D9\u05DA \u05D4\u05D9\u05D4 \u05D4\u05D8\u05D9\u05D5\u05DC`,
      html
    });
    if (error) {
      console.error(
        `[PostTourEmail] Error sending to ${booking.contactEmail}:`,
        error
      );
      captureException(error);
      return false;
    }
    console.log(
      `[PostTourEmail] Sent to ${booking.contactEmail} for booking #${booking.id}. ID: ${data?.id}`
    );
    const guestPhone = normalizePhone2(
      booking.contactWhatsApp ?? booking.contactPhone
    );
    const guestReference = buildGuestReference({
      bookingId: booking.id,
      phone: guestPhone
    });
    await createPostTourReviewEvent({
      bookingId: booking.id,
      channel: "whatsapp",
      state: "request_sent",
      guestReference,
      guestPhone,
      guestName: booking.contactName,
      externalMessageId: null,
      dedupeKey: buildPostTourReviewDedupeKey({
        state: "request_sent",
        bookingId: booking.id,
        guestReference
      }),
      metadata: {
        trigger: "post_tour_email",
        resendEmailId: data?.id ?? null
      }
    });
    return true;
  } catch (error) {
    console.error("[PostTourEmail] Error in sendPostTourEmail:", error);
    captureException(error);
    return false;
  }
}
async function checkAndSendPostTourEmails() {
  const results = { sent: 0, failed: 0, eligible: 0 };
  try {
    const eligibleBookings = await getEligiblePostTourBookings(10);
    results.eligible = eligibleBookings.length;
    for (const booking of eligibleBookings) {
      try {
        const album = await getAlbumByBookingId(booking.id);
        const albumToken = album?.accessToken ?? null;
        const success = await sendPostTourEmail(booking, albumToken);
        if (success) {
          await markPostTourEmailSent(booking.id);
          results.sent++;
        } else {
          results.failed++;
        }
      } catch (err) {
        console.error(
          `[PostTourEmail] Failed for booking #${booking.id}:`,
          err
        );
        captureException(err);
        results.failed++;
      }
    }
    if (results.eligible > 0) {
      console.log(
        `[PostTourEmail] Processed ${results.eligible} bookings: ${results.sent} sent, ${results.failed} failed`
      );
    }
  } catch (err) {
    console.error("[PostTourEmail] Error in checkAndSendPostTourEmails:", err);
    captureException(err);
  }
  return results;
}

// server/routes/postTourEmail.ts
var postTourEmailRouter = router({
  /**
   * Find bookings eligible for post-tour email.
   * Completed, 2+ days after departure, email not yet sent.
   */
  findEligible: secureProtectedProcedure.query(async ({ ctx }) => {
    checkAdminRateLimit(ctx);
    const bookings2 = await getEligiblePostTourBookings(50);
    const total = await getEligiblePostTourCount();
    const results = await Promise.all(
      bookings2.map(async (booking) => {
        const album = await getAlbumByBookingId(booking.id);
        return {
          id: booking.id,
          contactName: booking.contactName,
          contactEmail: booking.contactEmail,
          departureDate: booking.departureDate,
          status: booking.status,
          postTourEmailSentAt: booking.postTourEmailSentAt,
          hasAlbum: !!album,
          albumToken: album?.accessToken ?? null
        };
      })
    );
    return { items: results, total };
  }),
  /**
   * Send post-tour email to a specific booking.
   */
  send: secureProtectedProcedure.input(z27.object({ bookingId: z27.number() })).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const booking = await getBookingById(input.bookingId);
    if (!booking) {
      throw new TRPCError3({
        code: "NOT_FOUND",
        message: "Booking not found"
      });
    }
    if (!booking.contactEmail) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "Booking has no contact email"
      });
    }
    if (booking.postTourEmailSentAt) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: "Post-tour email already sent for this booking"
      });
    }
    const album = await getAlbumByBookingId(booking.id);
    const success = await sendPostTourEmail(
      booking,
      album?.accessToken ?? null
    );
    if (success) {
      await markPostTourEmailSent(booking.id);
      await logAdminAction({
        userId: ctx.user?.id,
        action: "create",
        resourceType: "postTourEmail",
        resourceId: booking.id,
        newValue: JSON.stringify({
          to: booking.contactEmail,
          hasAlbum: !!album
        })
      });
    }
    return { success };
  }),
  /**
   * Send post-tour emails to all eligible bookings (batch, max 10).
   */
  sendBatch: secureProtectedProcedure.mutation(async ({ ctx }) => {
    checkAdminRateLimit(ctx);
    const results = await checkAndSendPostTourEmails();
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "postTourEmail",
      resourceId: null,
      newValue: JSON.stringify(results)
    });
    return results;
  }),
  /**
   * Preview the email HTML for a booking (does not send).
   */
  preview: secureProtectedProcedure.input(z27.object({ bookingId: z27.number() })).query(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const booking = await getBookingById(input.bookingId);
    if (!booking) {
      throw new TRPCError3({
        code: "NOT_FOUND",
        message: "Booking not found"
      });
    }
    const album = await getAlbumByBookingId(booking.id);
    const html = generatePostTourEmailHtml({
      booking,
      albumToken: album?.accessToken ?? null
    });
    return {
      html,
      to: booking.contactEmail,
      hasAlbum: !!album
    };
  }),
  /**
   * Get count of eligible bookings (for badge display).
   */
  eligibleCount: secureProtectedProcedure.query(async ({ ctx }) => {
    checkAdminRateLimit(ctx);
    return await getEligiblePostTourCount();
  })
});

// server/routes/postTourReview.ts
import { z as z28 } from "zod";
init_postTourReviewService();
var postTourReviewRouter = router({
  config: secureProtectedProcedure.query(async ({ ctx }) => {
    checkAdminRateLimit(ctx);
    const delayMinutes = await getConfiguredPostTourReviewDelayMinutes();
    return { delayMinutes, min: 30, max: 60, default: 45 };
  }),
  updateConfig: secureProtectedProcedure.input(
    z28.object({
      delayMinutes: z28.number().int().min(30).max(60)
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const delayMinutes = await updatePostTourReviewDelayMinutes(
      input.delayMinutes
    );
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "postTourReviewConfig",
      resourceId: null,
      newValue: JSON.stringify({ delayMinutes })
    });
    return { success: true, delayMinutes };
  }),
  schedule: secureProtectedProcedure.input(
    z28.object({
      bookingId: z28.number(),
      delayMinutes: z28.number().int().min(30).max(60).optional()
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const entry = await schedulePostTourReviewForBooking({
      bookingId: input.bookingId,
      delayMinutes: input.delayMinutes
    });
    if (!entry) {
      throw new TRPCError3({
        code: "BAD_REQUEST",
        message: `Booking #${input.bookingId} has no WhatsApp/phone; cannot schedule review`
      });
    }
    await logAdminAction({
      userId: ctx.user?.id,
      action: "create",
      resourceType: "postTourReview",
      resourceId: input.bookingId,
      newValue: JSON.stringify({
        scheduledAt: entry.scheduledAt,
        delayMinutes: input.delayMinutes ?? 45
      })
    });
    dispatchN8nEventInBackground("post_tour_review.scheduled", {
      bookingId: input.bookingId,
      delayMinutes: input.delayMinutes ?? 45,
      entry
    });
    return { success: true, entry };
  }),
  processDue: secureProtectedProcedure.mutation(async ({ ctx }) => {
    checkAdminRateLimit(ctx);
    const result = await processDuePostTourReviewRequests();
    dispatchN8nEventInBackground("post_tour_review.processed", {
      result,
      processedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "postTourReview",
      resourceId: null,
      newValue: JSON.stringify(result)
    });
    return result;
  }),
  trackEvent: secureProtectedProcedure.input(
    z28.object({
      bookingId: z28.number(),
      event: z28.enum(["opened", "clicked", "reviewed"]),
      rating: z28.number().min(1).max(5).optional(),
      comments: z28.string().max(500).optional()
    })
  ).mutation(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    const updated = await recordPostTourReviewEvent(input);
    if (!updated) {
      throw new TRPCError3({
        code: "NOT_FOUND",
        message: `No post-tour review entry for booking #${input.bookingId}`
      });
    }
    await logAdminAction({
      userId: ctx.user?.id,
      action: "update",
      resourceType: "postTourReview",
      resourceId: input.bookingId,
      newValue: JSON.stringify({
        event: input.event,
        rating: input.rating ?? null,
        escalatedAt: updated.escalatedAt,
        followUpPath: updated.opsFollowUpUrl
      })
    });
    dispatchN8nEventInBackground("post_tour_review.event_tracked", {
      bookingId: input.bookingId,
      event: input.event,
      rating: input.rating ?? null,
      comments: input.comments ?? null,
      entry: updated
    });
    return { success: true, entry: updated };
  }),
  getByBooking: secureProtectedProcedure.input(z28.object({ bookingId: z28.number() })).query(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    return await getPostTourReviewEntry(input.bookingId);
  }),
  listRecent: secureProtectedProcedure.input(z28.object({ limit: z28.number().int().min(1).max(100).optional() })).query(async ({ input, ctx }) => {
    checkAdminRateLimit(ctx);
    return await getRecentPostTourReviewEntries(input.limit ?? 20);
  }),
  weeklyMetric: secureProtectedProcedure.query(async ({ ctx }) => {
    checkAdminRateLimit(ctx);
    return await getWeeklyPostTourReviewMetric();
  })
});

// server/routes/search.ts
import { z as z29 } from "zod";

// server/db/search.ts
init_connection();
init_schema();
import { sql as sql24 } from "drizzle-orm";
function escapeLike(str) {
  return str.replace(/[%_\\]/g, "\\$&");
}
async function globalSearch(query) {
  const db = await getDb();
  if (!db) {
    return { bookings: [], leads: [], reviews: [], tours: [] };
  }
  const pattern = `%${escapeLike(query)}%`;
  const [bookingResults, leadResults, reviewResults, tourResults] = await Promise.all([
    db.select({
      id: bookings.id,
      contactName: bookings.contactName,
      contactEmail: bookings.contactEmail,
      status: bookings.status,
      createdAt: bookings.createdAt
    }).from(bookings).where(
      sql24`(${bookings.contactName} LIKE ${pattern} OR ${bookings.contactEmail} LIKE ${pattern})`
    ).limit(5),
    db.select({
      id: leads.id,
      name: leads.name,
      email: leads.email,
      phone: leads.phone,
      status: leads.status,
      score: leads.score,
      createdAt: leads.createdAt
    }).from(leads).where(
      sql24`(${leads.name} LIKE ${pattern} OR ${leads.email} LIKE ${pattern} OR ${leads.phone} LIKE ${pattern})`
    ).limit(5),
    db.select({
      id: reviews.id,
      name: reviews.name,
      rating: reviews.rating,
      text: reviews.text,
      isApproved: reviews.isApproved,
      createdAt: reviews.createdAt
    }).from(reviews).where(
      sql24`(${reviews.name} LIKE ${pattern} OR ${reviews.text} LIKE ${pattern})`
    ).limit(5),
    db.select({
      id: tours.id,
      name: tours.name,
      slug: tours.slug,
      price: tours.price,
      isActive: tours.isActive
    }).from(tours).where(
      sql24`(${tours.name} LIKE ${pattern} OR ${tours.slug} LIKE ${pattern})`
    ).limit(5)
  ]);
  return {
    bookings: bookingResults,
    leads: leadResults,
    reviews: reviewResults,
    tours: tourResults
  };
}

// server/routes/search.ts
var searchRouter = router({
  global: secureProtectedProcedure.input(
    z29.object({
      query: z29.string().min(2).max(200)
    })
  ).query(async ({ input }) => {
    return await globalSearch(input.query);
  })
});

// server/stripeSessionChecker.ts
init_db();
var FIVE_MINUTES_MS = 5 * 60 * 1e3;
var _intervalId = null;
function startSessionChecker(intervalMs = 3e5) {
  if (!process.env.STRIPE_SECRET_KEY) {
    console.log(
      "[SessionChecker] STRIPE_SECRET_KEY not set \u2014 checker disabled"
    );
    return;
  }
  if (_intervalId) {
    return;
  }
  console.log(
    `[SessionChecker] Starting background checker (interval: ${intervalMs / 1e3}s)`
  );
  _intervalId = setInterval(async () => {
    try {
      const pendingPayments = await getAllPendingPayments();
      const now = Date.now();
      const eligiblePayments = pendingPayments.filter((p) => {
        if (!p.createdAt) return false;
        const createdTime = new Date(p.createdAt).getTime();
        return now - createdTime > FIVE_MINUTES_MS;
      });
      if (eligiblePayments.length === 0) {
        return;
      }
      console.log(
        `[SessionChecker] Checking ${eligiblePayments.length} pending payment(s)...`
      );
      let completed = 0;
      for (const payment of eligiblePayments) {
        if (!payment.stripeSessionId) continue;
        try {
          const result = await verifyAndCompleteSession(
            payment.stripeSessionId
          );
          if (result.paymentStatus === "paid" && !result.alreadyCompleted) {
            completed++;
          }
        } catch (err) {
          console.error(
            `[SessionChecker] Error checking payment #${payment.id}:`,
            err
          );
        }
      }
      console.log(
        `[SessionChecker] Checked ${eligiblePayments.length} pending payments, ${completed} completed`
      );
    } catch (err) {
      console.error("[SessionChecker] Error in session checker loop:", err);
    }
  }, intervalMs);
}

// server/reminderScheduler.ts
init_db();
init_postTourReviewService();
var ONE_HOUR = 60 * 60 * 1e3;
var FIFTEEN_MINUTES = 15 * 60 * 1e3;
async function checkStaleLeads() {
  try {
    const staleLeads = await getStaleNewLeads();
    for (const lead of staleLeads) {
      console.warn(
        `[LeadFollowup] Lead ${lead.name} (${lead.email}) has been new for 48h+`
      );
    }
    return staleLeads.length;
  } catch (err) {
    console.error("[LeadFollowup] Failed to check stale leads:", err);
    captureException(err);
    return 0;
  }
}
async function checkColdLeads() {
  try {
    const coldLeads = await getColdContactedLeads();
    for (const lead of coldLeads) {
      console.warn(
        `[LeadFollowup] Cold lead ${lead.name} (${lead.email}) \u2014 contacted but no update for 5+ days`
      );
    }
    return coldLeads.length;
  } catch (err) {
    console.error("[LeadFollowup] Failed to check cold leads:", err);
    captureException(err);
    return 0;
  }
}
async function checkMaintenanceAlerts() {
  try {
    const items = await getInventoryNeedingMaintenance(7);
    for (const item of items) {
      const dateStr = item.nextMaintenanceDate ? item.nextMaintenanceDate.toISOString().split("T")[0] : "unknown";
      console.warn(
        `[Maintenance] ${item.name} due for maintenance on ${dateStr}`
      );
    }
    return items.length;
  } catch (err) {
    console.error("[Maintenance] Failed to check maintenance alerts:", err);
    captureException(err);
    return 0;
  }
}
async function checkOverdueTasks() {
  try {
    const tasks = await getOverdueTasks();
    for (const task of tasks) {
      const dueStr = task.dueDate ? task.dueDate.toISOString().split("T")[0] : "no date";
      console.warn(
        `[CRM] Overdue task: ${task.type} for customer ${task.customerId}, due ${dueStr}`
      );
    }
    return tasks.length;
  } catch (err) {
    console.error("[CRM] Failed to check overdue tasks:", err);
    captureException(err);
    return 0;
  }
}
var _lastDailySummaryDate = null;
async function generateDailySummary() {
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  if (_lastDailySummaryDate === today) return;
  const currentHour = (/* @__PURE__ */ new Date()).getUTCHours();
  if (currentHour !== 7 && _lastDailySummaryDate !== null) return;
  try {
    const [pendingBookings, newLeads, upcomingTours, pendingReviews] = await Promise.all([
      getPendingBookingCount(),
      getNewLeadCount(24),
      getUpcomingTourCount(48),
      getPendingReviewCount()
    ]);
    console.log(
      `[DailySummary] Pending bookings: ${pendingBookings}, New leads: ${newLeads}, Upcoming tours: ${upcomingTours}, Pending reviews: ${pendingReviews}`
    );
    _lastDailySummaryDate = today;
  } catch (err) {
    console.error("[DailySummary] Failed to generate summary:", err);
    captureException(err);
  }
}
async function processReminders2() {
  let remindersSent = 0;
  let feedbackSent = 0;
  let checked = 0;
  try {
    const needReminder = await getBookingsNeedingReminder();
    checked += needReminder.length;
    for (const booking of needReminder) {
      try {
        const success = await sendBookingReminder({
          customerName: booking.contactName,
          customerEmail: booking.contactEmail ?? "",
          tourDate: booking.arrivalDate?.toISOString() ?? "",
          tourType: "Custom Tour",
          groupSize: booking.numberOfAdults + (booking.numberOfChildren ?? 0),
          pickupLocation: booking.pickupPoint,
          pickupTime: "08:00",
          specialRequests: booking.specialRequests ?? void 0,
          bookingId: `WIRO-${booking.id}`
        });
        if (success) {
          await markReminderSent(booking.id);
          remindersSent++;
        }
      } catch (err) {
        console.error(
          `[Reminder Scheduler] Failed to send reminder for booking #${booking.id}:`,
          err
        );
        captureException(err);
      }
    }
    const needFeedback = await getBookingsNeedingFeedback();
    checked += needFeedback.length;
    for (const booking of needFeedback) {
      try {
        const success = await sendPostTourFeedback({
          customerName: booking.contactName,
          customerEmail: booking.contactEmail ?? "",
          tourDate: booking.departureDate?.toISOString() ?? "",
          tourType: "Custom Tour",
          groupSize: booking.numberOfAdults + (booking.numberOfChildren ?? 0),
          pickupLocation: booking.pickupPoint,
          pickupTime: "08:00",
          specialRequests: booking.specialRequests ?? void 0,
          bookingId: `WIRO-${booking.id}`
        });
        if (success) {
          await markFeedbackSent(booking.id);
          feedbackSent++;
        }
      } catch (err) {
        console.error(
          `[Reminder Scheduler] Failed to send feedback request for booking #${booking.id}:`,
          err
        );
        captureException(err);
      }
    }
  } catch (err) {
    console.error("[Reminder Scheduler] Error during processing:", err);
    captureException(err);
  }
  console.log(
    `[Reminder Scheduler] Checked ${checked} bookings, sent ${remindersSent} reminders, ${feedbackSent} feedback requests`
  );
}
async function hourlyTick() {
  await processReminders2();
  try {
    const result = await processDuePostTourReviewRequests();
    if (result.sent > 0) {
      console.log(
        `[PostTourReview] Processed ${result.processed}, sent ${result.sent}, pending ${result.pending}`
      );
    }
  } catch (err) {
    console.error(
      "[PostTourReview] Failed to process due review requests:",
      err
    );
    captureException(err);
  }
  const staleCount = await checkStaleLeads();
  const coldCount = await checkColdLeads();
  if (staleCount > 0 || coldCount > 0) {
    console.log(
      `[LeadFollowup] ${staleCount} stale leads, ${coldCount} cold leads found`
    );
  }
  await checkMaintenanceAlerts();
  await checkOverdueTasks();
  await generateDailySummary();
}
var _schedulerTimer = null;
var _reviewSchedulerTimer = null;
function startReminderScheduler() {
  if (_schedulerTimer) return;
  console.log("[Reminder Scheduler] Starting (runs every hour)");
  setTimeout(() => {
    hourlyTick().catch((err) => {
      console.error("[Reminder Scheduler] Initial run failed:", err);
      captureException(err);
    });
  }, 1e4);
  _schedulerTimer = setInterval(() => {
    hourlyTick().catch((err) => {
      console.error("[Reminder Scheduler] Scheduled run failed:", err);
      captureException(err);
    });
  }, ONE_HOUR);
  if (_reviewSchedulerTimer) return;
  console.log(
    "[Reminder Scheduler] Starting post-tour WhatsApp review loop (every 15 minutes)"
  );
  _reviewSchedulerTimer = setInterval(() => {
    processPendingPostTourReviewRequests().catch((err) => {
      console.error("[PostTourReview] Scheduled run failed:", err);
      captureException(err);
    });
  }, FIFTEEN_MINUTES);
  setTimeout(() => {
    processPendingPostTourReviewRequests().catch((err) => {
      console.error("[PostTourReview] Initial run failed:", err);
      captureException(err);
    });
  }, 15e3);
}

// server/routers.ts
if (process.env.NODE_ENV !== "test" && !process.env.VERCEL) {
  startSessionChecker();
  startReminderScheduler();
}
var appRouter = router({
  system: systemRouter,
  auth: authRouter,
  booking: bookingRouter,
  agent: agentRouter,
  lead: leadRouter,
  financial: financialRouter,
  gallery: galleryRouter,
  review: reviewRouter,
  payment: paymentRouter,
  tour: tourRouter,
  blog: blogRouter,
  newsletter: newsletterRouter,
  health: healthRouter,
  crm: crmRouter,
  admin: adminRouter,
  settings: settingsRouter,
  dashboard: dashboardRouter,
  stats: statsRouter,
  bookingDraft: bookingDraftRouter,
  analytics: analyticsRouter,
  package: packageRouter,
  accounting: accountingRouter,
  inventory: inventoryRouter,
  estimate: estimateRouter,
  abandoned: abandonedRouter,
  availability: availabilityRouter,
  tripPhotos: tripPhotosRouter,
  googleReviews: googleReviewsRouter,
  whatsapp: whatsappAdminRouter,
  leadScoring: leadScoringRouter,
  postTourEmail: postTourEmailRouter,
  postTourReview: postTourReviewRouter,
  search: searchRouter
});

// server/productionSecurity.ts
import helmet from "helmet";
var productionHelmetOptions = {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "https://plausible.io"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      imgSrc: ["'self'", "data:", "blob:", "https:"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      connectSrc: ["'self'", "https://plausible.io", "https://wa.me"],
      // Contact embeds WIRO's location through this exact Google Maps origin.
      frameSrc: ["https://www.google.com"],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      formAction: ["'self'"]
    }
  },
  // The site intentionally renders images hosted on approved external CDNs.
  crossOriginEmbedderPolicy: false
};
function productionSecurityMiddleware() {
  return helmet(productionHelmetOptions);
}

// shared/rentalContent.ts
var RENTAL_META = {
  title: "Car Rental Chiang Mai \u2014 Self-Drive Cars & 4x4",
  description: "Ask WIRO about car rental in Chiang Mai with Hebrew or English planning. Confirm vehicle availability, insurance, deposit, mileage and pickup terms before booking."
};
var RENTAL_CONTENT = {
  intro: {
    en: "Planning to drive around Northern Thailand? Ask WIRO about a car or 4x4 rental for your dates, with Hebrew or English help planning your inquiry.",
    he: "\u05DE\u05EA\u05DB\u05E0\u05E0\u05D9\u05DD \u05DC\u05E0\u05D4\u05D5\u05D2 \u05D1\u05E6\u05E4\u05D5\u05DF \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3? \u05E9\u05D0\u05DC\u05D5 \u05D0\u05EA WIRO \u05E2\u05DC \u05D4\u05E9\u05DB\u05E8\u05EA \u05E8\u05DB\u05D1 \u05D0\u05D5 4x4 \u05DC\u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD \u05E9\u05DC\u05DB\u05DD, \u05E2\u05DD \u05E2\u05D6\u05E8\u05D4 \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA \u05D0\u05D5 \u05D1\u05D0\u05E0\u05D2\u05DC\u05D9\u05EA \u05D1\u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05E4\u05E0\u05D9\u05D9\u05D4."
  },
  confirmation: {
    en: "Vehicle preferences are a starting point for your inquiry, not confirmed stock. Request a written quote identifying the rental provider, vehicle, total price and terms before booking.",
    he: "\u05D4\u05E2\u05D3\u05E4\u05D5\u05EA \u05D4\u05E8\u05DB\u05D1 \u05D4\u05DF \u05E0\u05E7\u05D5\u05D3\u05EA \u05E4\u05EA\u05D9\u05D7\u05D4 \u05DC\u05E4\u05E0\u05D9\u05D9\u05D4 \u05D5\u05D0\u05D9\u05E0\u05DF \u05D0\u05D9\u05E9\u05D5\u05E8 \u05DE\u05DC\u05D0\u05D9. \u05D1\u05E7\u05E9\u05D5 \u05D4\u05E6\u05E2\u05D4 \u05DB\u05EA\u05D5\u05D1\u05D4 \u05E2\u05DD \u05E9\u05DD \u05D7\u05D1\u05E8\u05EA \u05D4\u05D4\u05E9\u05DB\u05E8\u05D4, \u05D4\u05E8\u05DB\u05D1, \u05D4\u05DE\u05D7\u05D9\u05E8 \u05D4\u05DB\u05D5\u05DC\u05DC \u05D5\u05D4\u05EA\u05E0\u05D0\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4."
  },
  questions: [
    {
      title: ["Insurance and excess", "\u05D1\u05D9\u05D8\u05D5\u05D7 \u05D5\u05D4\u05E9\u05EA\u05EA\u05E4\u05D5\u05EA \u05E2\u05E6\u05DE\u05D9\u05EA"],
      desc: [
        "Ask which insurance is included, what is excluded and the excess payable after damage or theft.",
        "\u05E9\u05D0\u05DC\u05D5 \u05D0\u05D9\u05D6\u05D4 \u05D1\u05D9\u05D8\u05D5\u05D7 \u05DB\u05DC\u05D5\u05DC, \u05DE\u05D4 \u05DE\u05D5\u05D7\u05E8\u05D2 \u05D5\u05DE\u05D4 \u05D4\u05D4\u05E9\u05EA\u05EA\u05E4\u05D5\u05EA \u05D4\u05E2\u05E6\u05DE\u05D9\u05EA \u05D1\u05DE\u05E7\u05E8\u05D4 \u05E0\u05D6\u05E7 \u05D0\u05D5 \u05D2\u05E0\u05D9\u05D1\u05D4."
      ]
    },
    {
      title: ["Deposit and payment", "\u05E4\u05D9\u05E7\u05D3\u05D5\u05DF \u05D5\u05EA\u05E9\u05DC\u05D5\u05DD"],
      desc: [
        "Confirm the deposit, accepted payment methods, refund conditions and any prepayment before agreeing.",
        "\u05D0\u05E9\u05E8\u05D5 \u05D0\u05EA \u05D4\u05E4\u05D9\u05E7\u05D3\u05D5\u05DF, \u05D0\u05DE\u05E6\u05E2\u05D9 \u05D4\u05EA\u05E9\u05DC\u05D5\u05DD, \u05EA\u05E0\u05D0\u05D9 \u05D4\u05D4\u05D7\u05D6\u05E8 \u05D5\u05DB\u05DC \u05EA\u05E9\u05DC\u05D5\u05DD \u05DE\u05E8\u05D0\u05E9 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05E1\u05DB\u05DE\u05D4."
      ]
    },
    {
      title: ["Mileage and permitted routes", "\u05E7\u05D9\u05DC\u05D5\u05DE\u05D8\u05E8\u05D9\u05DD \u05D5\u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05DE\u05D5\u05EA\u05E8\u05D9\u05DD"],
      desc: [
        "Confirm mileage limits and where the vehicle may be driven. A 4x4 label does not confirm permission for off-road use.",
        "\u05D0\u05E9\u05E8\u05D5 \u05DE\u05D2\u05D1\u05DC\u05EA \u05E7\u05D9\u05DC\u05D5\u05DE\u05D8\u05E8\u05D9\u05DD \u05D5\u05D4\u05D9\u05DB\u05DF \u05DE\u05D5\u05EA\u05E8 \u05DC\u05E0\u05E1\u05D5\u05E2. \u05D4\u05DB\u05D9\u05EA\u05D5\u05D1 4x4 \u05D0\u05D9\u05E0\u05D5 \u05D0\u05D9\u05E9\u05D5\u05E8 \u05DC\u05E0\u05D4\u05D9\u05D2\u05EA \u05E9\u05D8\u05D7."
      ]
    },
    {
      title: ["Pickup and return", "\u05D0\u05D9\u05E1\u05D5\u05E3 \u05D5\u05D4\u05D7\u05D6\u05E8\u05D4"],
      desc: [
        "Share your hotel or airport plans and confirm pickup, return times and any delivery charges.",
        "\u05E9\u05EA\u05E4\u05D5 \u05E4\u05E8\u05D8\u05D9 \u05DE\u05DC\u05D5\u05DF \u05D0\u05D5 \u05E9\u05D3\u05D4 \u05EA\u05E2\u05D5\u05E4\u05D4 \u05D5\u05D0\u05E9\u05E8\u05D5 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05D5\u05E9\u05E2\u05D5\u05EA \u05D0\u05D9\u05E1\u05D5\u05E3 \u05D5\u05D4\u05D7\u05D6\u05E8\u05D4 \u05D5\u05DB\u05DC \u05E2\u05DC\u05D5\u05EA \u05DE\u05E1\u05D9\u05E8\u05D4."
      ]
    },
    {
      title: ["Driver and vehicle requirements", "\u05D3\u05E8\u05D9\u05E9\u05D5\u05EA \u05E0\u05D4\u05D2 \u05D5\u05E8\u05DB\u05D1"],
      desc: [
        "Ask the provider which driving documents, age conditions, transmission and seating options apply to your dates.",
        "\u05E9\u05D0\u05DC\u05D5 \u05D0\u05EA \u05D7\u05D1\u05E8\u05EA \u05D4\u05D4\u05E9\u05DB\u05E8\u05D4 \u05D0\u05D9\u05DC\u05D5 \u05DE\u05E1\u05DE\u05DB\u05D9 \u05E0\u05D4\u05D9\u05D2\u05D4, \u05EA\u05E0\u05D0\u05D9 \u05D2\u05D9\u05DC, \u05EA\u05D9\u05D1\u05EA \u05D4\u05D9\u05DC\u05D5\u05DB\u05D9\u05DD \u05D5\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D9\u05E9\u05D9\u05D1\u05D4 \u05D7\u05DC\u05D9\u05DD \u05D1\u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD \u05E9\u05DC\u05DB\u05DD."
      ]
    },
    {
      title: ["Condition and equipment", "\u05DE\u05E6\u05D1 \u05D4\u05E8\u05DB\u05D1 \u05D5\u05E6\u05D9\u05D5\u05D3"],
      desc: [
        "Confirm the specific vehicle and equipment, inspect its condition at pickup and record any existing damage with the provider.",
        "\u05D0\u05E9\u05E8\u05D5 \u05D0\u05EA \u05D4\u05E8\u05DB\u05D1 \u05D5\u05D4\u05E6\u05D9\u05D5\u05D3 \u05D4\u05E1\u05E4\u05E6\u05D9\u05E4\u05D9\u05D9\u05DD, \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05DE\u05E6\u05D1\u05D5 \u05D1\u05D0\u05D9\u05E1\u05D5\u05E3 \u05D5\u05EA\u05E2\u05D3\u05D5 \u05E2\u05DD \u05D7\u05D1\u05E8\u05EA \u05D4\u05D4\u05E9\u05DB\u05E8\u05D4 \u05E0\u05D6\u05E7 \u05E7\u05D9\u05D9\u05DD."
      ]
    }
  ]
};

// shared/homeContent.ts
var HOME_META = {
  title: "Private Chiang Mai 4x4 Tours | WIRO 4x4",
  description: "Plan a private 4x4 tour from Chiang Mai with WIRO. Explore Northern Thailand with Hebrew or English planning and kosher-friendly meal options to confirm."
};
var HOME_HERO = {
  en: {
    title: "Private 4x4 tours",
    emphasis: "from Chiang Mai.",
    intro: "Explore Northern Thailand by Jeep with a route, pickup and pace planned around your group.",
    planning: "Send your dates, group size and pickup area, plus any kosher, Shabbat or Hebrew-guide needs. Confirm availability and arrangements before booking."
  },
  he: {
    title: "\u05D8\u05D9\u05D5\u05DC\u05D9 \u05D2\u05F3\u05D9\u05E4\u05D9\u05DD \u05E4\u05E8\u05D8\u05D9\u05D9\u05DD",
    emphasis: "\u05DE\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9.",
    intro: "\u05D2\u05DC\u05D5 \u05D0\u05EA \u05E6\u05E4\u05D5\u05DF \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3 \u05D1\u05D2\u05F3\u05D9\u05E4, \u05E2\u05DD \u05DE\u05E1\u05DC\u05D5\u05DC, \u05D0\u05D9\u05E1\u05D5\u05E3 \u05D5\u05E7\u05E6\u05D1 \u05E9\u05DE\u05EA\u05D5\u05DB\u05E0\u05E0\u05D9\u05DD \u05E1\u05D1\u05D9\u05D1 \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E9\u05DC\u05DB\u05DD.",
    planning: "\u05E9\u05DC\u05D7\u05D5 \u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD, \u05DE\u05E1\u05E4\u05E8 \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D5\u05D0\u05D6\u05D5\u05E8 \u05D0\u05D9\u05E1\u05D5\u05E3, \u05D5\u05E6\u05D9\u05D9\u05E0\u05D5 \u05E6\u05E8\u05DB\u05D9 \u05DB\u05E9\u05E8\u05D5\u05EA, \u05E9\u05D1\u05EA \u05D0\u05D5 \u05DE\u05D3\u05E8\u05D9\u05DA \u05D3\u05D5\u05D1\u05E8 \u05E2\u05D1\u05E8\u05D9\u05EA. \u05D0\u05E9\u05E8\u05D5 \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05D5\u05E1\u05D9\u05D3\u05D5\u05E8\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4."
  }
};

// server/seoMiddleware.ts
import fs3 from "node:fs";
import path from "node:path";
init_tours();
init_blog();

// shared/blog/additionalHardcodedPosts.ts
function getAdditionalHardcodedPosts(t2) {
  return {
    "off-road-adventure-guide": {
      title: t2(
        "What to Expect on a 4x4 Off-Road Tour",
        "\u05DE\u05D4 \u05DC\u05E6\u05E4\u05D5\u05EA \u05DE\u05D8\u05D9\u05D5\u05DC \u05E9\u05D8\u05D7 \u05D1-4x4"
      ),
      date: t2("December 7, 2024", "7 \u05D3\u05E6\u05DE\u05D1\u05E8 2024"),
      readTime: t2("5 min read", "5 \u05D3\u05E7\u05D5\u05EA \u05E7\u05E8\u05D9\u05D0\u05D4"),
      image: "/images/optimized/offroad_trail_driving-md.webp",
      content: t2(
        `# What to Expect on a Private 4x4 Tour in Chiang Mai

A 4x4 day is not simply a faster way to reach a viewpoint. The vehicle lets a local guide connect mountain roads, farming areas, forest tracks, waterfalls, and village stops that would be difficult to combine by ordinary car. The best route is flexible: road conditions, rain, visibility, and the group's comfort all shape the day.

## Before the tour

Tell the operator about children, older travelers, mobility needs, food requirements, and anyone who becomes uncomfortable on winding roads. Ask what is included, whether the trip is private, how long the driving sections are, and where hotel pickup is available.

For WIRO trips, confirm the exact route and kosher-friendly meal plan before the day. Start with the [full tour list](/tours), then ask for a route matched to your group.

## What to wear and bring

- Closed shoes with useful grip
- Light, quick-drying clothes
- A warm layer for higher elevations
- Sun protection and insect repellent
- A reusable water bottle
- Personal medicine and motion-sickness medicine if needed
- A waterproof pouch for your phone during the rainy season

Keep luggage small. A light day bag is easier to secure inside the vehicle and carry during short walks.

## How weather changes the route

Northern Thailand's mountain weather can change quickly. Rain may make a track muddy or unsafe, while low cloud can hide a viewpoint. A responsible guide may shorten, reverse, or replace part of the route. That is good risk management, not a missed promise.

The dry season usually offers firmer tracks, while the green season brings fuller waterfalls and lush scenery. Neither season guarantees a specific road condition. Follow the driver's instructions and never pressure the team to use a closed or unsafe section.

## Guided tour or self-drive?

Self-driving can suit experienced travelers who understand local road rules, vehicle insurance, mountain driving, and recovery procedures. A guided private tour is usually simpler for visitors: the guide handles navigation, changing conditions, local communication, and timing.

If you want a wilder day, look at the [Mae Wang Jungle Wilderness route](/tours/mae-wang-jungle-wilderness). Families or first-time visitors can request gentler tracks and more scenic stops.

## A good 4x4 day

Expect an early start, several driving sections, short walks, photo stops, and a relaxed meal break. The aim is not to drive aggressively. It is to reach quieter landscapes safely and leave enough time to meet people and enjoy the place.

[Contact WIRO 4x4](/contact) with your dates, group size, ages, and preferred pace. The team can suggest a realistic route and confirm current conditions before departure.`,
        `# \u05DC\u05DE\u05D4 \u05DC\u05E6\u05E4\u05D5\u05EA \u05DE\u05D8\u05D9\u05D5\u05DC 4x4 \u05E4\u05E8\u05D8\u05D9 \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9

\u05D8\u05D9\u05D5\u05DC 4x4 \u05D4\u05D5\u05D0 \u05DC\u05D0 \u05E8\u05E7 \u05D3\u05E8\u05DA \u05DE\u05D4\u05D9\u05E8\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05DC\u05D4\u05D2\u05D9\u05E2 \u05DC\u05EA\u05E6\u05E4\u05D9\u05EA. \u05D4\u05E8\u05DB\u05D1 \u05DE\u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D3\u05E8\u05D9\u05DA \u05DE\u05E7\u05D5\u05DE\u05D9 \u05DC\u05D7\u05D1\u05E8 \u05D1\u05D9\u05DF \u05DB\u05D1\u05D9\u05E9\u05D9 \u05D4\u05E8\u05D9\u05DD, \u05D0\u05D6\u05D5\u05E8\u05D9 \u05D7\u05E7\u05DC\u05D0\u05D5\u05EA, \u05E9\u05D1\u05D9\u05DC\u05D9 \u05D9\u05E2\u05E8, \u05DE\u05E4\u05DC\u05D9\u05DD \u05D5\u05DB\u05E4\u05E8\u05D9\u05DD \u05E9\u05E7\u05E9\u05D4 \u05DC\u05E9\u05DC\u05D1 \u05D1\u05E8\u05DB\u05D1 \u05E8\u05D2\u05D9\u05DC. \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05D8\u05D5\u05D1 \u05D1\u05D9\u05D5\u05EA\u05E8 \u05E0\u05E9\u05D0\u05E8 \u05D2\u05DE\u05D9\u05E9: \u05DE\u05E6\u05D1 \u05D4\u05D3\u05E8\u05DA, \u05D4\u05D2\u05E9\u05DD, \u05D4\u05E8\u05D0\u05D5\u05EA \u05D5\u05D4\u05E0\u05D5\u05D7\u05D5\u05EA \u05E9\u05DC \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05DE\u05E9\u05E4\u05D9\u05E2\u05D9\u05DD \u05E2\u05DC \u05D4\u05D9\u05D5\u05DD.

## \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D8\u05D9\u05D5\u05DC

\u05E1\u05E4\u05E8\u05D5 \u05DC\u05DE\u05E4\u05E2\u05D9\u05DC \u05E2\u05DC \u05D9\u05DC\u05D3\u05D9\u05DD, \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05DE\u05D1\u05D5\u05D2\u05E8\u05D9\u05DD, \u05DE\u05D2\u05D1\u05DC\u05D5\u05EA \u05EA\u05E0\u05D5\u05E2\u05D4, \u05D3\u05E8\u05D9\u05E9\u05D5\u05EA \u05DE\u05D6\u05D5\u05DF \u05D5\u05DB\u05DC \u05DE\u05D9 \u05E9\u05E8\u05D2\u05D9\u05E9 \u05DC\u05DB\u05D1\u05D9\u05E9\u05D9\u05DD \u05DE\u05E4\u05D5\u05EA\u05DC\u05D9\u05DD. \u05E9\u05D0\u05DC\u05D5 \u05DE\u05D4 \u05DB\u05DC\u05D5\u05DC, \u05D4\u05D0\u05DD \u05D4\u05D8\u05D9\u05D5\u05DC \u05E4\u05E8\u05D8\u05D9, \u05DB\u05DE\u05D4 \u05D6\u05DE\u05DF \u05E0\u05DE\u05E9\u05DB\u05D9\u05DD \u05E7\u05D8\u05E2\u05D9 \u05D4\u05E0\u05D4\u05D9\u05D2\u05D4 \u05D5\u05DE\u05D0\u05D9\u05DC\u05D5 \u05DE\u05DC\u05D5\u05E0\u05D5\u05EA \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E7\u05D1\u05DC \u05D0\u05D9\u05E1\u05D5\u05E3.

\u05D1\u05D8\u05D9\u05D5\u05DC\u05D9 WIRO \u05D7\u05E9\u05D5\u05D1 \u05DC\u05D0\u05E9\u05E8 \u05DE\u05E8\u05D0\u05E9 \u05D0\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D5\u05D0\u05EA \u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05D0\u05D5\u05DB\u05DC \u05D4\u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9 \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA. \u05D4\u05EA\u05D7\u05D9\u05DC\u05D5 \u05D1[\u05E8\u05E9\u05D9\u05DE\u05EA \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD](/tours) \u05D5\u05D1\u05E7\u05E9\u05D5 \u05DE\u05E1\u05DC\u05D5\u05DC \u05E9\u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E9\u05DC\u05DB\u05DD.

## \u05DE\u05D4 \u05DC\u05DC\u05D1\u05D5\u05E9 \u05D5\u05DC\u05D4\u05D1\u05D9\u05D0

- \u05E0\u05E2\u05DC\u05D9\u05D9\u05DD \u05E1\u05D2\u05D5\u05E8\u05D5\u05EA \u05E2\u05DD \u05D0\u05D7\u05D9\u05D6\u05D4 \u05D8\u05D5\u05D1\u05D4
- \u05D1\u05D2\u05D3\u05D9\u05DD \u05E7\u05DC\u05D9\u05DD \u05E9\u05DE\u05EA\u05D9\u05D9\u05D1\u05E9\u05D9\u05DD \u05DE\u05D4\u05E8
- \u05E9\u05DB\u05D1\u05D4 \u05D7\u05DE\u05D4 \u05DC\u05D0\u05D6\u05D5\u05E8\u05D9\u05DD \u05D4\u05D2\u05D1\u05D5\u05D4\u05D9\u05DD
- \u05D4\u05D2\u05E0\u05D4 \u05DE\u05D4\u05E9\u05DE\u05E9 \u05D5\u05D7\u05D5\u05DE\u05E8 \u05E0\u05D2\u05D3 \u05D9\u05EA\u05D5\u05E9\u05D9\u05DD
- \u05D1\u05E7\u05D1\u05D5\u05E7 \u05DE\u05D9\u05DD \u05E8\u05D1-\u05E4\u05E2\u05DE\u05D9
- \u05EA\u05E8\u05D5\u05E4\u05D5\u05EA \u05D0\u05D9\u05E9\u05D9\u05D5\u05EA \u05D5\u05EA\u05E8\u05D5\u05E4\u05D4 \u05E0\u05D2\u05D3 \u05D1\u05D7\u05D9\u05DC\u05D4 \u05D1\u05DE\u05D9\u05D3\u05EA \u05D4\u05E6\u05D5\u05E8\u05DA
- \u05E0\u05E8\u05EA\u05D9\u05E7 \u05E2\u05DE\u05D9\u05D3 \u05DC\u05DE\u05D9\u05DD \u05DC\u05D8\u05DC\u05E4\u05D5\u05DF \u05D1\u05E2\u05D5\u05E0\u05D4 \u05D4\u05D2\u05E9\u05D5\u05DE\u05D4

\u05E2\u05D3\u05D9\u05E3 \u05EA\u05D9\u05E7 \u05D9\u05D5\u05DD \u05E7\u05D8\u05DF \u05E9\u05E7\u05DC \u05DC\u05D0\u05D1\u05D8\u05D7 \u05D1\u05E8\u05DB\u05D1 \u05D5\u05DC\u05E7\u05D7\u05EA \u05DC\u05D4\u05DC\u05D9\u05DB\u05D5\u05EA \u05E7\u05E6\u05E8\u05D5\u05EA.

## \u05D0\u05D9\u05DA \u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05DE\u05E9\u05E0\u05D4 \u05D0\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC

\u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05D1\u05D4\u05E8\u05D9\u05DD \u05E9\u05DC \u05E6\u05E4\u05D5\u05DF \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3 \u05D9\u05DB\u05D5\u05DC \u05DC\u05D4\u05E9\u05EA\u05E0\u05D5\u05EA \u05D1\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05D2\u05E9\u05DD \u05E2\u05DC\u05D5\u05DC \u05DC\u05D4\u05E4\u05D5\u05DA \u05E9\u05D1\u05D9\u05DC \u05DC\u05D1\u05D5\u05E6\u05D9 \u05D0\u05D5 \u05DC\u05D0 \u05D1\u05D8\u05D5\u05D7, \u05D5\u05E2\u05E0\u05E0\u05D9\u05DD \u05E0\u05DE\u05D5\u05DB\u05D9\u05DD \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D4\u05E1\u05EA\u05D9\u05E8 \u05EA\u05E6\u05E4\u05D9\u05EA. \u05DE\u05D3\u05E8\u05D9\u05DA \u05D0\u05D7\u05E8\u05D0\u05D9 \u05E2\u05E9\u05D5\u05D9 \u05DC\u05E7\u05E6\u05E8, \u05DC\u05D4\u05E4\u05D5\u05DA \u05D0\u05D5 \u05DC\u05D4\u05D7\u05DC\u05D9\u05E3 \u05D7\u05DC\u05E7 \u05DE\u05D4\u05DE\u05E1\u05DC\u05D5\u05DC. \u05D6\u05D5 \u05D4\u05D7\u05DC\u05D8\u05EA \u05D1\u05D8\u05D9\u05D7\u05D5\u05EA \u05E0\u05DB\u05D5\u05E0\u05D4.

\u05D1\u05E2\u05D5\u05E0\u05D4 \u05D4\u05D9\u05D1\u05E9\u05D4 \u05D4\u05E9\u05D1\u05D9\u05DC\u05D9\u05DD \u05D1\u05D3\u05E8\u05DA \u05DB\u05DC\u05DC \u05D9\u05E6\u05D9\u05D1\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8, \u05D5\u05D1\u05E2\u05D5\u05E0\u05D4 \u05D4\u05D9\u05E8\u05D5\u05E7\u05D4 \u05D4\u05DE\u05E4\u05DC\u05D9\u05DD \u05DE\u05DC\u05D0\u05D9\u05DD \u05D5\u05D4\u05E0\u05D5\u05E3 \u05E9\u05D5\u05E4\u05E2. \u05D0\u05E3 \u05E2\u05D5\u05E0\u05D4 \u05DC\u05D0 \u05DE\u05D1\u05D8\u05D9\u05D7\u05D4 \u05DE\u05E6\u05D1 \u05D3\u05E8\u05DA \u05DE\u05E1\u05D5\u05D9\u05DD. \u05D4\u05E7\u05E9\u05D9\u05D1\u05D5 \u05DC\u05E0\u05D4\u05D2 \u05D5\u05D0\u05DC \u05EA\u05DC\u05D7\u05E6\u05D5 \u05DC\u05D4\u05D9\u05DB\u05E0\u05E1 \u05DC\u05E7\u05D8\u05E2 \u05E1\u05D2\u05D5\u05E8 \u05D0\u05D5 \u05DE\u05E1\u05D5\u05DB\u05DF.

## \u05D8\u05D9\u05D5\u05DC \u05DE\u05D5\u05D3\u05E8\u05DA \u05D0\u05D5 \u05E0\u05D4\u05D9\u05D2\u05D4 \u05E2\u05E6\u05DE\u05D9\u05EA?

\u05E0\u05D4\u05D9\u05D2\u05D4 \u05E2\u05E6\u05DE\u05D9\u05EA \u05D9\u05DB\u05D5\u05DC\u05D4 \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05DC\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05DE\u05E0\u05D5\u05E1\u05D9\u05DD \u05E9\u05DE\u05D1\u05D9\u05E0\u05D9\u05DD \u05D0\u05EA \u05D7\u05D5\u05E7\u05D9 \u05D4\u05D3\u05E8\u05DA, \u05D1\u05D9\u05D8\u05D5\u05D7 \u05D4\u05E8\u05DB\u05D1, \u05E0\u05D4\u05D9\u05D2\u05EA \u05D4\u05E8\u05D9\u05DD \u05D5\u05D7\u05D9\u05DC\u05D5\u05E5. \u05DC\u05E8\u05D5\u05D1 \u05D4\u05DE\u05D1\u05E7\u05E8\u05D9\u05DD \u05D8\u05D9\u05D5\u05DC \u05E4\u05E8\u05D8\u05D9 \u05DE\u05D5\u05D3\u05E8\u05DA \u05E4\u05E9\u05D5\u05D8 \u05D9\u05D5\u05EA\u05E8: \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05DE\u05D8\u05E4\u05DC \u05D1\u05E0\u05D9\u05D5\u05D5\u05D8, \u05D1\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD, \u05D1\u05EA\u05E7\u05E9\u05D5\u05E8\u05EA \u05D4\u05DE\u05E7\u05D5\u05DE\u05D9\u05EA \u05D5\u05D1\u05D6\u05DE\u05E0\u05D9\u05DD.

\u05DC\u05D9\u05D5\u05DD \u05D4\u05E8\u05E4\u05EA\u05E7\u05E0\u05D9 \u05D9\u05D5\u05EA\u05E8 \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA [\u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05D2'\u05D5\u05E0\u05D2\u05DC \u05E9\u05DC \u05DE\u05D0\u05D4 \u05D5\u05D5\u05D0\u05E0\u05D2](/tours/mae-wang-jungle-wilderness). \u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05D5\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D1\u05E4\u05E2\u05DD \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D1\u05E7\u05E9 \u05E9\u05D1\u05D9\u05DC\u05D9\u05DD \u05E8\u05D2\u05D5\u05E2\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8 \u05D5\u05D9\u05D5\u05EA\u05E8 \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05E0\u05D5\u05E3.

## \u05D0\u05D9\u05DA \u05E0\u05E8\u05D0\u05D4 \u05D9\u05D5\u05DD \u05D8\u05D5\u05D1 \u05D1\u05E9\u05D8\u05D7

\u05E6\u05E4\u05D5 \u05DC\u05D9\u05E6\u05D9\u05D0\u05D4 \u05DE\u05D5\u05E7\u05D3\u05DE\u05EA, \u05DB\u05DE\u05D4 \u05E7\u05D8\u05E2\u05D9 \u05E0\u05D4\u05D9\u05D2\u05D4, \u05D4\u05DC\u05D9\u05DB\u05D5\u05EA \u05E7\u05E6\u05E8\u05D5\u05EA, \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05E6\u05D9\u05DC\u05D5\u05DD \u05D5\u05D0\u05E8\u05D5\u05D7\u05D4 \u05E8\u05D2\u05D5\u05E2\u05D4. \u05D4\u05DE\u05D8\u05E8\u05D4 \u05D0\u05D9\u05E0\u05D4 \u05E0\u05D4\u05D9\u05D2\u05D4 \u05D0\u05D2\u05E8\u05E1\u05D9\u05D1\u05D9\u05EA, \u05D0\u05DC\u05D0 \u05D4\u05D2\u05E2\u05D4 \u05D1\u05D8\u05D5\u05D7\u05D4 \u05DC\u05E0\u05D5\u05E4\u05D9\u05DD \u05E9\u05E7\u05D8\u05D9\u05DD \u05E2\u05DD \u05D6\u05DE\u05DF \u05DC\u05D9\u05D4\u05E0\u05D5\u05EA \u05DE\u05D4\u05DE\u05E7\u05D5\u05DD.

[\u05E6\u05E8\u05D5 \u05E7\u05E9\u05E8 \u05E2\u05DD WIRO 4x4](/contact) \u05E2\u05DD \u05D4\u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD, \u05D2\u05D5\u05D3\u05DC \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4, \u05D4\u05D2\u05D9\u05DC\u05D9\u05DD \u05D5\u05D4\u05E7\u05E6\u05D1 \u05D4\u05E8\u05E6\u05D5\u05D9. \u05D4\u05E6\u05D5\u05D5\u05EA \u05D9\u05E6\u05D9\u05E2 \u05DE\u05E1\u05DC\u05D5\u05DC \u05DE\u05E6\u05D9\u05D0\u05D5\u05EA\u05D9 \u05D5\u05D9\u05D0\u05E9\u05E8 \u05D0\u05EA \u05EA\u05E0\u05D0\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D9\u05E6\u05D9\u05D0\u05D4.`
      )
    },
    "doi-inthanon-experience": {
      title: t2(
        "Doi Inthanon: Thailand's Highest Peak Experience",
        "\u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF: \u05D7\u05D5\u05D5\u05D9\u05D9\u05EA \u05D4\u05E4\u05E1\u05D2\u05D4 \u05D4\u05D2\u05D1\u05D5\u05D4\u05D4 \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3"
      ),
      date: t2("December 7, 2024", "7 \u05D3\u05E6\u05DE\u05D1\u05E8 2024"),
      readTime: t2("5 min read", "5 \u05D3\u05E7\u05D5\u05EA \u05E7\u05E8\u05D9\u05D0\u05D4"),
      image: "/images/optimized/doi_inthanon_royal_pagoda-md.webp",
      content: t2(
        `# Planning a Doi Inthanon Day Trip from Chiang Mai

Doi Inthanon combines cool mountain air, forest, waterfalls, viewpoints, and highland communities in one long day from Chiang Mai. It is a strong choice for families and first-time visitors, but the mountain deserves more planning than a simple city excursion.

## What a private day can include

A well-paced route may combine the summit area, a nature trail or short forest walk, a waterfall, the royal pagoda gardens, and a village or local market stop. Trying to include every attraction can make the day feel rushed. Choose two or three priorities and let the guide adjust the order around weather and traffic.

See the [private Doi Inthanon tour](/tours/doi-inthanon-roof-of-thailand) for the route overview, then confirm the current stops before booking.

## Mountain weather and clothing

Conditions near the summit are noticeably cooler than Chiang Mai city. Mornings can be misty, windy, or wet even when the city is warm. Bring a light jacket, a rain layer, closed shoes, and sun protection. Families should pack a spare dry layer for children.

Cloud is part of the mountain experience, but it can reduce visibility. A flexible guide may visit a waterfall first and return to a viewpoint later if conditions improve.

## Walking and accessibility

Not every stop requires a long hike. Some viewpoints and garden areas involve steps or uneven paths, while other stops are close to the vehicle. Tell the operator about mobility concerns before booking so the route can emphasize easier access and comfortable rest breaks.

## Food and timing

The drive from Chiang Mai is substantial, so an early departure protects time on the mountain. If you require kosher food, do not rely on finding it inside the park. Arrange a packed meal or suitable supplies in advance and confirm how food will be stored during the day.

## Respectful village visits

Highland communities are homes, not staged attractions. Ask before photographing people, follow the guide's advice, buy directly from local producers when appropriate, and avoid entering private areas. Coffee, fruit, textiles, and small community enterprises can make a meaningful stop when the visit is welcomed.

## Is Doi Inthanon right for your group?

Choose it if you want varied scenery, cooler air, gentle nature stops, and a full day outside the city. Travelers who dislike long winding drives may prefer a closer Chiang Mai route. A private trip makes it easier to slow down, skip unsuitable stops, and match the day to children or older guests.

[Ask WIRO 4x4 about Doi Inthanon](/contact) with your travel date and group details. Current weather, trail access, and the final itinerary should always be confirmed close to departure.`,
        `# \u05EA\u05DB\u05E0\u05D5\u05DF \u05D9\u05D5\u05DD \u05D8\u05D9\u05D5\u05DC \u05D1\u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9

\u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF \u05DE\u05E9\u05DC\u05D1 \u05D0\u05D5\u05D5\u05D9\u05E8 \u05D4\u05E8\u05D9\u05DD \u05E7\u05E8\u05D9\u05E8, \u05D9\u05E2\u05E8, \u05DE\u05E4\u05DC\u05D9\u05DD, \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05D5\u05E7\u05D4\u05D9\u05DC\u05D5\u05EA \u05D4\u05E8\u05E8\u05D9\u05D5\u05EA \u05D1\u05D9\u05D5\u05DD \u05D0\u05E8\u05D5\u05DA \u05D0\u05D7\u05D3 \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9. \u05D6\u05D5 \u05D1\u05D7\u05D9\u05E8\u05D4 \u05D8\u05D5\u05D1\u05D4 \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05D5\u05DC\u05DE\u05D1\u05E7\u05E8\u05D9\u05DD \u05D1\u05E4\u05E2\u05DD \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4, \u05D0\u05D1\u05DC \u05D4\u05D4\u05E8 \u05D3\u05D5\u05E8\u05E9 \u05D9\u05D5\u05EA\u05E8 \u05EA\u05DB\u05E0\u05D5\u05DF \u05DE\u05D8\u05D9\u05D5\u05DC \u05E2\u05D9\u05E8\u05D5\u05E0\u05D9 \u05E4\u05E9\u05D5\u05D8.

## \u05DE\u05D4 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05DC\u05D1 \u05D1\u05D9\u05D5\u05DD \u05E4\u05E8\u05D8\u05D9

\u05DE\u05E1\u05DC\u05D5\u05DC \u05D1\u05E7\u05E6\u05D1 \u05E0\u05DB\u05D5\u05DF \u05D9\u05DB\u05D5\u05DC \u05DC\u05E9\u05DC\u05D1 \u05D0\u05EA \u05D0\u05D6\u05D5\u05E8 \u05D4\u05E4\u05E1\u05D2\u05D4, \u05E9\u05D1\u05D9\u05DC \u05D8\u05D1\u05E2 \u05D0\u05D5 \u05D4\u05DC\u05D9\u05DB\u05EA \u05D9\u05E2\u05E8 \u05E7\u05E6\u05E8\u05D4, \u05DE\u05E4\u05DC, \u05D2\u05E0\u05D9 \u05D4\u05E4\u05D2\u05D5\u05D3\u05D5\u05EA \u05D4\u05DE\u05DC\u05DB\u05D5\u05EA\u05D9\u05D5\u05EA \u05D5\u05E2\u05E6\u05D9\u05E8\u05D4 \u05D1\u05DB\u05E4\u05E8 \u05D0\u05D5 \u05D1\u05E9\u05D5\u05E7 \u05DE\u05E7\u05D5\u05DE\u05D9. \u05E0\u05D9\u05E1\u05D9\u05D5\u05DF \u05DC\u05D4\u05E1\u05E4\u05D9\u05E7 \u05D4\u05DB\u05D5\u05DC \u05E2\u05DC\u05D5\u05DC \u05DC\u05D4\u05E4\u05D5\u05DA \u05D0\u05EA \u05D4\u05D9\u05D5\u05DD \u05DC\u05DC\u05D7\u05D5\u05E5. \u05D1\u05D7\u05E8\u05D5 \u05E9\u05EA\u05D9\u05D9\u05DD \u05D0\u05D5 \u05E9\u05DC\u05D5\u05E9 \u05E2\u05D3\u05D9\u05E4\u05D5\u05D9\u05D5\u05EA \u05D5\u05EA\u05E0\u05D5 \u05DC\u05DE\u05D3\u05E8\u05D9\u05DA \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D3\u05E8 \u05DC\u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05D5\u05DC\u05EA\u05E0\u05D5\u05E2\u05D4.

\u05E8\u05D0\u05D5 \u05D0\u05EA [\u05D4\u05D8\u05D9\u05D5\u05DC \u05D4\u05E4\u05E8\u05D8\u05D9 \u05DC\u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF](/tours/doi-inthanon-roof-of-thailand) \u05D5\u05DC\u05D0\u05D7\u05E8 \u05DE\u05DB\u05DF \u05D0\u05E9\u05E8\u05D5 \u05D0\u05EA \u05D4\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D4\u05E2\u05D3\u05DB\u05E0\u05D9\u05D5\u05EA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4.

## \u05DE\u05D6\u05D2 \u05D0\u05D5\u05D5\u05D9\u05E8 \u05D5\u05DC\u05D1\u05D5\u05E9

\u05D1\u05D0\u05D6\u05D5\u05E8 \u05D4\u05E4\u05E1\u05D2\u05D4 \u05E7\u05E8\u05D9\u05E8 \u05DE\u05E9\u05DE\u05E2\u05D5\u05EA\u05D9\u05EA \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9. \u05D4\u05D1\u05D5\u05E7\u05E8 \u05D9\u05DB\u05D5\u05DC \u05DC\u05D4\u05D9\u05D5\u05EA \u05E2\u05E8\u05E4\u05D9\u05DC\u05D9, \u05E1\u05D5\u05E2\u05E8 \u05D0\u05D5 \u05E8\u05D8\u05D5\u05D1 \u05D2\u05DD \u05DB\u05E9\u05D4\u05E2\u05D9\u05E8 \u05D7\u05DE\u05D4. \u05D4\u05D1\u05D9\u05D0\u05D5 \u05DE\u05E2\u05D9\u05DC \u05E7\u05DC, \u05E9\u05DB\u05D1\u05EA \u05D2\u05E9\u05DD, \u05E0\u05E2\u05DC\u05D9\u05D9\u05DD \u05E1\u05D2\u05D5\u05E8\u05D5\u05EA \u05D5\u05D4\u05D2\u05E0\u05D4 \u05DE\u05D4\u05E9\u05DE\u05E9. \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D4\u05D1\u05D9\u05D0 \u05DC\u05D9\u05DC\u05D3\u05D9\u05DD \u05E9\u05DB\u05D1\u05D4 \u05D9\u05D1\u05E9\u05D4 \u05E0\u05D5\u05E1\u05E4\u05EA.

\u05E2\u05E0\u05E0\u05D9\u05DD \u05D4\u05DD \u05D7\u05DC\u05E7 \u05DE\u05D7\u05D5\u05D5\u05D9\u05D9\u05EA \u05D4\u05D4\u05E8, \u05D0\u05DA \u05D4\u05DD \u05E2\u05DC\u05D5\u05DC\u05D9\u05DD \u05DC\u05D4\u05D2\u05D1\u05D9\u05DC \u05D0\u05EA \u05D4\u05E8\u05D0\u05D5\u05EA. \u05DE\u05D3\u05E8\u05D9\u05DA \u05D2\u05DE\u05D9\u05E9 \u05D9\u05DB\u05D5\u05DC \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05D1\u05DE\u05E4\u05DC \u05D5\u05DC\u05D7\u05D6\u05D5\u05E8 \u05DC\u05EA\u05E6\u05E4\u05D9\u05EA \u05DE\u05D0\u05D5\u05D7\u05E8 \u05D9\u05D5\u05EA\u05E8 \u05D0\u05DD \u05D4\u05EA\u05E0\u05D0\u05D9\u05DD \u05DE\u05E9\u05EA\u05E4\u05E8\u05D9\u05DD.

## \u05D4\u05DC\u05D9\u05DB\u05D4 \u05D5\u05E0\u05D2\u05D9\u05E9\u05D5\u05EA

\u05DC\u05D0 \u05DB\u05DC \u05E2\u05E6\u05D9\u05E8\u05D4 \u05D3\u05D5\u05E8\u05E9\u05EA \u05DE\u05E1\u05DC\u05D5\u05DC \u05D0\u05E8\u05D5\u05DA. \u05D1\u05D7\u05DC\u05E7 \u05DE\u05D4\u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05D5\u05D4\u05D2\u05E0\u05D9\u05DD \u05D9\u05E9 \u05DE\u05D3\u05E8\u05D2\u05D5\u05EA \u05D0\u05D5 \u05E9\u05D1\u05D9\u05DC\u05D9\u05DD \u05DC\u05D0 \u05D9\u05E9\u05E8\u05D9\u05DD, \u05D5\u05D0\u05D7\u05E8\u05D5\u05EA \u05E7\u05E8\u05D5\u05D1\u05D5\u05EA \u05DC\u05E8\u05DB\u05D1. \u05E1\u05E4\u05E8\u05D5 \u05DC\u05DE\u05E4\u05E2\u05D9\u05DC \u05DE\u05E8\u05D0\u05E9 \u05E2\u05DC \u05DE\u05D2\u05D1\u05DC\u05D5\u05EA \u05EA\u05E0\u05D5\u05E2\u05D4 \u05DB\u05D3\u05D9 \u05E9\u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D9\u05EA\u05DE\u05E7\u05D3 \u05D1\u05D2\u05D9\u05E9\u05D4 \u05E0\u05D5\u05D7\u05D4 \u05D5\u05D1\u05D4\u05E4\u05E1\u05E7\u05D5\u05EA \u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA.

## \u05D0\u05D5\u05DB\u05DC \u05D5\u05D6\u05DE\u05E0\u05D9\u05DD

\u05D4\u05E0\u05E1\u05D9\u05E2\u05D4 \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05DE\u05E9\u05DE\u05E2\u05D5\u05EA\u05D9\u05EA, \u05D5\u05DC\u05DB\u05DF \u05D9\u05E6\u05D9\u05D0\u05D4 \u05DE\u05D5\u05E7\u05D3\u05DE\u05EA \u05DE\u05E9\u05D0\u05D9\u05E8\u05D4 \u05D6\u05DE\u05DF \u05E2\u05DC \u05D4\u05D4\u05E8. \u05D0\u05DD \u05D0\u05EA\u05DD \u05D6\u05E7\u05D5\u05E7\u05D9\u05DD \u05DC\u05D0\u05D5\u05DB\u05DC \u05DB\u05E9\u05E8, \u05D0\u05DC \u05EA\u05E1\u05EA\u05DE\u05DB\u05D5 \u05E2\u05DC \u05DE\u05E6\u05D9\u05D0\u05EA\u05D5 \u05D1\u05EA\u05D5\u05DA \u05D4\u05E4\u05D0\u05E8\u05E7. \u05EA\u05D0\u05DE\u05D5 \u05D0\u05E8\u05D5\u05D7\u05D4 \u05D0\u05E8\u05D5\u05D6\u05D4 \u05D0\u05D5 \u05E6\u05D9\u05D5\u05D3 \u05DE\u05EA\u05D0\u05D9\u05DD \u05DE\u05E8\u05D0\u05E9 \u05D5\u05D0\u05E9\u05E8\u05D5 \u05DB\u05D9\u05E6\u05D3 \u05D4\u05D0\u05D5\u05DB\u05DC \u05D9\u05D9\u05E9\u05DE\u05E8 \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05D9\u05D5\u05DD.

## \u05D1\u05D9\u05E7\u05D5\u05E8 \u05DE\u05DB\u05D1\u05D3 \u05D1\u05DB\u05E4\u05E8\u05D9\u05DD

\u05E7\u05D4\u05D9\u05DC\u05D5\u05EA \u05D4\u05D4\u05E8 \u05D4\u05DF \u05D1\u05EA\u05D9\u05DD \u05D0\u05DE\u05D9\u05EA\u05D9\u05D9\u05DD, \u05DC\u05D0 \u05EA\u05E4\u05D0\u05D5\u05E8\u05D4. \u05D1\u05E7\u05E9\u05D5 \u05E8\u05E9\u05D5\u05EA \u05DC\u05E4\u05E0\u05D9 \u05E6\u05D9\u05DC\u05D5\u05DD \u05D0\u05E0\u05E9\u05D9\u05DD, \u05D4\u05E7\u05E9\u05D9\u05D1\u05D5 \u05DC\u05D4\u05E0\u05D7\u05D9\u05D5\u05EA \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA, \u05E7\u05E0\u05D5 \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA \u05DE\u05D9\u05E6\u05E8\u05E0\u05D9\u05DD \u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD \u05DB\u05E9\u05DE\u05EA\u05D0\u05D9\u05DD \u05D5\u05D0\u05DC \u05EA\u05D9\u05DB\u05E0\u05E1\u05D5 \u05DC\u05E9\u05D8\u05D7 \u05E4\u05E8\u05D8\u05D9. \u05E7\u05E4\u05D4, \u05E4\u05D9\u05E8\u05D5\u05EA, \u05D8\u05E7\u05E1\u05D8\u05D9\u05DC \u05D5\u05E2\u05E1\u05E7\u05D9\u05DD \u05E7\u05D4\u05D9\u05DC\u05EA\u05D9\u05D9\u05DD \u05E7\u05D8\u05E0\u05D9\u05DD \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D9\u05E6\u05D5\u05E8 \u05E2\u05E6\u05D9\u05E8\u05D4 \u05DE\u05E9\u05DE\u05E2\u05D5\u05EA\u05D9\u05EA \u05DB\u05E9\u05D4\u05D1\u05D9\u05E7\u05D5\u05E8 \u05E8\u05E6\u05D5\u05D9.

## \u05D4\u05D0\u05DD \u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF \u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E9\u05DC\u05DB\u05DD?

\u05D1\u05D7\u05E8\u05D5 \u05D1\u05D5 \u05D0\u05DD \u05D0\u05EA\u05DD \u05E8\u05D5\u05E6\u05D9\u05DD \u05E0\u05D5\u05E4\u05D9\u05DD \u05DE\u05D2\u05D5\u05D5\u05E0\u05D9\u05DD, \u05D0\u05D5\u05D5\u05D9\u05E8 \u05E7\u05E8\u05D9\u05E8, \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D8\u05D1\u05E2 \u05E7\u05DC\u05D5\u05EA \u05D5\u05D9\u05D5\u05DD \u05DE\u05DC\u05D0 \u05DE\u05D7\u05D5\u05E5 \u05DC\u05E2\u05D9\u05E8. \u05DE\u05D9 \u05E9\u05D0\u05D9\u05E0\u05D5 \u05D0\u05D5\u05D4\u05D1 \u05E0\u05E1\u05D9\u05E2\u05D5\u05EA \u05D0\u05E8\u05D5\u05DB\u05D5\u05EA \u05D5\u05DE\u05E4\u05D5\u05EA\u05DC\u05D5\u05EA \u05E2\u05E9\u05D5\u05D9 \u05DC\u05D4\u05E2\u05D3\u05D9\u05E3 \u05DE\u05E1\u05DC\u05D5\u05DC \u05E7\u05E8\u05D5\u05D1 \u05D9\u05D5\u05EA\u05E8. \u05D8\u05D9\u05D5\u05DC \u05E4\u05E8\u05D8\u05D9 \u05DE\u05E7\u05DC \u05DC\u05D4\u05D0\u05D8, \u05DC\u05D3\u05DC\u05D2 \u05E2\u05DC \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05DC\u05D0 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05D5\u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D9\u05D5\u05DD \u05DC\u05D9\u05DC\u05D3\u05D9\u05DD \u05D0\u05D5 \u05DC\u05DE\u05D1\u05D5\u05D2\u05E8\u05D9\u05DD.

[\u05E9\u05D0\u05DC\u05D5 \u05D0\u05EA WIRO 4x4 \u05E2\u05DC \u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF](/contact) \u05D5\u05E6\u05D9\u05D9\u05E0\u05D5 \u05EA\u05D0\u05E8\u05D9\u05DA \u05D5\u05E4\u05E8\u05D8\u05D9 \u05E7\u05D1\u05D5\u05E6\u05D4. \u05D7\u05E9\u05D5\u05D1 \u05DC\u05D0\u05E9\u05E8 \u05DE\u05D6\u05D2 \u05D0\u05D5\u05D5\u05D9\u05E8, \u05D2\u05D9\u05E9\u05D4 \u05DC\u05E9\u05D1\u05D9\u05DC\u05D9\u05DD \u05D5\u05DE\u05E1\u05DC\u05D5\u05DC \u05E1\u05D5\u05E4\u05D9 \u05E1\u05DE\u05D5\u05DA \u05DC\u05D9\u05E6\u05D9\u05D0\u05D4.`
      )
    },
    "elephant-sanctuary-guide": {
      title: t2(
        "Ethical Elephant Encounters in Chiang Mai",
        "\u05DE\u05E4\u05D2\u05E9\u05D9\u05DD \u05D0\u05EA\u05D9\u05D9\u05DD \u05E2\u05DD \u05E4\u05D9\u05DC\u05D9\u05DD \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9"
      ),
      date: t2("December 7, 2024", "7 \u05D3\u05E6\u05DE\u05D1\u05E8 2024"),
      readTime: t2("5 min read", "5 \u05D3\u05E7\u05D5\u05EA \u05E7\u05E8\u05D9\u05D0\u05D4"),
      image: "/images/optimized/elephant_bathing.webp",
      content: t2(
        `# How to Compare Elephant Experiences near Chiang Mai

The word \u201Csanctuary\u201D is not a guarantee of good welfare. Before booking, look past the name and photos. Ask how the elephants spend a normal day, how visitors interact with them, and whether the venue changes its practices when animals show stress.

## Positive signs

- Elephants can move away from visitors
- Groups are small and interactions are closely supervised
- Observation, education, and natural behavior are central
- Staff explain each elephant's background without promising a performance
- Food, shade, water, veterinary care, and rest are clearly discussed
- The venue is transparent about ownership, breeding, transfers, and funding

No facility is perfect, but clear answers and limited visitor control are better signs than a packed activity schedule.

## Red flags

Avoid places centered on riding, tricks, painting, forced poses, chains used for visitor displays, or constant touching. \u201CNo riding\u201D alone does not prove strong welfare. Scheduled bathing and feeding can also become performances when elephants cannot opt out.

Photos of people hugging trunks or standing under elephants may look exciting, but close contact can create risk for both animals and visitors. Families should ask about barriers, guide-to-guest ratios, and emergency procedures.

## Questions to ask before paying

1. Can an elephant walk away from an interaction?
2. Are visitors allowed to ride, sit on, or command elephants?
3. Is bathing optional for the animal?
4. How many visitors join each session?
5. What happens when an elephant appears stressed?
6. Is there an independent welfare policy or recent outside assessment?

Answers and conditions can change, so verify them directly with the venue close to your visit.

## Planning the day

Wear closed shoes and clothes that can get dusty or wet. Bring sun protection, water, and insect repellent. Do not feed an elephant outside staff instructions, use flash at close range, or step away from the guide for a better photograph.

WIRO 4x4 is a tour operator, not an elephant sanctuary. If an elephant visit is requested, the team should confirm current availability and welfare practices before suggesting an option. You can also combine rural scenery without animal interaction on the [Mae Wang Jungle Wilderness tour](/tours/mae-wang-jungle-wilderness).

## The respectful choice

The most ethical experience may feel quieter than expected: observing elephants forage, walk, rest, and socialize from a safe distance. That slower experience gives the animal more choice and usually teaches visitors more.

[Contact WIRO 4x4](/contact) if you want help planning a family day near Chiang Mai. Ask for the latest details before deciding, because welfare standards and operating practices can change.`,
        `# \u05D0\u05D9\u05DA \u05DE\u05E9\u05D5\u05D5\u05D9\u05DD \u05D7\u05D5\u05D5\u05D9\u05D5\u05EA \u05E4\u05D9\u05DC\u05D9\u05DD \u05DC\u05D9\u05D3 \u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9

\u05D4\u05DE\u05D9\u05DC\u05D4 "\u05DE\u05E7\u05DC\u05D8" \u05D0\u05D9\u05E0\u05D4 \u05DE\u05D1\u05D8\u05D9\u05D7\u05D4 \u05E8\u05D5\u05D5\u05D7\u05EA \u05D1\u05E2\u05DC\u05D9 \u05D7\u05D9\u05D9\u05DD \u05D8\u05D5\u05D1\u05D4. \u05DC\u05E4\u05E0\u05D9 \u05E9\u05DE\u05D6\u05DE\u05D9\u05E0\u05D9\u05DD, \u05D4\u05E1\u05EA\u05DB\u05DC\u05D5 \u05DE\u05E2\u05D1\u05E8 \u05DC\u05E9\u05DD \u05D5\u05DC\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA. \u05E9\u05D0\u05DC\u05D5 \u05D0\u05D9\u05DA \u05D4\u05E4\u05D9\u05DC\u05D9\u05DD \u05DE\u05D1\u05DC\u05D9\u05DD \u05D9\u05D5\u05DD \u05E8\u05D2\u05D9\u05DC, \u05D0\u05D9\u05DA \u05DE\u05D1\u05E7\u05E8\u05D9\u05DD \u05DE\u05EA\u05E7\u05E9\u05E8\u05D9\u05DD \u05D0\u05D9\u05EA\u05DD \u05D5\u05D4\u05D0\u05DD \u05D4\u05DE\u05E7\u05D5\u05DD \u05DE\u05E9\u05E0\u05D4 \u05E4\u05E2\u05D9\u05DC\u05D5\u05EA \u05DB\u05E9\u05E4\u05D9\u05DC \u05DE\u05E8\u05D0\u05D4 \u05E1\u05D9\u05DE\u05E0\u05D9 \u05DC\u05D7\u05E5.

## \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05D7\u05D9\u05D5\u05D1\u05D9\u05D9\u05DD

- \u05D4\u05E4\u05D9\u05DC\u05D9\u05DD \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7 \u05DE\u05D4\u05DE\u05D1\u05E7\u05E8\u05D9\u05DD
- \u05D4\u05E7\u05D1\u05D5\u05E6\u05D5\u05EA \u05E7\u05D8\u05E0\u05D5\u05EA \u05D5\u05D4\u05DE\u05E4\u05D2\u05E9 \u05DE\u05E4\u05D5\u05E7\u05D7 \u05D4\u05D9\u05D8\u05D1
- \u05D4\u05EA\u05D1\u05D5\u05E0\u05E0\u05D5\u05EA, \u05DC\u05D9\u05DE\u05D5\u05D3 \u05D5\u05D4\u05EA\u05E0\u05D4\u05D2\u05D5\u05EA \u05D8\u05D1\u05E2\u05D9\u05EA \u05E0\u05DE\u05E6\u05D0\u05D9\u05DD \u05D1\u05DE\u05E8\u05DB\u05D6
- \u05D4\u05E6\u05D5\u05D5\u05EA \u05DE\u05E1\u05D1\u05D9\u05E8 \u05D0\u05EA \u05D4\u05E8\u05E7\u05E2 \u05E9\u05DC \u05DB\u05DC \u05E4\u05D9\u05DC \u05D1\u05DC\u05D9 \u05DC\u05D4\u05D1\u05D8\u05D9\u05D7 \u05DE\u05D5\u05E4\u05E2
- \u05DE\u05D3\u05D1\u05E8\u05D9\u05DD \u05D1\u05D2\u05DC\u05D5\u05D9 \u05E2\u05DC \u05DE\u05D6\u05D5\u05DF, \u05E6\u05DC, \u05DE\u05D9\u05DD, \u05D8\u05D9\u05E4\u05D5\u05DC \u05D5\u05D8\u05E8\u05D9\u05E0\u05E8\u05D9 \u05D5\u05DE\u05E0\u05D5\u05D7\u05D4
- \u05D4\u05DE\u05E7\u05D5\u05DD \u05E9\u05E7\u05D5\u05E3 \u05DC\u05D2\u05D1\u05D9 \u05D1\u05E2\u05DC\u05D5\u05EA, \u05E8\u05D1\u05D9\u05D9\u05D4, \u05D4\u05E2\u05D1\u05E8\u05D5\u05EA \u05D5\u05DE\u05D9\u05DE\u05D5\u05DF

\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD \u05DE\u05D5\u05E9\u05DC\u05DD, \u05D0\u05D1\u05DC \u05EA\u05E9\u05D5\u05D1\u05D5\u05EA \u05D1\u05E8\u05D5\u05E8\u05D5\u05EA \u05D5\u05E9\u05DC\u05D9\u05D8\u05D4 \u05DE\u05D5\u05D2\u05D1\u05DC\u05EA \u05E9\u05DC \u05D4\u05DE\u05D1\u05E7\u05E8 \u05D4\u05DF \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05D8\u05D5\u05D1\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8 \u05DE\u05DC\u05D5\u05D7 \u05E4\u05E2\u05D9\u05DC\u05D5\u05D9\u05D5\u05EA \u05E2\u05DE\u05D5\u05E1.

## \u05E1\u05D9\u05DE\u05E0\u05D9 \u05D0\u05D6\u05D4\u05E8\u05D4

\u05D4\u05D9\u05DE\u05E0\u05E2\u05D5 \u05DE\u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05E9\u05D1\u05DE\u05E8\u05DB\u05D6\u05DD \u05E8\u05DB\u05D9\u05D1\u05D4, \u05EA\u05E8\u05D2\u05D9\u05DC\u05D9\u05DD, \u05E6\u05D9\u05D5\u05E8, \u05EA\u05E0\u05D5\u05D7\u05D5\u05EA \u05DB\u05E4\u05D5\u05D9\u05D5\u05EA, \u05E9\u05E8\u05E9\u05E8\u05D0\u05D5\u05EA \u05DC\u05EA\u05E6\u05D5\u05D2\u05D4 \u05D0\u05D5 \u05DE\u05D2\u05E2 \u05DE\u05EA\u05DE\u05E9\u05DA. \u05D4\u05DB\u05D9\u05EA\u05D5\u05D1 "\u05DC\u05DC\u05D0 \u05E8\u05DB\u05D9\u05D1\u05D4" \u05DC\u05D1\u05D3\u05D5 \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05DB\u05D9\u05D7 \u05E8\u05D5\u05D5\u05D7\u05D4 \u05D8\u05D5\u05D1\u05D4. \u05D2\u05DD \u05E8\u05D7\u05E6\u05D4 \u05D5\u05D4\u05D0\u05DB\u05DC\u05D4 \u05DE\u05EA\u05D5\u05D6\u05DE\u05E0\u05D5\u05EA \u05D9\u05DB\u05D5\u05DC\u05D5\u05EA \u05DC\u05D4\u05E4\u05D5\u05DA \u05DC\u05DE\u05D5\u05E4\u05E2 \u05DB\u05E9\u05D4\u05E4\u05D9\u05DC \u05D0\u05D9\u05E0\u05D5 \u05D9\u05DB\u05D5\u05DC \u05DC\u05D1\u05D7\u05D5\u05E8 \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7.

\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA \u05E9\u05DC \u05D7\u05D9\u05D1\u05D5\u05E7 \u05D7\u05D3\u05E7 \u05D0\u05D5 \u05E2\u05DE\u05D9\u05D3\u05D4 \u05DE\u05EA\u05D7\u05EA \u05DC\u05E4\u05D9\u05DC \u05E0\u05E8\u05D0\u05D5\u05EA \u05DE\u05E8\u05D2\u05E9\u05D5\u05EA, \u05D0\u05D1\u05DC \u05DE\u05D2\u05E2 \u05E7\u05E8\u05D5\u05D1 \u05D9\u05D5\u05E6\u05E8 \u05E1\u05D9\u05DB\u05D5\u05DF \u05DC\u05D1\u05E2\u05DC\u05D9 \u05D4\u05D7\u05D9\u05D9\u05DD \u05D5\u05DC\u05DE\u05D1\u05E7\u05E8\u05D9\u05DD. \u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05E6\u05E8\u05D9\u05DB\u05D5\u05EA \u05DC\u05E9\u05D0\u05D5\u05DC \u05E2\u05DC \u05DE\u05D7\u05E1\u05D5\u05DE\u05D9\u05DD, \u05D9\u05D7\u05E1 \u05DE\u05D3\u05E8\u05D9\u05DB\u05D9\u05DD \u05DC\u05DE\u05D1\u05E7\u05E8\u05D9\u05DD \u05D5\u05E0\u05D4\u05DC\u05D9 \u05D7\u05D9\u05E8\u05D5\u05DD.

## \u05E9\u05D0\u05DC\u05D5\u05EA \u05E9\u05DB\u05D3\u05D0\u05D9 \u05DC\u05E9\u05D0\u05D5\u05DC \u05DC\u05E4\u05E0\u05D9 \u05EA\u05E9\u05DC\u05D5\u05DD

1. \u05D4\u05D0\u05DD \u05E4\u05D9\u05DC \u05D9\u05DB\u05D5\u05DC \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7 \u05DE\u05DE\u05E4\u05D2\u05E9?
2. \u05D4\u05D0\u05DD \u05DE\u05D5\u05EA\u05E8 \u05DC\u05E8\u05DB\u05D5\u05D1, \u05DC\u05E9\u05D1\u05EA \u05E2\u05DC \u05E4\u05D9\u05DC \u05D0\u05D5 \u05DC\u05E4\u05E7\u05D3 \u05E2\u05DC\u05D9\u05D5?
3. \u05D4\u05D0\u05DD \u05D4\u05E8\u05D7\u05E6\u05D4 \u05D4\u05D9\u05D0 \u05D1\u05D7\u05D9\u05E8\u05D4 \u05E9\u05DC \u05D4\u05E4\u05D9\u05DC?
4. \u05DB\u05DE\u05D4 \u05DE\u05D1\u05E7\u05E8\u05D9\u05DD \u05DE\u05E9\u05EA\u05EA\u05E4\u05D9\u05DD \u05D1\u05DB\u05DC \u05DE\u05E4\u05D2\u05E9?
5. \u05DE\u05D4 \u05E2\u05D5\u05E9\u05D9\u05DD \u05DB\u05E9\u05E4\u05D9\u05DC \u05E0\u05E8\u05D0\u05D4 \u05DC\u05D7\u05D5\u05E5?
6. \u05D4\u05D0\u05DD \u05E7\u05D9\u05D9\u05DE\u05EA \u05DE\u05D3\u05D9\u05E0\u05D9\u05D5\u05EA \u05E8\u05D5\u05D5\u05D7\u05D4 \u05E2\u05E6\u05DE\u05D0\u05D9\u05EA \u05D0\u05D5 \u05D1\u05D3\u05D9\u05E7\u05D4 \u05D7\u05D9\u05E6\u05D5\u05E0\u05D9\u05EA \u05E2\u05D3\u05DB\u05E0\u05D9\u05EA?

\u05EA\u05E9\u05D5\u05D1\u05D5\u05EA \u05D5\u05EA\u05E0\u05D0\u05D9\u05DD \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D4\u05E9\u05EA\u05E0\u05D5\u05EA, \u05D5\u05DC\u05DB\u05DF \u05D7\u05E9\u05D5\u05D1 \u05DC\u05D0\u05DE\u05EA \u05D0\u05D5\u05EA\u05DD \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA \u05DE\u05D5\u05DC \u05D4\u05DE\u05E7\u05D5\u05DD \u05E1\u05DE\u05D5\u05DA \u05DC\u05D1\u05D9\u05E7\u05D5\u05E8.

## \u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05D9\u05D5\u05DD

\u05DC\u05D1\u05E9\u05D5 \u05E0\u05E2\u05DC\u05D9\u05D9\u05DD \u05E1\u05D2\u05D5\u05E8\u05D5\u05EA \u05D5\u05D1\u05D2\u05D3\u05D9\u05DD \u05E9\u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D4\u05EA\u05DC\u05DB\u05DC\u05DA \u05D0\u05D5 \u05DC\u05D4\u05D9\u05E8\u05D8\u05D1. \u05D4\u05D1\u05D9\u05D0\u05D5 \u05D4\u05D2\u05E0\u05D4 \u05DE\u05D4\u05E9\u05DE\u05E9, \u05DE\u05D9\u05DD \u05D5\u05D7\u05D5\u05DE\u05E8 \u05E0\u05D2\u05D3 \u05D9\u05EA\u05D5\u05E9\u05D9\u05DD. \u05D0\u05DC \u05EA\u05D0\u05DB\u05D9\u05DC\u05D5 \u05E4\u05D9\u05DC \u05D1\u05DC\u05D9 \u05D4\u05D5\u05E8\u05D0\u05D5\u05EA \u05D4\u05E6\u05D5\u05D5\u05EA, \u05D0\u05DC \u05EA\u05E9\u05EA\u05DE\u05E9\u05D5 \u05D1\u05E4\u05DC\u05D0\u05E9 \u05DE\u05E7\u05E8\u05D5\u05D1 \u05D5\u05D0\u05DC \u05EA\u05EA\u05E8\u05D7\u05E7\u05D5 \u05DE\u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05D1\u05E9\u05D1\u05D9\u05DC \u05EA\u05DE\u05D5\u05E0\u05D4.

WIRO 4x4 \u05D4\u05D5\u05D0 \u05DE\u05E4\u05E2\u05D9\u05DC \u05D8\u05D9\u05D5\u05DC\u05D9\u05DD, \u05DC\u05D0 \u05DE\u05E7\u05DC\u05D8 \u05E4\u05D9\u05DC\u05D9\u05DD. \u05D0\u05DD \u05DE\u05D1\u05E7\u05E9\u05D9\u05DD \u05D1\u05D9\u05E7\u05D5\u05E8 \u05E2\u05DD \u05E4\u05D9\u05DC\u05D9\u05DD, \u05D4\u05E6\u05D5\u05D5\u05EA \u05E6\u05E8\u05D9\u05DA \u05DC\u05D0\u05E9\u05E8 \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05D5\u05E9\u05D9\u05D8\u05D5\u05EA \u05E8\u05D5\u05D5\u05D7\u05D4 \u05E2\u05D3\u05DB\u05E0\u05D9\u05D5\u05EA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05DE\u05DC\u05E6\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05DC\u05D9\u05D4\u05E0\u05D5\u05EA \u05DE\u05E0\u05D5\u05E3 \u05DB\u05E4\u05E8\u05D9 \u05DC\u05DC\u05D0 \u05DE\u05E4\u05D2\u05E9 \u05E2\u05DD \u05D1\u05E2\u05DC\u05D9 \u05D7\u05D9\u05D9\u05DD \u05D1[\u05D8\u05D9\u05D5\u05DC \u05D4\u05D2'\u05D5\u05E0\u05D2\u05DC \u05E9\u05DC \u05DE\u05D0\u05D4 \u05D5\u05D5\u05D0\u05E0\u05D2](/tours/mae-wang-jungle-wilderness).

## \u05D4\u05D1\u05D7\u05D9\u05E8\u05D4 \u05D4\u05DE\u05DB\u05D1\u05D3\u05EA

\u05D4\u05D7\u05D5\u05D5\u05D9\u05D4 \u05D4\u05D0\u05EA\u05D9\u05EA \u05D1\u05D9\u05D5\u05EA\u05E8 \u05E2\u05E9\u05D5\u05D9\u05D4 \u05DC\u05D4\u05D9\u05D5\u05EA \u05E9\u05E7\u05D8\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05DE\u05D4\u05E6\u05E4\u05D5\u05D9: \u05DC\u05E6\u05E4\u05D5\u05EA \u05D1\u05E4\u05D9\u05DC\u05D9\u05DD \u05DE\u05D7\u05E4\u05E9\u05D9\u05DD \u05DE\u05D6\u05D5\u05DF, \u05D4\u05D5\u05DC\u05DB\u05D9\u05DD, \u05E0\u05D7\u05D9\u05DD \u05D5\u05DE\u05EA\u05E7\u05E9\u05E8\u05D9\u05DD \u05DE\u05DE\u05E8\u05D7\u05E7 \u05D1\u05D8\u05D5\u05D7. \u05DB\u05DA \u05DC\u05E4\u05D9\u05DC \u05E0\u05E9\u05D0\u05E8\u05EA \u05D9\u05D5\u05EA\u05E8 \u05D1\u05D7\u05D9\u05E8\u05D4, \u05D5\u05D4\u05DE\u05D1\u05E7\u05E8 \u05D1\u05D3\u05E8\u05DA \u05DB\u05DC\u05DC \u05DC\u05D5\u05DE\u05D3 \u05D9\u05D5\u05EA\u05E8.

[\u05E6\u05E8\u05D5 \u05E7\u05E9\u05E8 \u05E2\u05DD WIRO 4x4](/contact) \u05D0\u05DD \u05D0\u05EA\u05DD \u05E8\u05D5\u05E6\u05D9\u05DD \u05E2\u05D6\u05E8\u05D4 \u05D1\u05EA\u05DB\u05E0\u05D5\u05DF \u05D9\u05D5\u05DD \u05DE\u05E9\u05E4\u05D7\u05EA\u05D9 \u05DC\u05D9\u05D3 \u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9. \u05D1\u05E7\u05E9\u05D5 \u05E4\u05E8\u05D8\u05D9\u05DD \u05E2\u05D3\u05DB\u05E0\u05D9\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D7\u05DC\u05D8\u05D4, \u05DB\u05D9 \u05EA\u05E7\u05E0\u05D9 \u05E8\u05D5\u05D5\u05D7\u05D4 \u05D5\u05E9\u05D9\u05D8\u05D5\u05EA \u05D4\u05E4\u05E2\u05DC\u05D4 \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D4\u05E9\u05EA\u05E0\u05D5\u05EA.`
      )
    },
    "samoeng-loop-guide-chiang-mai": {
      title: t2(
        "Samoeng Loop from Chiang Mai: A Practical Mountain Route Guide",
        "\u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9: \u05DE\u05D3\u05E8\u05D9\u05DA \u05DE\u05E2\u05E9\u05D9 \u05DC\u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05D4\u05E8\u05D9\u05DD"
      ),
      date: t2("September 13, 2026", "13 \u05D1\u05E1\u05E4\u05D8\u05DE\u05D1\u05E8 2026"),
      readTime: t2("7 min read", "7 \u05D3\u05E7\u05D5\u05EA \u05E7\u05E8\u05D9\u05D0\u05D4"),
      image: "/images/optimized/samoeng_valley.webp",
      content: t2(
        `# Samoeng Loop from Chiang Mai: A Practical Mountain Route Guide

If you want a full mountain day without leaving Chiang Mai behind, the Samoeng Loop is one of the most flexible routes to consider. It links forest roads, viewpoints, farms, village areas, local food stops, and quieter stretches of the hills into one long circuit.

The important word is **flexible**. The Samoeng Loop is not a checklist of attractions that must all be completed at speed. It is a mountain day that should be shaped around the weather, road conditions, your group's energy, and the places you actually want to remember.

## What the Samoeng Loop is

WIRO's route planning follows the mountain country north and west of Chiang Mai, with the route guide connecting the Mae Rim and Pong Yaeng side of the hills with Samoeng and the return toward the city. The exact order can change, but the feeling stays the same: greener roads, longer views, small communities, and more space than the city's main sightseeing circuit.

The [Samoeng Loop route guide](/motorcycle-tours/samoeng-loop) also organizes 38 saved places into useful groups, including nature, viewpoints and gardens, adventure, family stops, food, and temples and culture. That makes it easier to build a day that feels personal instead of following a generic tour script.

## What can fit into one day?

A realistic day normally chooses a few strong stops rather than trying to collect everything. Depending on the group and the conditions, you might combine:

- A forest or waterfall stop while the air is cooler
- A mountain viewpoint or garden for photography
- A farm, coffee stop, or local meal
- A village or market where the route slows down
- A quieter road section that is simply worth driving

Some saved places are better for a quick look, while others deserve a proper break. Your guide can help decide which stops work together geographically and which ones should stay on a future route.

## Samoeng by private 4x4

The [WIRO Samoeng Loop tour](/tours/samoeng-loop-mountain-circuit) is designed for travelers who want a private mountain circuit with room to adjust the pace. A 4x4 is useful when the group wants more than the main paved road, when children or older travelers need a comfortable base between walks, or when weather changes the best route.

Tell WIRO about your group before the day: ages, walking comfort, food requirements, motion sensitivity, and whether photography or local life matters more than covering distance. A private route can leave out a stop that does not fit and spend longer at one that does.

## Samoeng by motorcycle

Motorcycle travelers can use the [stage-by-stage Samoeng motorcycle guide](/motorcycle-tours/samoeng-loop) to understand the route before riding. Open the route in sections, check the road surface and weather close to departure, and keep enough daylight for the return. A saved place is an idea for a stop, not a guarantee that it is open or suitable on every day.

The loop is a better choice for riders who are comfortable with mountain bends and changing conditions. If you are new to riding in Thailand, ask about the road sequence, fuel planning, protective equipment, and whether a guide or support option would make the day more relaxed.

## When to go and what to bring

Mountain weather can change quickly. The green season may bring fuller streams and deep color, while drier months can offer clearer viewpoints. Neither season guarantees a particular road or view, so confirm conditions with the team before departure.

Bring closed shoes, water, sun protection, a light layer, insect repellent, and a waterproof pouch for your phone. Carry some cash for small local purchases, but keep the day bag light. If anyone is prone to motion sickness, mention it in advance and plan more breaks.

## Is this the right Chiang Mai day for you?

Choose Samoeng if you want a varied mountain circuit, scenic driving, rural atmosphere, and the freedom to select different kinds of stops. Choose [Mae Kampong](/tours/mae-kampong-hidden-village) if your group prefers a gentler village-and-forest day with more time for coffee and local atmosphere. Choose Doi Inthanon if the priority is Thailand's highest mountain, waterfalls, and cooler highland scenery.

There is no single best route for every traveler. Share your dates, group size, ages, interests, and preferred pace with [WIRO 4x4](/contact). The team can check the current conditions and suggest a Samoeng plan that is realistic for your day.`,
        `# \u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9: \u05DE\u05D3\u05E8\u05D9\u05DA \u05DE\u05E2\u05E9\u05D9 \u05DC\u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05D4\u05E8\u05D9\u05DD

\u05D0\u05DD \u05D0\u05EA\u05DD \u05E8\u05D5\u05E6\u05D9\u05DD \u05D9\u05D5\u05DD \u05D4\u05E8\u05D9\u05DD \u05DE\u05DC\u05D0 \u05D1\u05DC\u05D9 \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7 \u05DE\u05D3\u05D9 \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9, \u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05D4\u05D9\u05D0 \u05D0\u05D7\u05D3 \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05D4\u05D2\u05DE\u05D9\u05E9\u05D9\u05DD \u05D1\u05D9\u05D5\u05EA\u05E8. \u05D4\u05D9\u05D0 \u05DE\u05D7\u05D1\u05E8\u05EA \u05DB\u05D1\u05D9\u05E9\u05D9 \u05D9\u05E2\u05E8, \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA, \u05D7\u05D5\u05D5\u05EA, \u05D0\u05D6\u05D5\u05E8\u05D9 \u05DB\u05E4\u05E8, \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D0\u05D5\u05DB\u05DC \u05DE\u05E7\u05D5\u05DE\u05D9 \u05D5\u05E7\u05D8\u05E2\u05D9\u05DD \u05E9\u05E7\u05D8\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8 \u05E9\u05DC \u05D4\u05D4\u05E8\u05D9\u05DD \u05DC\u05DE\u05E1\u05DC\u05D5\u05DC \u05DE\u05E2\u05D2\u05DC\u05D9 \u05D0\u05E8\u05D5\u05DA.

\u05D4\u05DE\u05D9\u05DC\u05D4 \u05D4\u05D7\u05E9\u05D5\u05D1\u05D4 \u05D4\u05D9\u05D0 **\u05D2\u05DE\u05D9\u05E9\u05D5\u05EA**. \u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05D0\u05D9\u05E0\u05D4 \u05E8\u05E9\u05D9\u05DE\u05EA \u05D0\u05D8\u05E8\u05E7\u05E6\u05D9\u05D5\u05EA \u05E9\u05D7\u05D9\u05D9\u05D1\u05D9\u05DD \u05DC\u05D4\u05E1\u05E4\u05D9\u05E7 \u05D1\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05D6\u05D4\u05D5 \u05D9\u05D5\u05DD \u05D4\u05E8\u05D9\u05DD \u05E9\u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05DC\u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8, \u05DC\u05EA\u05E0\u05D0\u05D9 \u05D4\u05D3\u05E8\u05DA, \u05DC\u05D0\u05E0\u05E8\u05D2\u05D9\u05D4 \u05E9\u05DC \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05D5\u05DC\u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05E9\u05D1\u05D0\u05DE\u05EA \u05EA\u05E8\u05E6\u05D5 \u05DC\u05D6\u05DB\u05D5\u05E8.

## \u05DE\u05D4\u05D9 \u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2

\u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05E9\u05DC WIRO \u05E2\u05D5\u05D1\u05E8 \u05D1\u05D0\u05D6\u05D5\u05E8 \u05D4\u05D4\u05E8\u05E8\u05D9 \u05E9\u05DE\u05E6\u05E4\u05D5\u05DF \u05D5\u05DE\u05DE\u05E2\u05E8\u05D1 \u05DC\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9, \u05D5\u05DE\u05D7\u05D1\u05E8 \u05D0\u05EA \u05D0\u05D6\u05D5\u05E8 \u05DE\u05D0\u05D4 \u05E8\u05D9\u05DD \u05D5\u05E4\u05D5\u05E0\u05D2 \u05D9\u05D0\u05E0\u05D2 \u05E2\u05DD \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05D5\u05D0\u05EA \u05D4\u05D3\u05E8\u05DA \u05D7\u05D6\u05E8\u05D4 \u05DC\u05E2\u05D9\u05E8. \u05D4\u05E1\u05D3\u05E8 \u05D4\u05DE\u05D3\u05D5\u05D9\u05E7 \u05D9\u05DB\u05D5\u05DC \u05DC\u05D4\u05E9\u05EA\u05E0\u05D5\u05EA, \u05D0\u05D1\u05DC \u05D4\u05EA\u05D7\u05D5\u05E9\u05D4 \u05E0\u05E9\u05D0\u05E8\u05EA: \u05DB\u05D1\u05D9\u05E9\u05D9\u05DD \u05D9\u05E8\u05D5\u05E7\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8, \u05E0\u05D5\u05E4\u05D9\u05DD \u05E8\u05D7\u05D1\u05D9\u05DD, \u05E7\u05D4\u05D9\u05DC\u05D5\u05EA \u05E7\u05D8\u05E0\u05D5\u05EA \u05D5\u05DE\u05E8\u05D7\u05D1 \u05D2\u05D3\u05D5\u05DC \u05D9\u05D5\u05EA\u05E8 \u05DE\u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05D0\u05D8\u05E8\u05E7\u05E6\u05D9\u05D5\u05EA \u05D4\u05DE\u05E8\u05DB\u05D6\u05D9 \u05D1\u05E2\u05D9\u05E8.

\u05D2\u05DD [\u05DE\u05D3\u05E8\u05D9\u05DA \u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2](/motorcycle-tours/samoeng-loop) \u05DE\u05D7\u05DC\u05E7 38 \u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05E9\u05DE\u05D5\u05E8\u05D9\u05DD \u05DC\u05E7\u05D1\u05D5\u05E6\u05D5\u05EA \u05E9\u05D9\u05DE\u05D5\u05E9\u05D9\u05D5\u05EA: \u05D8\u05D1\u05E2, \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05D5\u05D2\u05E0\u05D9\u05DD, \u05D0\u05D8\u05E8\u05E7\u05E6\u05D9\u05D5\u05EA, \u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA, \u05D0\u05D5\u05DB\u05DC, \u05DE\u05E7\u05D3\u05E9\u05D9\u05DD \u05D5\u05EA\u05E8\u05D1\u05D5\u05EA. \u05DB\u05DA \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D1\u05E0\u05D5\u05EA \u05D9\u05D5\u05DD \u05D0\u05D9\u05E9\u05D9 \u05D1\u05DE\u05E7\u05D5\u05DD \u05DC\u05E2\u05E7\u05D5\u05D1 \u05D0\u05D7\u05E8\u05D9 \u05EA\u05E1\u05E8\u05D9\u05D8 \u05EA\u05D9\u05D9\u05E8\u05D5\u05EA\u05D9 \u05DB\u05DC\u05DC\u05D9.

## \u05DE\u05D4 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05DC\u05D1 \u05D1\u05D9\u05D5\u05DD \u05D0\u05D7\u05D3?

\u05D9\u05D5\u05DD \u05DE\u05E6\u05D9\u05D0\u05D5\u05EA\u05D9 \u05D1\u05D3\u05E8\u05DA \u05DB\u05DC\u05DC \u05D1\u05D5\u05D7\u05E8 \u05DB\u05DE\u05D4 \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D8\u05D5\u05D1\u05D5\u05EA \u05D1\u05DE\u05E7\u05D5\u05DD \u05DC\u05E0\u05E1\u05D5\u05EA \u05DC\u05D0\u05E1\u05D5\u05E3 \u05D0\u05EA \u05DB\u05D5\u05DC\u05DF. \u05DC\u05E4\u05D9 \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05D5\u05D4\u05EA\u05E0\u05D0\u05D9\u05DD \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05DC\u05D1:

- \u05E2\u05E6\u05D9\u05E8\u05EA \u05D9\u05E2\u05E8 \u05D0\u05D5 \u05DE\u05E4\u05DC \u05DB\u05E9\u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05E7\u05E8\u05D9\u05E8 \u05D9\u05D5\u05EA\u05E8
- \u05EA\u05E6\u05E4\u05D9\u05EA \u05D4\u05E8\u05D9\u05DD \u05D0\u05D5 \u05D2\u05DF \u05DC\u05E6\u05D9\u05DC\u05D5\u05DD
- \u05D7\u05D5\u05D5\u05D4, \u05E2\u05E6\u05D9\u05E8\u05EA \u05E7\u05E4\u05D4 \u05D0\u05D5 \u05D0\u05E8\u05D5\u05D7\u05D4 \u05DE\u05E7\u05D5\u05DE\u05D9\u05EA
- \u05DB\u05E4\u05E8 \u05D0\u05D5 \u05E9\u05D5\u05E7 \u05E9\u05D1\u05D5 \u05D4\u05E7\u05E6\u05D1 \u05E0\u05E2\u05E9\u05D4 \u05D0\u05D9\u05D8\u05D9 \u05D9\u05D5\u05EA\u05E8
- \u05E7\u05D8\u05E2 \u05DB\u05D1\u05D9\u05E9 \u05E9\u05E7\u05D8 \u05E9\u05E4\u05E9\u05D5\u05D8 \u05E0\u05E2\u05D9\u05DD \u05DC\u05E0\u05E1\u05D5\u05E2 \u05D1\u05D5

\u05D7\u05DC\u05E7 \u05DE\u05D4\u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05DE\u05EA\u05D0\u05D9\u05DE\u05D9\u05DD \u05DC\u05D4\u05E6\u05E6\u05D4 \u05E7\u05E6\u05E8\u05D4, \u05D5\u05D0\u05D7\u05E8\u05D9\u05DD \u05D3\u05D5\u05E8\u05E9\u05D9\u05DD \u05D4\u05E4\u05E1\u05E7\u05D4 \u05D0\u05DE\u05D9\u05EA\u05D9\u05EA. \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05D9\u05DB\u05D5\u05DC \u05DC\u05E2\u05D6\u05D5\u05E8 \u05DC\u05D1\u05D7\u05D5\u05E8 \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05E9\u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05D6\u05D5 \u05DC\u05D6\u05D5 \u05DE\u05D1\u05D7\u05D9\u05E0\u05D4 \u05D2\u05D0\u05D5\u05D2\u05E8\u05E4\u05D9\u05EA \u05D5\u05DC\u05D4\u05E9\u05D0\u05D9\u05E8 \u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05D0\u05D7\u05E8\u05D9\u05DD \u05DC\u05D9\u05D5\u05DD \u05D4\u05D1\u05D0.

## \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05D1-4x4 \u05E4\u05E8\u05D8\u05D9

[\u05D8\u05D9\u05D5\u05DC \u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05E9\u05DC WIRO](/tours/samoeng-loop-mountain-circuit) \u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05E8\u05D5\u05E6\u05D9\u05DD \u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05E8\u05D9\u05DD \u05E4\u05E8\u05D8\u05D9 \u05E2\u05DD \u05D0\u05E4\u05E9\u05E8\u05D5\u05EA \u05DC\u05E9\u05E0\u05D5\u05EA \u05D0\u05EA \u05D4\u05E7\u05E6\u05D1. 4x4 \u05E9\u05D9\u05DE\u05D5\u05E9\u05D9 \u05DB\u05D0\u05E9\u05E8 \u05E8\u05D5\u05E6\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8 \u05DE\u05D4\u05DB\u05D1\u05D9\u05E9 \u05D4\u05E8\u05D0\u05E9\u05D9, \u05DB\u05D0\u05E9\u05E8 \u05D9\u05DC\u05D3\u05D9\u05DD \u05D0\u05D5 \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05DE\u05D1\u05D5\u05D2\u05E8\u05D9\u05DD \u05E6\u05E8\u05D9\u05DB\u05D9\u05DD \u05D1\u05E1\u05D9\u05E1 \u05E0\u05D5\u05D7 \u05D1\u05D9\u05DF \u05D4\u05DC\u05D9\u05DB\u05D5\u05EA, \u05D0\u05D5 \u05DB\u05D0\u05E9\u05E8 \u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05DE\u05E9\u05E0\u05D4 \u05D0\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05D8\u05D5\u05D1 \u05D1\u05D9\u05D5\u05EA\u05E8.

\u05E1\u05E4\u05E8\u05D5 \u05DC-WIRO \u05E2\u05DC \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05DE\u05E8\u05D0\u05E9: \u05D2\u05D9\u05DC\u05D0\u05D9\u05DD, \u05E0\u05D5\u05D7\u05D5\u05EA \u05D1\u05D4\u05DC\u05D9\u05DB\u05D4, \u05E6\u05E8\u05DB\u05D9 \u05D0\u05D5\u05DB\u05DC, \u05E8\u05D2\u05D9\u05E9\u05D5\u05EA \u05DC\u05E0\u05E1\u05D9\u05E2\u05D5\u05EA \u05DE\u05E4\u05D5\u05EA\u05DC\u05D5\u05EA \u05D5\u05D4\u05D0\u05DD \u05E6\u05D9\u05DC\u05D5\u05DD \u05D0\u05D5 \u05DE\u05E4\u05D2\u05E9 \u05E2\u05DD \u05D4\u05D7\u05D9\u05D9\u05DD \u05D4\u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD \u05D7\u05E9\u05D5\u05D1\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8 \u05DE\u05D4\u05E1\u05E4\u05E7. \u05D1\u05DE\u05E1\u05DC\u05D5\u05DC \u05E4\u05E8\u05D8\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D5\u05D5\u05EA\u05E8 \u05E2\u05DC \u05E2\u05E6\u05D9\u05E8\u05D4 \u05E9\u05DC\u05D0 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05D5\u05DC\u05E9\u05D4\u05D5\u05EA \u05D6\u05DE\u05DF \u05E8\u05D1 \u05D9\u05D5\u05EA\u05E8 \u05D1\u05DE\u05E7\u05D5\u05DD \u05E9\u05DB\u05DF \u05DE\u05EA\u05D0\u05D9\u05DD.

## \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05D1\u05D0\u05D5\u05E4\u05E0\u05D5\u05E2

\u05E8\u05D5\u05DB\u05D1\u05D9\u05DD \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1[\u05DE\u05D3\u05E8\u05D9\u05DA \u05D4\u05D0\u05D5\u05E4\u05E0\u05D5\u05E2 \u05E9\u05DC \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2](/motorcycle-tours/samoeng-loop) \u05DB\u05D3\u05D9 \u05DC\u05D4\u05D1\u05D9\u05DF \u05D0\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D9\u05E6\u05D9\u05D0\u05D4. \u05E4\u05EA\u05D7\u05D5 \u05D0\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05DC\u05E4\u05D9 \u05DE\u05E7\u05D8\u05E2\u05D9\u05DD, \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05E4\u05E0\u05D9 \u05D4\u05D3\u05E8\u05DA \u05D5\u05D0\u05EA \u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05E1\u05DE\u05D5\u05DA \u05DC\u05D9\u05E6\u05D9\u05D0\u05D4 \u05D5\u05D4\u05E9\u05D0\u05D9\u05E8\u05D5 \u05DE\u05E1\u05E4\u05D9\u05E7 \u05D0\u05D5\u05E8 \u05D9\u05D5\u05DD \u05DC\u05D7\u05D6\u05E8\u05D4. \u05DE\u05E7\u05D5\u05DD \u05E9\u05DE\u05D5\u05E8 \u05D4\u05D5\u05D0 \u05E8\u05E2\u05D9\u05D5\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4, \u05DC\u05D0 \u05D4\u05D1\u05D8\u05D7\u05D4 \u05E9\u05D4\u05D5\u05D0 \u05E4\u05EA\u05D5\u05D7 \u05D0\u05D5 \u05DE\u05EA\u05D0\u05D9\u05DD \u05D1\u05DB\u05DC \u05D9\u05D5\u05DD.

\u05D4\u05DC\u05D5\u05DC\u05D0\u05D4 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05DC\u05E8\u05D5\u05DB\u05D1\u05D9\u05DD \u05E9\u05E0\u05D5\u05D7\u05D9\u05DD \u05E2\u05DD \u05E4\u05E0\u05D9\u05D5\u05EA \u05D4\u05E8\u05D9\u05DD \u05D5\u05EA\u05E0\u05D0\u05D9\u05DD \u05DE\u05E9\u05EA\u05E0\u05D9\u05DD. \u05D0\u05DD \u05D6\u05D5 \u05D4\u05E4\u05E2\u05DD \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 \u05E9\u05DC\u05DB\u05DD \u05D1\u05E8\u05DB\u05D9\u05D1\u05D4 \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3, \u05E9\u05D0\u05DC\u05D5 \u05E2\u05DC \u05E8\u05E6\u05E3 \u05D4\u05DB\u05D1\u05D9\u05E9\u05D9\u05DD, \u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05D3\u05DC\u05E7, \u05E6\u05D9\u05D5\u05D3 \u05DE\u05D2\u05DF \u05D5\u05D4\u05D0\u05DD \u05DE\u05D3\u05E8\u05D9\u05DA \u05D0\u05D5 \u05EA\u05DE\u05D9\u05DB\u05D4 \u05D9\u05D4\u05E4\u05DB\u05D5 \u05D0\u05EA \u05D4\u05D9\u05D5\u05DD \u05DC\u05E8\u05D2\u05D5\u05E2 \u05D9\u05D5\u05EA\u05E8.

## \u05DE\u05EA\u05D9 \u05DC\u05E0\u05E1\u05D5\u05E2 \u05D5\u05DE\u05D4 \u05DC\u05D4\u05D1\u05D9\u05D0

\u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05D1\u05D4\u05E8\u05D9\u05DD \u05D9\u05DB\u05D5\u05DC \u05DC\u05D4\u05E9\u05EA\u05E0\u05D5\u05EA \u05D1\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05D4\u05E2\u05D5\u05E0\u05D4 \u05D4\u05D9\u05E8\u05D5\u05E7\u05D4 \u05E2\u05E9\u05D5\u05D9\u05D4 \u05DC\u05D4\u05D1\u05D9\u05D0 \u05D6\u05E8\u05D9\u05DE\u05D5\u05EA \u05DE\u05DC\u05D0\u05D5\u05EA \u05D9\u05D5\u05EA\u05E8 \u05D5\u05E6\u05D1\u05E2 \u05E2\u05DE\u05D5\u05E7, \u05D5\u05D4\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05D4\u05D9\u05D1\u05E9\u05D9\u05DD \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D4\u05E6\u05D9\u05E2 \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05D1\u05E8\u05D5\u05E8\u05D5\u05EA \u05D9\u05D5\u05EA\u05E8. \u05D0\u05E3 \u05E2\u05D5\u05E0\u05D4 \u05D0\u05D9\u05E0\u05D4 \u05DE\u05D1\u05D8\u05D9\u05D7\u05D4 \u05D3\u05E8\u05DA \u05D0\u05D5 \u05E0\u05D5\u05E3 \u05DE\u05E1\u05D5\u05D9\u05DE\u05D9\u05DD, \u05D5\u05DC\u05DB\u05DF \u05D7\u05E9\u05D5\u05D1 \u05DC\u05D0\u05E9\u05E8 \u05EA\u05E0\u05D0\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D9\u05E6\u05D9\u05D0\u05D4.

\u05D4\u05D1\u05D9\u05D0\u05D5 \u05E0\u05E2\u05DC\u05D9\u05D9\u05DD \u05E1\u05D2\u05D5\u05E8\u05D5\u05EA, \u05DE\u05D9\u05DD, \u05D4\u05D2\u05E0\u05D4 \u05DE\u05D4\u05E9\u05DE\u05E9, \u05E9\u05DB\u05D1\u05D4 \u05E7\u05DC\u05D4, \u05D7\u05D5\u05DE\u05E8 \u05E0\u05D2\u05D3 \u05D9\u05EA\u05D5\u05E9\u05D9\u05DD \u05D5\u05E0\u05E8\u05EA\u05D9\u05E7 \u05E2\u05DE\u05D9\u05D3 \u05DC\u05DE\u05D9\u05DD \u05DC\u05D8\u05DC\u05E4\u05D5\u05DF. \u05E7\u05D7\u05D5 \u05DE\u05E2\u05D8 \u05DE\u05D6\u05D5\u05DE\u05DF \u05DC\u05E7\u05E0\u05D9\u05D5\u05EA \u05E7\u05D8\u05E0\u05D5\u05EA, \u05D0\u05DA \u05D4\u05E9\u05D0\u05D9\u05E8\u05D5 \u05D0\u05EA \u05EA\u05D9\u05E7 \u05D4\u05D9\u05D5\u05DD \u05E7\u05DC. \u05D0\u05DD \u05DE\u05D9\u05E9\u05D4\u05D5 \u05E8\u05D2\u05D9\u05E9 \u05DC\u05E0\u05E1\u05D9\u05E2\u05D5\u05EA, \u05E1\u05E4\u05E8\u05D5 \u05E2\u05DC \u05DB\u05DA \u05DE\u05E8\u05D0\u05E9 \u05D5\u05EA\u05DB\u05E0\u05E0\u05D5 \u05D9\u05D5\u05EA\u05E8 \u05D4\u05E4\u05E1\u05E7\u05D5\u05EA.

## \u05D4\u05D0\u05DD \u05D6\u05D4 \u05D9\u05D5\u05DD \u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05E9\u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05DB\u05DD?

\u05D1\u05D7\u05E8\u05D5 \u05D1\u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05D0\u05DD \u05D0\u05EA\u05DD \u05E8\u05D5\u05E6\u05D9\u05DD \u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05E8\u05D9\u05DD \u05DE\u05D2\u05D5\u05D5\u05DF, \u05E0\u05E1\u05D9\u05E2\u05D4 \u05E0\u05D5\u05E4\u05D9\u05EA, \u05D0\u05D5\u05D5\u05D9\u05E8\u05D4 \u05DB\u05E4\u05E8\u05D9\u05EA \u05D5\u05D7\u05D5\u05E4\u05E9 \u05DC\u05D1\u05D7\u05D5\u05E8 \u05E1\u05D5\u05D2\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD \u05E9\u05DC \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA. \u05D1\u05D7\u05E8\u05D5 \u05D1[\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2](/tours/mae-kampong-hidden-village) \u05D0\u05DD \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05DE\u05E2\u05D3\u05D9\u05E4\u05D4 \u05D9\u05D5\u05DD \u05E8\u05D2\u05D5\u05E2 \u05D9\u05D5\u05EA\u05E8 \u05D1\u05DB\u05E4\u05E8 \u05D5\u05D1\u05D9\u05E2\u05E8 \u05E2\u05DD \u05D9\u05D5\u05EA\u05E8 \u05D6\u05DE\u05DF \u05DC\u05E7\u05E4\u05D4 \u05D5\u05DC\u05D0\u05D5\u05D5\u05D9\u05E8\u05D4 \u05DE\u05E7\u05D5\u05DE\u05D9\u05EA. \u05D1\u05D7\u05E8\u05D5 \u05D1\u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF \u05D0\u05DD \u05D4\u05E2\u05D3\u05D9\u05E4\u05D5\u05EA \u05D4\u05D9\u05D0 \u05D4\u05D4\u05E8 \u05D4\u05D2\u05D1\u05D5\u05D4 \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3, \u05DE\u05E4\u05DC\u05D9\u05DD \u05D5\u05E0\u05D5\u05E4\u05D9 \u05E8\u05DE\u05D4 \u05E7\u05E8\u05D9\u05E8\u05D9\u05DD.

\u05D0\u05D9\u05DF \u05DE\u05E1\u05DC\u05D5\u05DC \u05D0\u05D7\u05D3 \u05E9\u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05DB\u05DC \u05DE\u05D8\u05D9\u05D9\u05DC. \u05E9\u05DC\u05D7\u05D5 \u05DC[WIRO 4x4](/contact) \u05D0\u05EA \u05D4\u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD, \u05D2\u05D5\u05D3\u05DC \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4, \u05D4\u05D2\u05D9\u05DC\u05D9\u05DD, \u05EA\u05D7\u05D5\u05DE\u05D9 \u05D4\u05E2\u05E0\u05D9\u05D9\u05DF \u05D5\u05D4\u05E7\u05E6\u05D1 \u05D4\u05E8\u05E6\u05D5\u05D9. \u05D4\u05E6\u05D5\u05D5\u05EA \u05D9\u05D5\u05DB\u05DC \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05EA\u05E0\u05D0\u05D9\u05DD \u05D4\u05E2\u05D3\u05DB\u05E0\u05D9\u05D9\u05DD \u05D5\u05DC\u05D4\u05E6\u05D9\u05E2 \u05EA\u05DB\u05E0\u05D9\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05DE\u05E6\u05D9\u05D0\u05D5\u05EA\u05D9\u05EA \u05DC\u05D9\u05D5\u05DD \u05E9\u05DC\u05DB\u05DD.`
      )
    },
    "mae-hong-son-loop-guide-chiang-mai": {
      title: t2(
        "Mae Hong Son Loop from Chiang Mai: How to Plan 4, 5 or 6 Days",
        "\u05DC\u05D5\u05DC\u05D0\u05EA \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9: \u05D0\u05D9\u05DA \u05DC\u05EA\u05DB\u05E0\u05DF 4, 5 \u05D0\u05D5 6 \u05D9\u05DE\u05D9\u05DD"
      ),
      date: t2("September 13, 2026", "13 \u05D1\u05E1\u05E4\u05D8\u05DE\u05D1\u05E8 2026"),
      readTime: t2("8 min read", "8 \u05D3\u05E7\u05D5\u05EA \u05E7\u05E8\u05D9\u05D0\u05D4"),
      image: "/images/optimized/mae-hong-son-loop-route.webp",
      content: t2(
        `# Mae Hong Son Loop from Chiang Mai: How to Plan 4, 5 or 6 Days

The Mae Hong Son Loop is not a quick day trip from Chiang Mai. It is a multi-day mountain journey through western Northern Thailand, with long bends, changing elevations, small towns, caves, viewpoints, temples, and the question every good route must answer: how much time should you leave to stop?

WIRO's [Mae Hong Son Loop local guide](/motorcycle-tours/mae-hong-son-loop) is built for that planning stage. It serves motorcycle travelers and private 4x4 travelers, and it presents route ideas rather than pretending that one fixed itinerary works for every group.

## The route in simple terms

A useful way to understand the loop is as a sequence of landscapes:

1. Chiang Mai to Mae Sariang through the southern mountain road
2. Mae Sariang to Khun Yuam
3. Khun Yuam to Mae Hong Son town
4. Time around Mae Hong Son and optional northern detours
5. Mae Hong Son through Pang Mapha and Tham Lod toward Pai
6. Pai back to Chiang Mai

The exact road, stop order, and overnight plan should be checked close to departure. Mountain weather, haze, road works, local access rules, and the group's energy can all change the best version of the route.

## Choosing the right pace

### Four days: for experienced road travelers

Four days keeps the loop moving. It can work for travelers who are comfortable with longer riding or driving days and who already know which highlights matter most. There is less room for optional detours, slow mornings, or changing the plan after a weather check.

### Five days: a practical balance

Five days gives the route more breathing room. It can balance the western mountain stages with time in Mae Hong Son or Pai, without turning every day into a race. This is often a sensible starting point for a group that wants scenery and a few meaningful stops.

### Six days: the complete, slower version

Six days is the better choice when the journey matters as much as the arrival. It leaves space for Mae Hong Son town, local viewpoints, a cave or village detour, and time to change the order when conditions are not ideal. It is also easier on families, photographers, and travelers who do not want every day to be a long transport day.

## Places that may deserve time

The route can include very different experiences. Mae Hong Son town brings temple and lake scenery, including the hilltop Wat Phra That Doi Kong Mu viewpoint. Around Pang Mapha and Tham Lod, the focus shifts to caves, rivers, and karst landscapes. Pai can be a relaxed overnight base or simply one stage of the larger journey.

Depending on the season and the route check, travelers may also ask about Khun Yuam, Ban Jabo, Ban Rak Thai, Pang Ung, Su Tong Pae, hot springs, or seasonal flower areas. These are planning options, not promises that every place is open, accessible, or right for the same day. Ask WIRO to confirm what is realistic for your dates.

## Motorcycle or private 4x4?

Motorcycle travel makes the bends and changing landscapes the center of the experience. It suits riders with the right license, protective equipment, riding confidence, and a willingness to review weather and road conditions every day. The [motorcycle planning page](/motorcycle-tours/mae-hong-son-loop) lets you compare different trip lengths before asking for a quotation.

A private 4x4 can make the same region more comfortable for a family, a mixed-age group, or travelers who want a guide to handle navigation and local coordination. It also gives the group a stable base for luggage, breaks, and route changes. Vehicle choice does not remove the need for planning: the final route, accommodation, inclusions, availability, and price must be confirmed with WIRO.

## Practical preparation

Pack for both warm lowland weather and cooler mountain evenings. Bring layers, closed shoes, sun protection, rain protection, a small first-aid kit, personal medicine, and a waterproof phone pouch. Travelers who are sensitive to motion should plan ahead; the roads are genuinely winding.

Do not treat an old map, a social-media post, or a saved attraction as live operating information. Check road conditions, weather, air quality, opening status, and any access requirements before each stage. A responsible guide may shorten a day, reverse the order, or remove a stop when the conditions call for it.

## Is the Mae Hong Son Loop right for you?

Choose it when you want a road journey and have enough nights to let the landscape unfold. If you only have one day from Chiang Mai, a closer route such as [Mae Kampong](/tours/mae-kampong-hidden-village), [Samoeng](/tours/samoeng-loop-mountain-circuit), or Doi Inthanon will usually be more realistic.

Start with the [Mae Hong Son Loop atlas](/motorcycle-tours/mae-hong-son-loop), choose a pace and vehicle, then [ask WIRO 4x4 to help shape the route](/contact). Send your dates, group size, riding or travel experience, must-see places, and preferred level of comfort. WIRO can then confirm what can actually be arranged for your trip.`,
        `# \u05DC\u05D5\u05DC\u05D0\u05EA \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9: \u05D0\u05D9\u05DA \u05DC\u05EA\u05DB\u05E0\u05DF 4, 5 \u05D0\u05D5 6 \u05D9\u05DE\u05D9\u05DD

\u05DC\u05D5\u05DC\u05D0\u05EA \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u05D0\u05D9\u05E0\u05D4 \u05D8\u05D9\u05D5\u05DC \u05D9\u05D5\u05DD \u05E7\u05E6\u05E8 \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9. \u05D6\u05D4\u05D5 \u05DE\u05E1\u05E2 \u05D4\u05E8\u05D9\u05DD \u05E9\u05DC \u05DB\u05DE\u05D4 \u05D9\u05DE\u05D9\u05DD \u05D1\u05E6\u05E4\u05D5\u05DF-\u05DE\u05E2\u05E8\u05D1 \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3, \u05E2\u05DD \u05E4\u05E0\u05D9\u05D5\u05EA \u05D0\u05E8\u05D5\u05DB\u05D5\u05EA, \u05E9\u05D9\u05E0\u05D5\u05D9\u05D9 \u05D2\u05D5\u05D1\u05D4, \u05E2\u05D9\u05D9\u05E8\u05D5\u05EA \u05E7\u05D8\u05E0\u05D5\u05EA, \u05DE\u05E2\u05E8\u05D5\u05EA, \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA, \u05DE\u05E7\u05D3\u05E9\u05D9\u05DD \u05D5\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E9\u05DB\u05DC \u05DE\u05E1\u05DC\u05D5\u05DC \u05D8\u05D5\u05D1 \u05E6\u05E8\u05D9\u05DA \u05DC\u05E2\u05E0\u05D5\u05EA \u05E2\u05DC\u05D9\u05D4: \u05DB\u05DE\u05D4 \u05D6\u05DE\u05DF \u05DE\u05E9\u05D0\u05D9\u05E8\u05D9\u05DD \u05DC\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA?

[\u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05D4\u05DE\u05E7\u05D5\u05DE\u05D9 \u05E9\u05DC WIRO \u05DC\u05DC\u05D5\u05DC\u05D0\u05EA \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF](/motorcycle-tours/mae-hong-son-loop) \u05E0\u05D1\u05E0\u05D4 \u05D1\u05D3\u05D9\u05D5\u05E7 \u05DC\u05E9\u05DC\u05D1 \u05D4\u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05D6\u05D4. \u05D4\u05D5\u05D0 \u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05E8\u05D5\u05DB\u05D1\u05D9 \u05D0\u05D5\u05E4\u05E0\u05D5\u05E2 \u05D5\u05DC\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D1-4x4 \u05E4\u05E8\u05D8\u05D9 \u05D5\u05DE\u05E6\u05D9\u05D2 \u05E8\u05E2\u05D9\u05D5\u05E0\u05D5\u05EA \u05DC\u05DE\u05E1\u05DC\u05D5\u05DC, \u05D1\u05DC\u05D9 \u05DC\u05D4\u05E2\u05DE\u05D9\u05D3 \u05E4\u05E0\u05D9\u05DD \u05E9\u05DE\u05E1\u05DC\u05D5\u05DC \u05E7\u05D1\u05D5\u05E2 \u05D0\u05D7\u05D3 \u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05DB\u05DC \u05E7\u05D1\u05D5\u05E6\u05D4.

## \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D1\u05E7\u05D9\u05E6\u05D5\u05E8

\u05D3\u05E8\u05DA \u05D8\u05D5\u05D1\u05D4 \u05DC\u05D4\u05D1\u05D9\u05DF \u05D0\u05EA \u05D4\u05DC\u05D5\u05DC\u05D0\u05D4 \u05D4\u05D9\u05D0 \u05DB\u05E8\u05E6\u05E3 \u05E9\u05DC \u05E0\u05D5\u05E4\u05D9\u05DD:

1. \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05DC\u05DE\u05D0\u05D4 \u05E1\u05E8\u05D9\u05D0\u05E0\u05D2 \u05D3\u05E8\u05DA \u05DB\u05D1\u05D9\u05E9 \u05D4\u05D4\u05E8\u05D9\u05DD \u05D4\u05D3\u05E8\u05D5\u05DE\u05D9
2. \u05DE\u05DE\u05D0\u05D4 \u05E1\u05E8\u05D9\u05D0\u05E0\u05D2 \u05DC\u05E7\u05D5\u05DF \u05D9\u05D0\u05DD
3. \u05DE\u05E7\u05D5\u05DF \u05D9\u05D0\u05DD \u05DC\u05E2\u05D9\u05E8 \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF
4. \u05D6\u05DE\u05DF \u05D1\u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u05D5\u05E2\u05D9\u05E7\u05D5\u05E4\u05D9\u05DD \u05E6\u05E4\u05D5\u05E0\u05D9\u05D9\u05DD \u05D0\u05E4\u05E9\u05E8\u05D9\u05D9\u05DD
5. \u05DE\u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u05D3\u05E8\u05DA \u05E4\u05D0\u05E0\u05D2 \u05DE\u05D0\u05E4\u05D4 \u05D5\u05EA\u05D0\u05DD \u05DC\u05D5\u05D3 \u05DC\u05DB\u05D9\u05D5\u05D5\u05DF \u05E4\u05D0\u05D9
6. \u05DE\u05E4\u05D0\u05D9 \u05D7\u05D6\u05E8\u05D4 \u05DC\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9

\u05D0\u05EA \u05D4\u05DB\u05D1\u05D9\u05E9 \u05D4\u05DE\u05D3\u05D5\u05D9\u05E7, \u05E1\u05D3\u05E8 \u05D4\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D5\u05EA\u05DB\u05E0\u05D9\u05EA \u05D4\u05DC\u05D9\u05E0\u05D5\u05EA \u05E6\u05E8\u05D9\u05DA \u05DC\u05D1\u05D3\u05D5\u05E7 \u05E1\u05DE\u05D5\u05DA \u05DC\u05D9\u05E6\u05D9\u05D0\u05D4. \u05DE\u05D6\u05D2 \u05D0\u05D5\u05D5\u05D9\u05E8 \u05D4\u05E8\u05E8\u05D9, \u05D0\u05D5\u05D1\u05DA, \u05E2\u05D1\u05D5\u05D3\u05D5\u05EA \u05D1\u05DB\u05D1\u05D9\u05E9, \u05DB\u05DC\u05DC\u05D9 \u05D2\u05D9\u05E9\u05D4 \u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD \u05D5\u05D4\u05D0\u05E0\u05E8\u05D2\u05D9\u05D4 \u05E9\u05DC \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05E9\u05E0\u05D5\u05EA \u05D0\u05EA \u05D4\u05D2\u05E8\u05E1\u05D4 \u05D4\u05D8\u05D5\u05D1\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8 \u05E9\u05DC \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC.

## \u05D1\u05D7\u05D9\u05E8\u05EA \u05D4\u05E7\u05E6\u05D1 \u05D4\u05E0\u05DB\u05D5\u05DF

### \u05D0\u05E8\u05D1\u05E2\u05D4 \u05D9\u05DE\u05D9\u05DD: \u05DC\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9 \u05DB\u05D1\u05D9\u05E9\u05D9\u05DD \u05DE\u05E0\u05D5\u05E1\u05D9\u05DD

\u05D0\u05E8\u05D1\u05E2\u05D4 \u05D9\u05DE\u05D9\u05DD \u05DE\u05E9\u05D0\u05D9\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05DC\u05D5\u05DC\u05D0\u05D4 \u05D1\u05EA\u05E0\u05D5\u05E2\u05D4. \u05D6\u05D4 \u05D9\u05DB\u05D5\u05DC \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05DC\u05DE\u05D9 \u05E9\u05E0\u05D5\u05D7 \u05DC\u05D5 \u05E2\u05DD \u05D9\u05DE\u05D9 \u05E8\u05DB\u05D9\u05D1\u05D4 \u05D0\u05D5 \u05E0\u05E1\u05D9\u05E2\u05D4 \u05D0\u05E8\u05D5\u05DB\u05D9\u05DD \u05D5\u05D9\u05D5\u05D3\u05E2 \u05DE\u05E8\u05D0\u05E9 \u05D0\u05D9\u05DC\u05D5 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05D4\u05DB\u05D9 \u05D7\u05E9\u05D5\u05D1\u05D5\u05EA \u05DC\u05D5. \u05D9\u05E9 \u05E4\u05D7\u05D5\u05EA \u05DE\u05E7\u05D5\u05DD \u05DC\u05E2\u05D9\u05E7\u05D5\u05E4\u05D9\u05DD, \u05DC\u05D1\u05E7\u05E8\u05D9\u05DD \u05D0\u05D9\u05D8\u05D9\u05D9\u05DD \u05D0\u05D5 \u05DC\u05E9\u05D9\u05E0\u05D5\u05D9 \u05EA\u05DB\u05E0\u05D9\u05EA \u05DC\u05D0\u05D7\u05E8 \u05D1\u05D3\u05D9\u05E7\u05EA \u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8.

### \u05D7\u05DE\u05D9\u05E9\u05D4 \u05D9\u05DE\u05D9\u05DD: \u05D0\u05D9\u05D6\u05D5\u05DF \u05DE\u05E2\u05E9\u05D9

\u05D7\u05DE\u05D9\u05E9\u05D4 \u05D9\u05DE\u05D9\u05DD \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05DC\u05DE\u05E1\u05DC\u05D5\u05DC \u05D9\u05D5\u05EA\u05E8 \u05D0\u05D5\u05D5\u05D9\u05E8. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D0\u05D6\u05DF \u05D1\u05D9\u05DF \u05DE\u05E7\u05D8\u05E2\u05D9 \u05D4\u05D4\u05E8\u05D9\u05DD \u05D4\u05DE\u05E2\u05E8\u05D1\u05D9\u05D9\u05DD \u05DC\u05D1\u05D9\u05DF \u05D6\u05DE\u05DF \u05D1\u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u05D0\u05D5 \u05D1\u05E4\u05D0\u05D9, \u05D1\u05DC\u05D9 \u05DC\u05D4\u05E4\u05D5\u05DA \u05DB\u05DC \u05D9\u05D5\u05DD \u05DC\u05DE\u05E8\u05D5\u05E5. \u05D6\u05D5 \u05E0\u05E7\u05D5\u05D3\u05EA \u05E4\u05EA\u05D9\u05D7\u05D4 \u05D8\u05D5\u05D1\u05D4 \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E9\u05E8\u05D5\u05E6\u05D4 \u05E0\u05D5\u05E4\u05D9\u05DD \u05D5\u05DB\u05DE\u05D4 \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05DE\u05E9\u05DE\u05E2\u05D5\u05EA\u05D9\u05D5\u05EA.

### \u05E9\u05D9\u05E9\u05D4 \u05D9\u05DE\u05D9\u05DD: \u05D4\u05D2\u05E8\u05E1\u05D4 \u05D4\u05DE\u05DC\u05D0\u05D4 \u05D5\u05D4\u05E8\u05D2\u05D5\u05E2\u05D4

\u05E9\u05D9\u05E9\u05D4 \u05D9\u05DE\u05D9\u05DD \u05DE\u05EA\u05D0\u05D9\u05DE\u05D9\u05DD \u05DB\u05D0\u05E9\u05E8 \u05D4\u05DE\u05E1\u05E2 \u05D7\u05E9\u05D5\u05D1 \u05DC\u05D0 \u05E4\u05D7\u05D5\u05EA \u05DE\u05D4\u05D4\u05D2\u05E2\u05D4. \u05D4\u05DD \u05DE\u05E9\u05D0\u05D9\u05E8\u05D9\u05DD \u05DE\u05E7\u05D5\u05DD \u05DC\u05E2\u05D9\u05E8 \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF, \u05DC\u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05DE\u05E7\u05D5\u05DE\u05D9\u05D5\u05EA, \u05DC\u05E2\u05D9\u05E7\u05D5\u05E3 \u05DC\u05DE\u05E2\u05E8\u05D4 \u05D0\u05D5 \u05DC\u05DB\u05E4\u05E8 \u05D5\u05DC\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05E1\u05D3\u05E8 \u05DB\u05D0\u05E9\u05E8 \u05D4\u05EA\u05E0\u05D0\u05D9\u05DD \u05D0\u05D9\u05E0\u05DD \u05D0\u05D9\u05D3\u05D9\u05D0\u05DC\u05D9\u05D9\u05DD. \u05DB\u05DA \u05D2\u05DD \u05E7\u05DC \u05D9\u05D5\u05EA\u05E8 \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA, \u05DC\u05E6\u05DC\u05DE\u05D9\u05DD \u05D5\u05DC\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05DC\u05D0 \u05E8\u05D5\u05E6\u05D9\u05DD \u05E9\u05DB\u05DC \u05D9\u05D5\u05DD \u05D9\u05D4\u05D9\u05D4 \u05D9\u05D5\u05DD \u05E0\u05E1\u05D9\u05E2\u05D4 \u05D0\u05E8\u05D5\u05DA.

## \u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05E9\u05E2\u05E9\u05D5\u05D9\u05D9\u05DD \u05DC\u05D4\u05E6\u05D3\u05D9\u05E7 \u05D6\u05DE\u05DF

\u05E2\u05D9\u05E8 \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u05DE\u05E6\u05D9\u05E2\u05D4 \u05E0\u05D5\u05E4\u05D9 \u05DE\u05E7\u05D3\u05E9\u05D9\u05DD \u05D5\u05D0\u05D2\u05DD, \u05DB\u05D5\u05DC\u05DC \u05EA\u05E6\u05E4\u05D9\u05EA \u05D5\u05D5\u05D0\u05D8 \u05E4\u05E8\u05D4 \u05D8\u05D0\u05D8 \u05D3\u05D5\u05D9 \u05E7\u05D5\u05E0\u05D2 \u05DE\u05D5 \u05D1\u05E8\u05D0\u05E9 \u05D4\u05D2\u05D1\u05E2\u05D4. \u05D1\u05D0\u05D6\u05D5\u05E8 \u05E4\u05D0\u05E0\u05D2 \u05DE\u05D0\u05E4\u05D4 \u05D5\u05EA\u05D0\u05DD \u05DC\u05D5\u05D3 \u05D4\u05D7\u05D5\u05D5\u05D9\u05D4 \u05DE\u05E9\u05EA\u05E0\u05D4 \u05DC\u05DE\u05E2\u05E8\u05D5\u05EA, \u05E0\u05D4\u05E8\u05D5\u05EA \u05D5\u05E0\u05D5\u05E4\u05D9 \u05E7\u05D0\u05E8\u05E1\u05D8. \u05E4\u05D0\u05D9 \u05D9\u05DB\u05D5\u05DC\u05D4 \u05DC\u05D4\u05D9\u05D5\u05EA \u05D1\u05E1\u05D9\u05E1 \u05E8\u05D2\u05D5\u05E2 \u05DC\u05DC\u05D9\u05E0\u05D4 \u05D0\u05D5 \u05E8\u05E7 \u05D0\u05D7\u05D3 \u05DE\u05DE\u05E7\u05D8\u05E2\u05D9 \u05D4\u05DE\u05E1\u05E2 \u05D4\u05D2\u05D3\u05D5\u05DC.

\u05DC\u05E4\u05D9 \u05D4\u05E2\u05D5\u05E0\u05D4 \u05D5\u05D1\u05D3\u05D9\u05E7\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05D0\u05D5\u05DC \u05D2\u05DD \u05E2\u05DC \u05E7\u05D5\u05DF \u05D9\u05D0\u05DD, \u05D1\u05D0\u05DF \u05D2'\u05D0\u05D1\u05D5, \u05D1\u05D0\u05DF \u05E8\u05D0\u05E7 \u05EA\u05D0\u05D9, \u05E4\u05D0\u05E0\u05D2 \u05D0\u05D5\u05E0\u05D2, \u05E1\u05D5 \u05D8\u05D5\u05E0\u05D2 \u05E4\u05D4, \u05DE\u05E2\u05D9\u05D9\u05E0\u05D5\u05EA \u05D7\u05DE\u05D9\u05DD \u05D0\u05D5 \u05D0\u05D6\u05D5\u05E8\u05D9 \u05E4\u05E8\u05D9\u05D7\u05D4 \u05E2\u05D5\u05E0\u05EA\u05D9\u05D9\u05DD. \u05D0\u05DC\u05D4 \u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05DC\u05EA\u05DB\u05E0\u05D5\u05DF, \u05DC\u05D0 \u05D4\u05D1\u05D8\u05D7\u05D4 \u05E9\u05DB\u05DC \u05DE\u05E7\u05D5\u05DD \u05E4\u05EA\u05D5\u05D7, \u05E0\u05D2\u05D9\u05E9 \u05D0\u05D5 \u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05D0\u05D5\u05EA\u05D5 \u05D9\u05D5\u05DD. \u05D1\u05E7\u05E9\u05D5 \u05DE-WIRO \u05DC\u05D0\u05E9\u05E8 \u05DE\u05D4 \u05DE\u05E6\u05D9\u05D0\u05D5\u05EA\u05D9 \u05DC\u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD \u05E9\u05DC\u05DB\u05DD.

## \u05D0\u05D5\u05E4\u05E0\u05D5\u05E2 \u05D0\u05D5 4x4 \u05E4\u05E8\u05D8\u05D9?

\u05E8\u05DB\u05D9\u05D1\u05D4 \u05E2\u05DC \u05D0\u05D5\u05E4\u05E0\u05D5\u05E2 \u05D4\u05D5\u05E4\u05DB\u05EA \u05D0\u05EA \u05D4\u05E4\u05E0\u05D9\u05D5\u05EA \u05D5\u05D0\u05EA \u05E9\u05D9\u05E0\u05D5\u05D9\u05D9 \u05D4\u05E0\u05D5\u05E3 \u05DC\u05DE\u05E8\u05DB\u05D6 \u05D4\u05D7\u05D5\u05D5\u05D9\u05D4. \u05D4\u05D9\u05D0 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05DC\u05E8\u05D5\u05DB\u05D1\u05D9\u05DD \u05E2\u05DD \u05E8\u05D9\u05E9\u05D9\u05D5\u05DF \u05D5\u05E6\u05D9\u05D5\u05D3 \u05DE\u05D2\u05DF \u05DE\u05EA\u05D0\u05D9\u05DE\u05D9\u05DD, \u05D1\u05D9\u05D8\u05D7\u05D5\u05DF \u05D1\u05E8\u05DB\u05D9\u05D1\u05D4 \u05D5\u05E0\u05DB\u05D5\u05E0\u05D5\u05EA \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DE\u05D6\u05D2 \u05D0\u05D5\u05D5\u05D9\u05E8 \u05D5\u05EA\u05E0\u05D0\u05D9 \u05D3\u05E8\u05DA \u05D1\u05DB\u05DC \u05D9\u05D5\u05DD. [\u05E2\u05DE\u05D5\u05D3 \u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05D0\u05D5\u05E4\u05E0\u05D5\u05E2](/motorcycle-tours/mae-hong-son-loop) \u05DE\u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05E9\u05D5\u05D5\u05EA \u05D1\u05D9\u05DF \u05D0\u05D5\u05E8\u05DB\u05D9 \u05D8\u05D9\u05D5\u05DC \u05DC\u05E4\u05E0\u05D9 \u05D1\u05E7\u05E9\u05EA \u05D4\u05E6\u05E2\u05EA \u05DE\u05D7\u05D9\u05E8.

4x4 \u05E4\u05E8\u05D8\u05D9 \u05D9\u05DB\u05D5\u05DC \u05DC\u05D4\u05E4\u05D5\u05DA \u05D0\u05EA \u05D4\u05D0\u05D6\u05D5\u05E8 \u05DC\u05E0\u05D5\u05D7 \u05D9\u05D5\u05EA\u05E8 \u05DC\u05DE\u05E9\u05E4\u05D7\u05D4, \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05D1\u05D2\u05D9\u05DC\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD \u05D0\u05D5 \u05DC\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05E8\u05D5\u05E6\u05D9\u05DD \u05E9\u05DE\u05D3\u05E8\u05D9\u05DA \u05D9\u05D8\u05E4\u05DC \u05D1\u05E0\u05D9\u05D5\u05D5\u05D8 \u05D5\u05D1\u05EA\u05D9\u05D0\u05D5\u05DD \u05D4\u05DE\u05E7\u05D5\u05DE\u05D9. \u05D4\u05D5\u05D0 \u05D2\u05DD \u05E0\u05D5\u05EA\u05DF \u05D1\u05E1\u05D9\u05E1 \u05D9\u05E6\u05D9\u05D1 \u05DC\u05DE\u05D8\u05E2\u05DF, \u05DC\u05D4\u05E4\u05E1\u05E7\u05D5\u05EA \u05D5\u05DC\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05D1\u05DE\u05E1\u05DC\u05D5\u05DC. \u05D1\u05D7\u05D9\u05E8\u05EA \u05E8\u05DB\u05D1 \u05D0\u05D9\u05E0\u05D4 \u05DE\u05D1\u05D8\u05DC\u05EA \u05D0\u05EA \u05D4\u05E6\u05D5\u05E8\u05DA \u05D1\u05EA\u05DB\u05E0\u05D5\u05DF: \u05D0\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05E1\u05D5\u05E4\u05D9, \u05D4\u05DC\u05D9\u05E0\u05D4, \u05DE\u05D4 \u05E9\u05DB\u05DC\u05D5\u05DC, \u05D4\u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05D5\u05D4\u05DE\u05D7\u05D9\u05E8 \u05E6\u05E8\u05D9\u05DA \u05DC\u05D0\u05E9\u05E8 \u05DE\u05D5\u05DC WIRO.

## \u05D4\u05DB\u05E0\u05D4 \u05DE\u05E2\u05E9\u05D9\u05EA

\u05D0\u05E8\u05D6\u05D5 \u05D2\u05DD \u05DC\u05DE\u05D6\u05D2 \u05D0\u05D5\u05D5\u05D9\u05E8 \u05D7\u05DD \u05D1\u05E9\u05E4\u05DC\u05D4 \u05D5\u05D2\u05DD \u05DC\u05E2\u05E8\u05D1\u05D9\u05DD \u05E7\u05E8\u05D9\u05E8\u05D9\u05DD \u05D1\u05D4\u05E8\u05D9\u05DD. \u05D4\u05D1\u05D9\u05D0\u05D5 \u05E9\u05DB\u05D1\u05D5\u05EA, \u05E0\u05E2\u05DC\u05D9\u05D9\u05DD \u05E1\u05D2\u05D5\u05E8\u05D5\u05EA, \u05D4\u05D2\u05E0\u05D4 \u05DE\u05D4\u05E9\u05DE\u05E9, \u05D4\u05D2\u05E0\u05D4 \u05DE\u05D2\u05E9\u05DD, \u05E2\u05E8\u05DB\u05EA \u05E2\u05D6\u05E8\u05D4 \u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 \u05E7\u05D8\u05E0\u05D4, \u05EA\u05E8\u05D5\u05E4\u05D5\u05EA \u05D0\u05D9\u05E9\u05D9\u05D5\u05EA \u05D5\u05E0\u05E8\u05EA\u05D9\u05E7 \u05E2\u05DE\u05D9\u05D3 \u05DC\u05DE\u05D9\u05DD \u05DC\u05D8\u05DC\u05E4\u05D5\u05DF. \u05DE\u05D9 \u05E9\u05E8\u05D2\u05D9\u05E9 \u05DC\u05E0\u05E1\u05D9\u05E2\u05D5\u05EA \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05EA\u05DB\u05D5\u05E0\u05DF \u05DE\u05E8\u05D0\u05E9; \u05D4\u05DB\u05D1\u05D9\u05E9\u05D9\u05DD \u05D1\u05D0\u05DE\u05EA \u05DE\u05E4\u05D5\u05EA\u05DC\u05D9\u05DD.

\u05D0\u05DC \u05EA\u05EA\u05D9\u05D9\u05D7\u05E1\u05D5 \u05DC\u05DE\u05E4\u05D4 \u05D9\u05E9\u05E0\u05D4, \u05DC\u05E4\u05D5\u05E1\u05D8 \u05D1\u05E8\u05E9\u05EA \u05D7\u05D1\u05E8\u05EA\u05D9\u05EA \u05D0\u05D5 \u05DC\u05D0\u05D8\u05E8\u05E7\u05E6\u05D9\u05D4 \u05E9\u05DE\u05D5\u05E8\u05D4 \u05DB\u05D0\u05DC \u05DE\u05D9\u05D3\u05E2 \u05EA\u05E4\u05E2\u05D5\u05DC\u05D9 \u05E2\u05D3\u05DB\u05E0\u05D9. \u05D1\u05D3\u05E7\u05D5 \u05EA\u05E0\u05D0\u05D9 \u05D3\u05E8\u05DA, \u05DE\u05D6\u05D2 \u05D0\u05D5\u05D5\u05D9\u05E8, \u05D0\u05D9\u05DB\u05D5\u05EA \u05D0\u05D5\u05D5\u05D9\u05E8, \u05DE\u05E6\u05D1 \u05E4\u05EA\u05D9\u05D7\u05D4 \u05D5\u05DB\u05DC \u05D3\u05E8\u05D9\u05E9\u05EA \u05D2\u05D9\u05E9\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05DB\u05DC \u05DE\u05E7\u05D8\u05E2. \u05DE\u05D3\u05E8\u05D9\u05DA \u05D0\u05D7\u05E8\u05D0\u05D9 \u05E2\u05E9\u05D5\u05D9 \u05DC\u05E7\u05E6\u05E8 \u05D9\u05D5\u05DD, \u05DC\u05D4\u05E4\u05D5\u05DA \u05D0\u05EA \u05D4\u05E1\u05D3\u05E8 \u05D0\u05D5 \u05DC\u05D4\u05D5\u05E6\u05D9\u05D0 \u05E2\u05E6\u05D9\u05E8\u05D4 \u05DB\u05D0\u05E9\u05E8 \u05D4\u05EA\u05E0\u05D0\u05D9\u05DD \u05DE\u05D7\u05D9\u05D9\u05D1\u05D9\u05DD \u05D6\u05D0\u05EA.

## \u05D4\u05D0\u05DD \u05DC\u05D5\u05DC\u05D0\u05EA \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05DC\u05DB\u05DD?

\u05D1\u05D7\u05E8\u05D5 \u05D1\u05D4 \u05DB\u05D0\u05E9\u05E8 \u05D0\u05EA\u05DD \u05E8\u05D5\u05E6\u05D9\u05DD \u05DE\u05E1\u05E2 \u05DB\u05D1\u05D9\u05E9 \u05D5\u05D9\u05E9 \u05DC\u05DB\u05DD \u05DE\u05E1\u05E4\u05D9\u05E7 \u05DC\u05D9\u05DC\u05D5\u05EA \u05DC\u05EA\u05EA \u05DC\u05E0\u05D5\u05E3 \u05DC\u05D4\u05D9\u05E4\u05EA\u05D7. \u05D0\u05DD \u05D9\u05E9 \u05DC\u05DB\u05DD \u05E8\u05E7 \u05D9\u05D5\u05DD \u05D0\u05D7\u05D3 \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9, \u05DE\u05E1\u05DC\u05D5\u05DC \u05E7\u05E8\u05D5\u05D1 \u05D9\u05D5\u05EA\u05E8 \u05DB\u05DE\u05D5 [\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2](/tours/mae-kampong-hidden-village), [\u05E1\u05DE\u05D5\u05D0\u05E0\u05D2](/tours/samoeng-loop-mountain-circuit) \u05D0\u05D5 \u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF \u05D9\u05D4\u05D9\u05D4 \u05D1\u05D3\u05E8\u05DA \u05DB\u05DC\u05DC \u05DE\u05E6\u05D9\u05D0\u05D5\u05EA\u05D9 \u05D9\u05D5\u05EA\u05E8.

\u05D4\u05EA\u05D7\u05D9\u05DC\u05D5 \u05D1[\u05D0\u05D8\u05DC\u05E1 \u05DC\u05D5\u05DC\u05D0\u05EA \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF](/motorcycle-tours/mae-hong-son-loop), \u05D1\u05D7\u05E8\u05D5 \u05E7\u05E6\u05D1 \u05D5\u05E8\u05DB\u05D1 \u05D5\u05D0\u05D6 [\u05D1\u05E7\u05E9\u05D5 \u05DE-WIRO 4x4 \u05DC\u05E2\u05D6\u05D5\u05E8 \u05D1\u05D1\u05E0\u05D9\u05D9\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC](/contact). \u05E9\u05DC\u05D7\u05D5 \u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD, \u05D2\u05D5\u05D3\u05DC \u05E7\u05D1\u05D5\u05E6\u05D4, \u05E0\u05D9\u05E1\u05D9\u05D5\u05DF \u05D1\u05E8\u05DB\u05D9\u05D1\u05D4 \u05D0\u05D5 \u05D1\u05E0\u05E1\u05D9\u05E2\u05D5\u05EA, \u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05E9\u05D7\u05D9\u05D9\u05D1\u05D9\u05DD \u05DC\u05E8\u05D0\u05D5\u05EA \u05D5\u05E8\u05DE\u05EA \u05E0\u05D5\u05D7\u05D5\u05EA \u05E8\u05E6\u05D5\u05D9\u05D4. \u05DB\u05DA WIRO \u05D9\u05D5\u05DB\u05DC \u05DC\u05D0\u05E9\u05E8 \u05DE\u05D4 \u05D1\u05D0\u05DE\u05EA \u05E0\u05D9\u05EA\u05DF \u05DC\u05D0\u05E8\u05D2\u05DF \u05DC\u05D8\u05D9\u05D5\u05DC \u05E9\u05DC\u05DB\u05DD.`
      )
    },
    "mae-kampong-or-samoeng": {
      title: t2(
        "Mae Kampong or Samoeng Loop? Choosing the Right Chiang Mai Mountain Day",
        "\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05D0\u05D5 \u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2? \u05D0\u05D9\u05DA \u05DC\u05D1\u05D7\u05D5\u05E8 \u05D9\u05D5\u05DD \u05D4\u05E8\u05D9\u05DD \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9"
      ),
      date: t2("September 13, 2026", "13 \u05D1\u05E1\u05E4\u05D8\u05DE\u05D1\u05E8 2026"),
      readTime: t2("6 min read", "6 \u05D3\u05E7\u05D5\u05EA \u05E7\u05E8\u05D9\u05D0\u05D4"),
      image: "/images/optimized/mae-kampong-village.webp",
      content: t2(
        `# Mae Kampong or Samoeng Loop? Choosing the Right Chiang Mai Mountain Day

Mae Kampong and the Samoeng Loop are both strong choices for a mountain day from Chiang Mai, but they create very different rhythms. One leans toward a village, forest, coffee, and slower cultural experience. The other is a wider mountain circuit built around scenic driving, varied stops, and the feeling of going farther into the hills.

The right choice depends less on a list of famous places and more on the kind of day your group wants to have.

## Choose Mae Kampong for a slower village day

[Mae Kampong \u2014 Hidden Mountain Village](/tours/mae-kampong-hidden-village) suits travelers who want a gentler route with time to walk, look, taste, and listen. The tour catalog highlights mountain-village scenery, forest, local coffee, and waterfalls. It is a natural fit for families, culture-focused travelers, and anyone who would rather spend longer in one atmosphere than cover a large circuit.

A good Mae Kampong day can include a village walk, a coffee or tea experience, a short nature stop, and a relaxed meal or break. The route can be adjusted around walking comfort, weather, and the amount of time your group wants to spend in the village.

Mae Kampong is a better match when you say:

- \u201CWe want a beautiful place but do not want the day to feel rushed.\u201D
- \u201CCoffee, local life, and forest atmosphere matter to us.\u201D
- \u201CWe are traveling with children, older guests, or mixed walking ability.\u201D
- \u201CWe prefer a closer day with room for conversation.\u201D

## Choose Samoeng for variety and mountain roads

[Samoeng Loop \u2014 Mountain Circuit](/tours/samoeng-loop-mountain-circuit) is the stronger fit for travelers who want a longer sequence of landscapes. The route can connect viewpoints, farms, villages, forest roads, markets, and food stops, with the final plan shaped around current conditions and the group's priorities.

The [Samoeng route guide](/motorcycle-tours/samoeng-loop) is useful for travelers who want to explore the possibilities before committing. It groups 38 saved places by type, so you can see the difference between a nature-heavy day, a photography day, a family-friendly version, or a route with more food and local stops.

Samoeng is a better match when you say:

- \u201CWe want the road itself to be part of the experience.\u201D
- \u201COur group enjoys viewpoints, photography, and changing scenery.\u201D
- \u201CWe are comfortable with a longer day and mountain bends.\u201D
- \u201CWe want several kinds of stops rather than one main village.\u201D

## Which route works better for families?

Both routes can work for families, but the planning conversation should be different. For Mae Kampong, ask about steps, walking surfaces, rest points, and how long the group will spend on foot. For Samoeng, ask about the length of driving sections, motion sensitivity, and which stops can be removed if the children lose energy.

Do not choose only from a social-media photo. Tell WIRO the ages of the children, stroller or mobility needs, food requirements, and what a successful day looks like. A private vehicle makes it easier to adjust the pace, but it cannot remove mountain weather or winding roads.

## Can you do both?

It is usually better to give each place its own day than to force Mae Kampong and Samoeng into one rushed itinerary. If you have several days, they can complement one another: Mae Kampong for village atmosphere and a gentler rhythm, Samoeng for a broader circuit and scenic driving.

You can also compare them with the other WIRO routes. Doi Inthanon is the natural choice for the highest mountain, waterfalls, and highland scenery. Doi Suthep-Pui combines a temple, viewpoints, village areas, and coffee. Maerim and Sticky Waterfalls are designed around an easier family adventure, while Mae Wang is the more remote and adventurous option.

## What to tell WIRO before booking

Send your travel date, group size, ages, walking comfort, preferred start time, food needs, and whether the priority is culture, scenery, water, photography, or off-road driving. Mention if anyone is prone to motion sickness or needs frequent rest stops.

The team can then check the current route, suggest Mae Kampong or Samoeng, and explain what can realistically fit. [Contact WIRO 4x4](/contact) when you are ready to turn the comparison into a plan.`,
        `# \u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05D0\u05D5 \u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2? \u05D0\u05D9\u05DA \u05DC\u05D1\u05D7\u05D5\u05E8 \u05D9\u05D5\u05DD \u05D4\u05E8\u05D9\u05DD \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9

\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05D5\u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05D4\u05DF \u05E9\u05EA\u05D9 \u05D1\u05D7\u05D9\u05E8\u05D5\u05EA \u05D8\u05D5\u05D1\u05D5\u05EA \u05DC\u05D9\u05D5\u05DD \u05D4\u05E8\u05D9\u05DD \u05DE\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9, \u05D0\u05D1\u05DC \u05D4\u05E7\u05E6\u05D1 \u05E9\u05DC\u05D4\u05DF \u05E9\u05D5\u05E0\u05D4 \u05DE\u05D0\u05D5\u05D3. \u05D4\u05D0\u05D7\u05EA \u05E0\u05D5\u05D8\u05D4 \u05DC\u05DB\u05E4\u05E8, \u05D9\u05E2\u05E8, \u05E7\u05E4\u05D4 \u05D5\u05D7\u05D5\u05D5\u05D9\u05D4 \u05EA\u05E8\u05D1\u05D5\u05EA\u05D9\u05EA \u05D0\u05D9\u05D8\u05D9\u05EA \u05D9\u05D5\u05EA\u05E8. \u05D4\u05E9\u05E0\u05D9\u05D9\u05D4 \u05D4\u05D9\u05D0 \u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05E8\u05D9\u05DD \u05E8\u05D7\u05D1 \u05D9\u05D5\u05EA\u05E8 \u05E9\u05E0\u05D1\u05E0\u05D4 \u05E1\u05D1\u05D9\u05D1 \u05E0\u05E1\u05D9\u05E2\u05D4 \u05E0\u05D5\u05E4\u05D9\u05EA, \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05DE\u05D2\u05D5\u05D5\u05E0\u05D5\u05EA \u05D5\u05D4\u05E8\u05D2\u05E9\u05D4 \u05E9\u05E0\u05DB\u05E0\u05E1\u05D9\u05DD \u05E2\u05DE\u05D5\u05E7 \u05D9\u05D5\u05EA\u05E8 \u05DC\u05D4\u05E8\u05D9\u05DD.

\u05D4\u05D1\u05D7\u05D9\u05E8\u05D4 \u05D4\u05E0\u05DB\u05D5\u05E0\u05D4 \u05EA\u05DC\u05D5\u05D9\u05D4 \u05E4\u05D7\u05D5\u05EA \u05D1\u05E8\u05E9\u05D9\u05DE\u05EA \u05D4\u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05D4\u05DE\u05E4\u05D5\u05E8\u05E1\u05DE\u05D9\u05DD \u05D5\u05D9\u05D5\u05EA\u05E8 \u05D1\u05E1\u05D5\u05D2 \u05D4\u05D9\u05D5\u05DD \u05E9\u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E9\u05DC\u05DB\u05DD \u05E8\u05D5\u05E6\u05D4 \u05DC\u05D7\u05D5\u05D5\u05EA.

## \u05D1\u05D7\u05E8\u05D5 \u05D1\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05DC\u05D9\u05D5\u05DD \u05DB\u05E4\u05E8\u05D9 \u05E8\u05D2\u05D5\u05E2 \u05D9\u05D5\u05EA\u05E8

[\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u2014 \u05D4\u05DB\u05E4\u05E8 \u05D4\u05E0\u05E1\u05EA\u05E8 \u05D1\u05D4\u05E8\u05D9\u05DD](/tours/mae-kampong-hidden-village) \u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05E8\u05D5\u05E6\u05D9\u05DD \u05DE\u05E1\u05DC\u05D5\u05DC \u05E8\u05D2\u05D5\u05E2 \u05D9\u05D5\u05EA\u05E8 \u05E2\u05DD \u05D6\u05DE\u05DF \u05DC\u05DC\u05DB\u05EA, \u05DC\u05D4\u05E1\u05EA\u05DB\u05DC, \u05DC\u05D8\u05E2\u05D5\u05DD \u05D5\u05DC\u05D4\u05E7\u05E9\u05D9\u05D1. \u05E7\u05D8\u05DC\u05D5\u05D2 \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05DE\u05D3\u05D2\u05D9\u05E9 \u05E0\u05D5\u05E3 \u05E9\u05DC \u05DB\u05E4\u05E8 \u05D4\u05E8\u05E8\u05D9, \u05D9\u05E2\u05E8, \u05E7\u05E4\u05D4 \u05DE\u05E7\u05D5\u05DE\u05D9 \u05D5\u05DE\u05E4\u05DC\u05D9\u05DD. \u05D6\u05D5 \u05D1\u05D7\u05D9\u05E8\u05D4 \u05D8\u05D1\u05E2\u05D9\u05EA \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA, \u05DC\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05DE\u05EA\u05E2\u05E0\u05D9\u05D9\u05E0\u05D9\u05DD \u05D1\u05EA\u05E8\u05D1\u05D5\u05EA \u05D5\u05DC\u05DE\u05D9 \u05E9\u05DE\u05E2\u05D3\u05D9\u05E3 \u05DC\u05E9\u05D4\u05D5\u05EA \u05D6\u05DE\u05DF \u05E8\u05D1 \u05D9\u05D5\u05EA\u05E8 \u05D1\u05D0\u05D5\u05D5\u05D9\u05E8\u05D4 \u05D0\u05D7\u05EA \u05D1\u05DE\u05E7\u05D5\u05DD \u05DC\u05E2\u05D1\u05D5\u05E8 \u05DE\u05E2\u05D2\u05DC \u05D2\u05D3\u05D5\u05DC.

\u05D9\u05D5\u05DD \u05D8\u05D5\u05D1 \u05D1\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05D9\u05DB\u05D5\u05DC \u05DC\u05DB\u05DC\u05D5\u05DC \u05D4\u05DC\u05D9\u05DB\u05D4 \u05D1\u05DB\u05E4\u05E8, \u05D7\u05D5\u05D5\u05D9\u05D9\u05EA \u05E7\u05E4\u05D4 \u05D0\u05D5 \u05EA\u05D4, \u05E2\u05E6\u05D9\u05E8\u05EA \u05D8\u05D1\u05E2 \u05E7\u05E6\u05E8\u05D4 \u05D5\u05D0\u05E8\u05D5\u05D7\u05D4 \u05D0\u05D5 \u05D4\u05E4\u05E1\u05E7\u05D4 \u05E8\u05D2\u05D5\u05E2\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05DC\u05E0\u05D5\u05D7\u05D5\u05EA \u05D4\u05D4\u05DC\u05D9\u05DB\u05D4, \u05DC\u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05D5\u05DC\u05DE\u05E9\u05DA \u05D4\u05D6\u05DE\u05DF \u05E9\u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E8\u05D5\u05E6\u05D4 \u05DC\u05D1\u05DC\u05D5\u05EA \u05D1\u05DB\u05E4\u05E8.

\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05DB\u05E9\u05D0\u05EA\u05DD \u05D0\u05D5\u05DE\u05E8\u05D9\u05DD:

- \u201C\u05D0\u05E0\u05D7\u05E0\u05D5 \u05E8\u05D5\u05E6\u05D9\u05DD \u05DE\u05E7\u05D5\u05DD \u05D9\u05E4\u05D4, \u05D0\u05D1\u05DC \u05DC\u05D0 \u05E8\u05D5\u05E6\u05D9\u05DD \u05D9\u05D5\u05DD \u05DC\u05D7\u05D5\u05E5.\u201D
- \u201C\u05E7\u05E4\u05D4, \u05D7\u05D9\u05D9\u05DD \u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD \u05D5\u05D0\u05D5\u05D5\u05D9\u05E8\u05EA \u05D9\u05E2\u05E8 \u05D7\u05E9\u05D5\u05D1\u05D9\u05DD \u05DC\u05E0\u05D5.\u201D
- \u201C\u05D0\u05E0\u05D7\u05E0\u05D5 \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05E2\u05DD \u05D9\u05DC\u05D3\u05D9\u05DD, \u05DE\u05D1\u05D5\u05D2\u05E8\u05D9\u05DD \u05D0\u05D5 \u05E8\u05DE\u05D5\u05EA \u05D4\u05DC\u05D9\u05DB\u05D4 \u05E9\u05D5\u05E0\u05D5\u05EA.\u201D
- \u201C\u05D0\u05E0\u05D7\u05E0\u05D5 \u05DE\u05E2\u05D3\u05D9\u05E4\u05D9\u05DD \u05D9\u05D5\u05DD \u05E7\u05E8\u05D5\u05D1 \u05D9\u05D5\u05EA\u05E8 \u05E2\u05DD \u05D6\u05DE\u05DF \u05DC\u05E9\u05D9\u05D7\u05D4.\u201D

## \u05D1\u05D7\u05E8\u05D5 \u05D1\u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05DC\u05DE\u05D2\u05D5\u05D5\u05DF \u05D5\u05DC\u05DB\u05D1\u05D9\u05E9\u05D9 \u05D4\u05E8\u05D9\u05DD

[\u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u2014 \u05DE\u05E2\u05D2\u05DC \u05D4\u05D4\u05E8\u05D9\u05DD](/tours/samoeng-loop-mountain-circuit) \u05DE\u05EA\u05D0\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8 \u05DC\u05DE\u05D9 \u05E9\u05E8\u05D5\u05E6\u05D4 \u05E8\u05E6\u05E3 \u05D0\u05E8\u05D5\u05DA \u05E9\u05DC \u05E0\u05D5\u05E4\u05D9\u05DD. \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D9\u05DB\u05D5\u05DC \u05DC\u05D7\u05D1\u05E8 \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA, \u05D7\u05D5\u05D5\u05EA, \u05DB\u05E4\u05E8\u05D9\u05DD, \u05D3\u05E8\u05DB\u05D9 \u05D9\u05E2\u05E8, \u05E9\u05D5\u05D5\u05E7\u05D9\u05DD \u05D5\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D0\u05D5\u05DB\u05DC, \u05DB\u05D0\u05E9\u05E8 \u05D4\u05EA\u05DB\u05E0\u05D9\u05EA \u05D4\u05E1\u05D5\u05E4\u05D9\u05EA \u05DE\u05D5\u05EA\u05D0\u05DE\u05EA \u05DC\u05EA\u05E0\u05D0\u05D9\u05DD \u05D5\u05DC\u05E1\u05D3\u05E8\u05D9 \u05D4\u05E2\u05D3\u05D9\u05E4\u05D5\u05D9\u05D5\u05EA \u05E9\u05DC \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4.

[\u05DE\u05D3\u05E8\u05D9\u05DA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05E9\u05DC \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2](/motorcycle-tours/samoeng-loop) \u05E9\u05D9\u05DE\u05D5\u05E9\u05D9 \u05DC\u05DE\u05D9 \u05E9\u05E8\u05D5\u05E6\u05D4 \u05DC\u05D4\u05DB\u05D9\u05E8 \u05D0\u05EA \u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D7\u05DC\u05D8\u05D4. \u05D4\u05D5\u05D0 \u05DE\u05D7\u05DC\u05E7 38 \u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05E9\u05DE\u05D5\u05E8\u05D9\u05DD \u05DC\u05E4\u05D9 \u05E1\u05D5\u05D2, \u05DB\u05DA \u05E9\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E8\u05D0\u05D5\u05EA \u05D0\u05EA \u05D4\u05D4\u05D1\u05D3\u05DC \u05D1\u05D9\u05DF \u05D9\u05D5\u05DD \u05D8\u05D1\u05E2, \u05D9\u05D5\u05DD \u05E6\u05D9\u05DC\u05D5\u05DD, \u05D2\u05E8\u05E1\u05D4 \u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9\u05EA \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05D0\u05D5 \u05DE\u05E1\u05DC\u05D5\u05DC \u05E2\u05DD \u05D9\u05D5\u05EA\u05E8 \u05D0\u05D5\u05DB\u05DC \u05D5\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05DE\u05E7\u05D5\u05DE\u05D9\u05D5\u05EA.

\u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05DB\u05E9\u05D0\u05EA\u05DD \u05D0\u05D5\u05DE\u05E8\u05D9\u05DD:

- \u201C\u05D0\u05E0\u05D7\u05E0\u05D5 \u05E8\u05D5\u05E6\u05D9\u05DD \u05E9\u05D4\u05D3\u05E8\u05DA \u05E2\u05E6\u05DE\u05D4 \u05EA\u05D4\u05D9\u05D4 \u05D7\u05DC\u05E7 \u05DE\u05D4\u05D7\u05D5\u05D5\u05D9\u05D4.\u201D
- \u201C\u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E9\u05DC\u05E0\u05D5 \u05D0\u05D5\u05D4\u05D1\u05EA \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA, \u05E6\u05D9\u05DC\u05D5\u05DD \u05D5\u05E0\u05D5\u05E4\u05D9\u05DD \u05DE\u05E9\u05EA\u05E0\u05D9\u05DD.\u201D
- \u201C\u05E0\u05D5\u05D7 \u05DC\u05E0\u05D5 \u05E2\u05DD \u05D9\u05D5\u05DD \u05D0\u05E8\u05D5\u05DA \u05D9\u05D5\u05EA\u05E8 \u05D5\u05E4\u05E0\u05D9\u05D5\u05EA \u05D4\u05E8\u05D9\u05DD.\u201D
- \u201C\u05D0\u05E0\u05D7\u05E0\u05D5 \u05E8\u05D5\u05E6\u05D9\u05DD \u05DB\u05DE\u05D4 \u05E1\u05D5\u05D2\u05D9\u05DD \u05E9\u05DC \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D0 \u05DB\u05E4\u05E8 \u05DE\u05E8\u05DB\u05D6\u05D9 \u05D0\u05D7\u05D3.\u201D

## \u05D0\u05D9\u05D6\u05D4 \u05DE\u05E1\u05DC\u05D5\u05DC \u05DE\u05EA\u05D0\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8 \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA?

\u05E9\u05E0\u05D9 \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA, \u05D0\u05DA \u05D7\u05E9\u05D5\u05D1 \u05DC\u05EA\u05DB\u05E0\u05DF \u05D0\u05D5\u05EA\u05DD \u05D0\u05D7\u05E8\u05EA. \u05D1\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05E9\u05D0\u05DC\u05D5 \u05E2\u05DC \u05DE\u05D3\u05E8\u05D2\u05D5\u05EA, \u05E4\u05E0\u05D9 \u05D4\u05E9\u05D8\u05D7, \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DE\u05E0\u05D5\u05D7\u05D4 \u05D5\u05DB\u05DE\u05D4 \u05D6\u05DE\u05DF \u05D4\u05D5\u05DC\u05DB\u05D9\u05DD \u05D1\u05E8\u05D2\u05DC. \u05D1\u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05E9\u05D0\u05DC\u05D5 \u05E2\u05DC \u05DE\u05E9\u05DA \u05E7\u05D8\u05E2\u05D9 \u05D4\u05E0\u05E1\u05D9\u05E2\u05D4, \u05E8\u05D2\u05D9\u05E9\u05D5\u05EA \u05DC\u05E0\u05E1\u05D9\u05E2\u05D5\u05EA \u05DE\u05E4\u05D5\u05EA\u05DC\u05D5\u05EA \u05D5\u05D0\u05D9\u05DC\u05D5 \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D5\u05E8\u05D9\u05D3 \u05D0\u05DD \u05D4\u05D9\u05DC\u05D3\u05D9\u05DD \u05DE\u05EA\u05E2\u05D9\u05D9\u05E4\u05D9\u05DD.

\u05D0\u05DC \u05EA\u05D1\u05D7\u05E8\u05D5 \u05E8\u05E7 \u05DC\u05E4\u05D9 \u05EA\u05DE\u05D5\u05E0\u05D4 \u05D1\u05E8\u05E9\u05EA. \u05E1\u05E4\u05E8\u05D5 \u05DC-WIRO \u05D0\u05EA \u05D2\u05D9\u05DC\u05D0\u05D9 \u05D4\u05D9\u05DC\u05D3\u05D9\u05DD, \u05E6\u05E8\u05DB\u05D9 \u05E2\u05D2\u05DC\u05D4 \u05D0\u05D5 \u05E0\u05D9\u05D9\u05D3\u05D5\u05EA, \u05D3\u05E8\u05D9\u05E9\u05D5\u05EA \u05D0\u05D5\u05DB\u05DC \u05D5\u05DE\u05D4 \u05D4\u05D5\u05E4\u05DA \u05D0\u05EA \u05D4\u05D9\u05D5\u05DD \u05DC\u05DE\u05D5\u05E6\u05DC\u05D7 \u05E2\u05D1\u05D5\u05E8\u05DB\u05DD. \u05E8\u05DB\u05D1 \u05E4\u05E8\u05D8\u05D9 \u05DE\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05E0\u05D5\u05EA \u05D0\u05EA \u05D4\u05E7\u05E6\u05D1, \u05D0\u05DA \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D1\u05D8\u05DC \u05DE\u05D6\u05D2 \u05D0\u05D5\u05D5\u05D9\u05E8 \u05D4\u05E8\u05E8\u05D9 \u05D0\u05D5 \u05DB\u05D1\u05D9\u05E9\u05D9\u05DD \u05DE\u05E4\u05D5\u05EA\u05DC\u05D9\u05DD.

## \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E2\u05E9\u05D5\u05EA \u05D0\u05EA \u05E9\u05E0\u05D9\u05D4\u05DD?

\u05D1\u05D3\u05E8\u05DA \u05DB\u05DC\u05DC \u05E2\u05D3\u05D9\u05E3 \u05DC\u05EA\u05EA \u05DC\u05DB\u05DC \u05DE\u05E7\u05D5\u05DD \u05D9\u05D5\u05DD \u05DE\u05E9\u05DC\u05D5 \u05DE\u05D0\u05E9\u05E8 \u05DC\u05D3\u05D7\u05D5\u05E1 \u05D0\u05EA \u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05D5\u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05DC\u05DE\u05E1\u05DC\u05D5\u05DC \u05DC\u05D7\u05D5\u05E5 \u05D0\u05D7\u05D3. \u05D0\u05DD \u05D9\u05E9 \u05DC\u05DB\u05DD \u05DB\u05DE\u05D4 \u05D9\u05DE\u05D9\u05DD, \u05D4\u05DD \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D4\u05E9\u05DC\u05D9\u05DD \u05D6\u05D4 \u05D0\u05EA \u05D6\u05D4: \u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05DC\u05D0\u05D5\u05D5\u05D9\u05E8\u05EA \u05DB\u05E4\u05E8 \u05D5\u05E7\u05E6\u05D1 \u05E8\u05D2\u05D5\u05E2, \u05D5\u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05DC\u05DE\u05E2\u05D2\u05DC \u05E8\u05D7\u05D1 \u05D9\u05D5\u05EA\u05E8 \u05D5\u05DC\u05E0\u05E1\u05D9\u05E2\u05D4 \u05E0\u05D5\u05E4\u05D9\u05EA.

\u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05E9\u05D5\u05D5\u05EA \u05D0\u05D5\u05EA\u05DD \u05D2\u05DD \u05DC\u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05D0\u05D7\u05E8\u05D9\u05DD \u05E9\u05DC WIRO. \u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF \u05D4\u05D5\u05D0 \u05D4\u05D1\u05D7\u05D9\u05E8\u05D4 \u05D4\u05D8\u05D1\u05E2\u05D9\u05EA \u05DC\u05D4\u05E8 \u05D4\u05D2\u05D1\u05D5\u05D4, \u05DE\u05E4\u05DC\u05D9\u05DD \u05D5\u05E0\u05D5\u05E4\u05D9 \u05E8\u05DE\u05D4. \u05D3\u05D5\u05D9 \u05E1\u05D5\u05D8\u05E4-\u05E4\u05D5\u05D9 \u05DE\u05E9\u05DC\u05D1 \u05DE\u05E7\u05D3\u05E9, \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA, \u05D0\u05D6\u05D5\u05E8\u05D9 \u05DB\u05E4\u05E8 \u05D5\u05E7\u05E4\u05D4. \u05DE\u05D0\u05D4 \u05E8\u05D9\u05DD \u05D5\u05D4\u05DE\u05E4\u05DC\u05D9\u05DD \u05D4\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD \u05D1\u05E0\u05D5\u05D9\u05D9\u05DD \u05E1\u05D1\u05D9\u05D1 \u05D4\u05E8\u05E4\u05EA\u05E7\u05D4 \u05DE\u05E9\u05E4\u05D7\u05EA\u05D9\u05EA \u05E0\u05D2\u05D9\u05E9\u05D4 \u05D9\u05D5\u05EA\u05E8, \u05D5\u05DE\u05D0\u05D4 \u05D5\u05D5\u05D0\u05E0\u05D2 \u05D4\u05D5\u05D0 \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05DE\u05E8\u05D5\u05D7\u05E7 \u05D5\u05D4\u05D4\u05E8\u05E4\u05EA\u05E7\u05E0\u05D9 \u05D9\u05D5\u05EA\u05E8.

## \u05DE\u05D4 \u05DC\u05E1\u05E4\u05E8 \u05DC-WIRO \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D6\u05DE\u05E0\u05D4

\u05E9\u05DC\u05D7\u05D5 \u05EA\u05D0\u05E8\u05D9\u05DA, \u05D2\u05D5\u05D3\u05DC \u05E7\u05D1\u05D5\u05E6\u05D4, \u05D2\u05D9\u05DC\u05D0\u05D9\u05DD, \u05E0\u05D5\u05D7\u05D5\u05EA \u05D1\u05D4\u05DC\u05D9\u05DB\u05D4, \u05E9\u05E2\u05EA \u05D4\u05EA\u05D7\u05DC\u05D4 \u05E8\u05E6\u05D5\u05D9\u05D4, \u05E6\u05E8\u05DB\u05D9 \u05D0\u05D5\u05DB\u05DC \u05D5\u05D4\u05E2\u05D3\u05E4\u05D4 \u05D1\u05D9\u05DF \u05EA\u05E8\u05D1\u05D5\u05EA, \u05E0\u05D5\u05E3, \u05DE\u05D9\u05DD, \u05E6\u05D9\u05DC\u05D5\u05DD \u05D0\u05D5 \u05E0\u05E1\u05D9\u05E2\u05EA \u05E9\u05D8\u05D7. \u05E6\u05D9\u05D9\u05E0\u05D5 \u05D0\u05DD \u05DE\u05D9\u05E9\u05D4\u05D5 \u05E8\u05D2\u05D9\u05E9 \u05DC\u05E0\u05E1\u05D9\u05E2\u05D5\u05EA \u05D0\u05D5 \u05E6\u05E8\u05D9\u05DA \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05DE\u05E0\u05D5\u05D7\u05D4 \u05EA\u05DB\u05D5\u05E4\u05D5\u05EA.

\u05D4\u05E6\u05D5\u05D5\u05EA \u05D9\u05D5\u05DB\u05DC \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05E2\u05D3\u05DB\u05E0\u05D9, \u05DC\u05D4\u05E6\u05D9\u05E2 \u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05D0\u05D5 \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05D5\u05DC\u05D4\u05E1\u05D1\u05D9\u05E8 \u05DE\u05D4 \u05D1\u05D0\u05DE\u05EA \u05E0\u05D9\u05EA\u05DF \u05DC\u05E9\u05DC\u05D1. [\u05E6\u05E8\u05D5 \u05E7\u05E9\u05E8 \u05E2\u05DD WIRO 4x4](/contact) \u05DB\u05E9\u05D0\u05EA\u05DD \u05DE\u05D5\u05DB\u05E0\u05D9\u05DD \u05DC\u05D4\u05E4\u05D5\u05DA \u05D0\u05EA \u05D4\u05D4\u05E9\u05D5\u05D5\u05D0\u05D4 \u05DC\u05EA\u05DB\u05E0\u05D9\u05EA.`
      )
    },
    "chiang-mai-4x4-day-trips-by-interest": {
      title: t2(
        "6 Chiang Mai Places to Visit That Fit a Private WIRO 4x4 Tour",
        "6 \u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05DC\u05D1\u05E7\u05E8 \u05D1\u05D4\u05DD \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05E9\u05DE\u05EA\u05D0\u05D9\u05DE\u05D9\u05DD \u05DC\u05D8\u05D9\u05D5\u05DC 4x4 \u05E4\u05E8\u05D8\u05D9 \u05E9\u05DC WIRO"
      ),
      date: t2("September 13, 2026", "13 \u05D1\u05E1\u05E4\u05D8\u05DE\u05D1\u05E8 2026"),
      readTime: t2("8 min read", "8 \u05D3\u05E7\u05D5\u05EA \u05E7\u05E8\u05D9\u05D0\u05D4"),
      image: "/images/optimized/chiang_mai_tour_photo.webp",
      content: t2(
        `# 6 Chiang Mai Places to Visit That Fit a Private WIRO 4x4 Tour

Chiang Mai is not one single kind of destination. Within a day or two, travelers can move from temples and coffee to waterfalls, highland forest, village life, and real mountain roads. The challenge is not finding places to visit. It is choosing a route that gives your group enough time to enjoy them.

Here is a practical way to match the WIRO tour collection to the kind of Chiang Mai day you want.

## 1. Doi Inthanon for highland scenery

Choose [Doi Inthanon \u2014 Roof of Thailand](/tours/doi-inthanon-roof-of-thailand) if your priority is a full mountain day with cooler air, waterfalls, highland scenery, and the summit area. It is a strong fit for first-time visitors and nature lovers who want several different landscapes in one route.

Because the mountain is a substantial day from the city, choose a few priorities before leaving. Your group might value a waterfall and a short forest walk more than adding another viewpoint. Weather and visibility can change the order, so a flexible plan is more useful than a promise to see everything.

## 2. Mae Kampong for village life and coffee

[Mae Kampong \u2014 Hidden Mountain Village](/tours/mae-kampong-hidden-village) fits travelers who want a slower encounter with mountain village scenery, forest, local coffee, and waterfalls. It can suit families, couples, and culture-focused travelers who prefer a shorter list of stops with more time to look around.

Ask about walking surfaces, steps, rest points, meal arrangements, and how much time will be spent in the village. The best version of Mae Kampong is not a race through the main lane; it is a day with enough room for the group to notice where it is.

## 3. Maerim and Sticky Waterfalls for a family adventure

Choose [Maerim & Sticky Waterfalls](/tours/maerim-sticky-waterfalls) if your group wants water, an active stop, and a family-friendly adventure. This route works well for travelers who like to do something rather than only photograph it, but the walking and wet surfaces still need to be discussed before booking.

Bring shoes with grip, a change of clothes, and a dry pouch for phones. Children should stay within the guide's instructions, especially when rocks are wet or water levels change.

## 4. Doi Suthep-Pui for temple, views, and a closer mountain day

[Doi Suthep-Pui \u2014 Beyond the Temple](/tours/doi-suthep-pui-beyond-temple) is a good match when your group wants culture and nature without committing to the longest mountain drive. The route can combine the temple area with viewpoints, village or coffee stops, and quieter mountain scenery.

This is often the most comfortable choice for a first day in Chiang Mai, a mixed-age group, or travelers who want to keep the evening open. Dress respectfully for temple visits and ask the guide which stops are best for your date and pace.

## 5. Mae Wang for a wilder day

Choose [Mae Wang \u2014 Jungle Wilderness](/tours/mae-wang-jungle-wilderness) when the group is actively looking for a more remote and adventurous day. The route is built around jungle tracks, river scenery, Pha Chor, and optional activities by request.

This is the day to discuss comfort honestly. Tell WIRO about children, older guests, motion sensitivity, walking ability, and anyone who does not enjoy rough roads. Rain may change a track or make a planned activity unsuitable; changing the route is part of responsible guiding.

## 6. Samoeng for a varied mountain circuit

Choose [Samoeng Loop \u2014 Mountain Circuit](/tours/samoeng-loop-mountain-circuit) if you want scenic roads, rural villages, viewpoints, and farm or market stops in one longer circuit. It is especially appealing to photographers and travelers who enjoy the journey between attractions.

If you are riding a motorcycle or simply want to study the route, open the [Samoeng route guide](/motorcycle-tours/samoeng-loop). It contains stage information and a larger set of saved places so you can understand the route before deciding how much to include.

## A simple way to choose

- Highest mountain and waterfalls: Doi Inthanon
- Village, coffee, and a gentler rhythm: Mae Kampong
- Water and a hands-on family stop: Maerim and Sticky Waterfalls
- Temple, viewpoints, and a closer nature day: Doi Suthep-Pui
- Jungle tracks and a stronger adventure feeling: Mae Wang
- Scenic driving and varied rural stops: Samoeng

You do not need to decide from the name alone. Send WIRO your travel date, group size, ages, walking comfort, food requirements, and the three things you most want to feel or see. The team can then check the route, current access, and weather before suggesting a realistic private day.

For a custom route, [contact WIRO 4x4](/contact) and ask which Chiang Mai tour fits your group.`,
        `# 6 \u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05DC\u05D1\u05E7\u05E8 \u05D1\u05D4\u05DD \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05E9\u05DE\u05EA\u05D0\u05D9\u05DE\u05D9\u05DD \u05DC\u05D8\u05D9\u05D5\u05DC 4x4 \u05E4\u05E8\u05D8\u05D9 \u05E9\u05DC WIRO

\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05D0\u05D9\u05E0\u05D4 \u05D9\u05E2\u05D3 \u05DE\u05E1\u05D5\u05D2 \u05D0\u05D7\u05D3 \u05D1\u05DC\u05D1\u05D3. \u05D1\u05EA\u05D5\u05DA \u05D9\u05D5\u05DD \u05D0\u05D5 \u05D9\u05D5\u05DE\u05D9\u05D9\u05DD \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E2\u05D1\u05D5\u05E8 \u05DE\u05DE\u05E7\u05D3\u05E9\u05D9\u05DD \u05D5\u05E7\u05E4\u05D4 \u05DC\u05DE\u05E4\u05DC\u05D9\u05DD, \u05D9\u05E2\u05E8 \u05D4\u05E8\u05E8\u05D9, \u05D7\u05D9\u05D9\u05DD \u05D1\u05DB\u05E4\u05E8 \u05D5\u05DB\u05D1\u05D9\u05E9\u05D9 \u05D4\u05E8\u05D9\u05DD \u05D0\u05DE\u05D9\u05EA\u05D9\u05D9\u05DD. \u05D4\u05D0\u05EA\u05D2\u05E8 \u05D0\u05D9\u05E0\u05D5 \u05DC\u05DE\u05E6\u05D5\u05D0 \u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05DC\u05D1\u05E7\u05E8 \u05D1\u05D4\u05DD, \u05D0\u05DC\u05D0 \u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05E1\u05DC\u05D5\u05DC \u05E9\u05E0\u05D5\u05EA\u05DF \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05DE\u05E1\u05E4\u05D9\u05E7 \u05D6\u05DE\u05DF \u05DC\u05D9\u05D4\u05E0\u05D5\u05EA \u05DE\u05D4\u05DD.

\u05DB\u05DA \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05D0\u05EA \u05D0\u05D5\u05E1\u05E3 \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E9\u05DC WIRO \u05DC\u05E1\u05D5\u05D2 \u05D4\u05D9\u05D5\u05DD \u05E9\u05D0\u05EA\u05DD \u05E8\u05D5\u05E6\u05D9\u05DD \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9.

## 1. \u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF \u05DC\u05E0\u05D5\u05E4\u05D9 \u05E8\u05DE\u05D4 \u05D5\u05D4\u05E8

\u05D1\u05D7\u05E8\u05D5 \u05D1[\u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF \u2014 \u05D2\u05D2 \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3](/tours/doi-inthanon-roof-of-thailand) \u05D0\u05DD \u05D4\u05E2\u05D3\u05D9\u05E4\u05D5\u05EA \u05D4\u05D9\u05D0 \u05D9\u05D5\u05DD \u05D4\u05E8\u05D9\u05DD \u05DE\u05DC\u05D0 \u05E2\u05DD \u05D0\u05D5\u05D5\u05D9\u05E8 \u05E7\u05E8\u05D9\u05E8, \u05DE\u05E4\u05DC\u05D9\u05DD, \u05E0\u05D5\u05E4\u05D9 \u05E8\u05DE\u05D4 \u05D5\u05D0\u05D6\u05D5\u05E8 \u05D4\u05E4\u05E1\u05D2\u05D4. \u05D6\u05D5 \u05D1\u05D7\u05D9\u05E8\u05D4 \u05D8\u05D5\u05D1\u05D4 \u05DC\u05DE\u05D1\u05E7\u05E8\u05D9\u05DD \u05D1\u05E4\u05E2\u05DD \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 \u05D5\u05DC\u05D0\u05D5\u05D4\u05D1\u05D9 \u05D8\u05D1\u05E2 \u05E9\u05E8\u05D5\u05E6\u05D9\u05DD \u05DB\u05DE\u05D4 \u05E0\u05D5\u05E4\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD \u05D1\u05DE\u05E1\u05DC\u05D5\u05DC \u05D0\u05D7\u05D3.

\u05DE\u05DB\u05D9\u05D5\u05D5\u05DF \u05E9\u05D4\u05D4\u05E8 \u05D3\u05D5\u05E8\u05E9 \u05D9\u05D5\u05DD \u05DE\u05E9\u05DE\u05E2\u05D5\u05EA\u05D9 \u05DE\u05D4\u05E2\u05D9\u05E8, \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D1\u05D7\u05D5\u05E8 \u05DB\u05DE\u05D4 \u05E2\u05D3\u05D9\u05E4\u05D5\u05D9\u05D5\u05EA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D9\u05E6\u05D9\u05D0\u05D4. \u05D9\u05D9\u05EA\u05DB\u05DF \u05E9\u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05EA\u05E2\u05D3\u05D9\u05E3 \u05DE\u05E4\u05DC \u05D5\u05D4\u05DC\u05D9\u05DB\u05D4 \u05E7\u05E6\u05E8\u05D4 \u05D1\u05D9\u05E2\u05E8 \u05E2\u05DC \u05E4\u05E0\u05D9 \u05EA\u05E6\u05E4\u05D9\u05EA \u05E0\u05D5\u05E1\u05E4\u05EA. \u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05D5\u05D4\u05E8\u05D0\u05D5\u05EA \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05E9\u05E0\u05D5\u05EA \u05D0\u05EA \u05D4\u05E1\u05D3\u05E8, \u05D5\u05DC\u05DB\u05DF \u05EA\u05DB\u05E0\u05D9\u05EA \u05D2\u05DE\u05D9\u05E9\u05D4 \u05D8\u05D5\u05D1\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05DE\u05D4\u05D1\u05D8\u05D7\u05D4 \u05DC\u05D4\u05E1\u05E4\u05D9\u05E7 \u05D4\u05DB\u05D5\u05DC.

## 2. \u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05DC\u05D7\u05D9\u05D9 \u05DB\u05E4\u05E8 \u05D5\u05DC\u05E7\u05E4\u05D4

[\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u2014 \u05D4\u05DB\u05E4\u05E8 \u05D4\u05E0\u05E1\u05EA\u05E8 \u05D1\u05D4\u05E8\u05D9\u05DD](/tours/mae-kampong-hidden-village) \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05DC\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05E8\u05D5\u05E6\u05D9\u05DD \u05DE\u05E4\u05D2\u05E9 \u05D0\u05D9\u05D8\u05D9 \u05D9\u05D5\u05EA\u05E8 \u05E2\u05DD \u05DB\u05E4\u05E8 \u05D4\u05E8\u05E8\u05D9, \u05D9\u05E2\u05E8, \u05E7\u05E4\u05D4 \u05DE\u05E7\u05D5\u05DE\u05D9 \u05D5\u05DE\u05E4\u05DC\u05D9\u05DD. \u05D4\u05D9\u05D0 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA, \u05DC\u05D6\u05D5\u05D2\u05D5\u05EA \u05D5\u05DC\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05DE\u05EA\u05E2\u05E0\u05D9\u05D9\u05E0\u05D9\u05DD \u05D1\u05EA\u05E8\u05D1\u05D5\u05EA \u05D5\u05DE\u05E2\u05D3\u05D9\u05E4\u05D9\u05DD \u05E4\u05D7\u05D5\u05EA \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05E2\u05DD \u05D9\u05D5\u05EA\u05E8 \u05D6\u05DE\u05DF \u05DC\u05D4\u05E1\u05EA\u05DB\u05DC \u05E1\u05D1\u05D9\u05D1.

\u05E9\u05D0\u05DC\u05D5 \u05E2\u05DC \u05DE\u05E9\u05D8\u05D7\u05D9 \u05D4\u05DC\u05D9\u05DB\u05D4, \u05DE\u05D3\u05E8\u05D2\u05D5\u05EA, \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DE\u05E0\u05D5\u05D7\u05D4, \u05E1\u05D9\u05D3\u05D5\u05E8\u05D9 \u05D0\u05E8\u05D5\u05D7\u05D4 \u05D5\u05DB\u05DE\u05D4 \u05D6\u05DE\u05DF \u05D9\u05D5\u05E7\u05D3\u05E9 \u05DC\u05DB\u05E4\u05E8. \u05D4\u05D2\u05E8\u05E1\u05D4 \u05D4\u05D8\u05D5\u05D1\u05D4 \u05E9\u05DC \u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05D0\u05D9\u05E0\u05D4 \u05DE\u05E8\u05D5\u05E5 \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05E8\u05D7\u05D5\u05D1 \u05D4\u05DE\u05E8\u05DB\u05D6\u05D9, \u05D0\u05DC\u05D0 \u05D9\u05D5\u05DD \u05E2\u05DD \u05DE\u05E1\u05E4\u05D9\u05E7 \u05DE\u05E8\u05D7\u05D1 \u05DC\u05E9\u05D9\u05DD \u05DC\u05D1 \u05DC\u05DE\u05E7\u05D5\u05DD.

## 3. \u05DE\u05D0\u05D4 \u05E8\u05D9\u05DD \u05D5\u05D4\u05DE\u05E4\u05DC\u05D9\u05DD \u05D4\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD \u05DC\u05D4\u05E8\u05E4\u05EA\u05E7\u05D4 \u05DE\u05E9\u05E4\u05D7\u05EA\u05D9\u05EA

\u05D1\u05D7\u05E8\u05D5 \u05D1[\u05DE\u05D0\u05D4 \u05E8\u05D9\u05DD \u05D5\u05D4\u05DE\u05E4\u05DC\u05D9\u05DD \u05D4\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD](/tours/maerim-sticky-waterfalls) \u05D0\u05DD \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E8\u05D5\u05E6\u05D4 \u05DE\u05D9\u05DD, \u05E2\u05E6\u05D9\u05E8\u05D4 \u05E4\u05E2\u05D9\u05DC\u05D4 \u05D5\u05D4\u05E8\u05E4\u05EA\u05E7\u05D4 \u05E9\u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA. \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05DE\u05D9 \u05E9\u05D0\u05D5\u05D4\u05D1 \u05DC\u05E2\u05E9\u05D5\u05EA \u05D5\u05DC\u05D0 \u05E8\u05E7 \u05DC\u05E6\u05DC\u05DD, \u05D0\u05DA \u05D7\u05E9\u05D5\u05D1 \u05DC\u05D3\u05D1\u05E8 \u05DE\u05E8\u05D0\u05E9 \u05E2\u05DC \u05D4\u05DC\u05D9\u05DB\u05D4 \u05D5\u05E2\u05DC \u05DE\u05E9\u05D8\u05D7\u05D9\u05DD \u05E8\u05D8\u05D5\u05D1\u05D9\u05DD.

\u05D4\u05D1\u05D9\u05D0\u05D5 \u05E0\u05E2\u05DC\u05D9\u05D9\u05DD \u05E2\u05DD \u05D0\u05D7\u05D9\u05D6\u05D4, \u05D1\u05D2\u05D3\u05D9\u05DD \u05DC\u05D4\u05D7\u05DC\u05E4\u05D4 \u05D5\u05E0\u05E8\u05EA\u05D9\u05E7 \u05D9\u05D1\u05E9 \u05DC\u05D8\u05DC\u05E4\u05D5\u05E0\u05D9\u05DD. \u05D9\u05DC\u05D3\u05D9\u05DD \u05E6\u05E8\u05D9\u05DB\u05D9\u05DD \u05DC\u05D4\u05D9\u05E9\u05D0\u05E8 \u05D1\u05D4\u05EA\u05D0\u05DD \u05DC\u05D4\u05E0\u05D7\u05D9\u05D5\u05EA \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA, \u05D1\u05DE\u05D9\u05D5\u05D7\u05D3 \u05DB\u05D0\u05E9\u05E8 \u05D4\u05E1\u05DC\u05E2\u05D9\u05DD \u05E8\u05D8\u05D5\u05D1\u05D9\u05DD \u05D0\u05D5 \u05DE\u05E4\u05DC\u05E1 \u05D4\u05DE\u05D9\u05DD \u05DE\u05E9\u05EA\u05E0\u05D4.

## 4. \u05D3\u05D5\u05D9 \u05E1\u05D5\u05D8\u05E4-\u05E4\u05D5\u05D9 \u05DC\u05DE\u05E7\u05D3\u05E9, \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05D5\u05D9\u05D5\u05DD \u05D4\u05E8\u05D9\u05DD \u05E7\u05E8\u05D5\u05D1 \u05D9\u05D5\u05EA\u05E8

[\u05D3\u05D5\u05D9 \u05E1\u05D5\u05D8\u05E4-\u05E4\u05D5\u05D9 \u2014 \u05DE\u05E2\u05D1\u05E8 \u05DC\u05DE\u05E7\u05D3\u05E9](/tours/doi-suthep-pui-beyond-temple) \u05DE\u05EA\u05D0\u05D9\u05DD \u05DB\u05D0\u05E9\u05E8 \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E8\u05D5\u05E6\u05D4 \u05EA\u05E8\u05D1\u05D5\u05EA \u05D5\u05D8\u05D1\u05E2 \u05D1\u05DC\u05D9 \u05DC\u05D4\u05EA\u05D7\u05D9\u05D9\u05D1 \u05DC\u05E0\u05E1\u05D9\u05E2\u05EA \u05D4\u05D4\u05E8\u05D9\u05DD \u05D4\u05D0\u05E8\u05D5\u05DB\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05DC\u05D1 \u05D0\u05EA \u05D0\u05D6\u05D5\u05E8 \u05D4\u05DE\u05E7\u05D3\u05E9 \u05E2\u05DD \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA, \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D1\u05DB\u05E4\u05E8 \u05D0\u05D5 \u05D1\u05E7\u05E4\u05D4 \u05D5\u05E0\u05D5\u05E4\u05D9 \u05D4\u05E8\u05D9\u05DD \u05E9\u05E7\u05D8\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8.

\u05D6\u05D5 \u05DC\u05E2\u05D9\u05EA\u05D9\u05DD \u05D4\u05D1\u05D7\u05D9\u05E8\u05D4 \u05D4\u05E0\u05D5\u05D7\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8 \u05DC\u05D9\u05D5\u05DD \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9, \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05D1\u05D2\u05D9\u05DC\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD \u05D0\u05D5 \u05DC\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05D4\u05E9\u05D0\u05D9\u05E8 \u05D0\u05EA \u05D4\u05E2\u05E8\u05D1 \u05E4\u05EA\u05D5\u05D7. \u05D4\u05EA\u05DC\u05D1\u05E9\u05D5 \u05D1\u05DB\u05D1\u05D5\u05D3 \u05DC\u05DE\u05E7\u05D3\u05E9\u05D9\u05DD \u05D5\u05E9\u05D0\u05DC\u05D5 \u05D0\u05EA \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05D0\u05D9\u05DC\u05D5 \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05DC\u05EA\u05D0\u05E8\u05D9\u05DA \u05D5\u05DC\u05E7\u05E6\u05D1 \u05E9\u05DC\u05DB\u05DD.

## 5. \u05DE\u05D0\u05D4 \u05D5\u05D5\u05D0\u05E0\u05D2 \u05DC\u05D9\u05D5\u05DD \u05E4\u05E8\u05D0\u05D9 \u05D9\u05D5\u05EA\u05E8

\u05D1\u05D7\u05E8\u05D5 \u05D1[\u05DE\u05D0\u05D4 \u05D5\u05D5\u05D0\u05E0\u05D2 \u2014 \u05E4\u05E8\u05D0\u05D5\u05EA \u05D4\u05D2'\u05D5\u05E0\u05D2\u05DC](/tours/mae-wang-jungle-wilderness) \u05DB\u05D0\u05E9\u05E8 \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05DE\u05D7\u05E4\u05E9\u05EA \u05D9\u05D5\u05DD \u05DE\u05E8\u05D5\u05D7\u05E7 \u05D5\u05D4\u05E8\u05E4\u05EA\u05E7\u05E0\u05D9 \u05D9\u05D5\u05EA\u05E8. \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D1\u05E0\u05D5\u05D9 \u05E1\u05D1\u05D9\u05D1 \u05D3\u05E8\u05DB\u05D9 \u05D2'\u05D5\u05E0\u05D2\u05DC, \u05E0\u05D5\u05E4\u05D9 \u05E0\u05D4\u05E8, \u05E4\u05D0\u05D4 \u05E6'\u05D5\u05E8 \u05D5\u05E4\u05E2\u05D9\u05DC\u05D5\u05D9\u05D5\u05EA \u05D0\u05E4\u05E9\u05E8\u05D9\u05D5\u05EA \u05DC\u05E4\u05D9 \u05D1\u05E7\u05E9\u05D4.

\u05D6\u05D4 \u05D4\u05D9\u05D5\u05DD \u05E9\u05D1\u05D5 \u05D7\u05E9\u05D5\u05D1 \u05DC\u05D3\u05D1\u05E8 \u05D1\u05DB\u05E0\u05D5\u05EA \u05E2\u05DC \u05E0\u05D5\u05D7\u05D5\u05EA. \u05E1\u05E4\u05E8\u05D5 \u05DC-WIRO \u05E2\u05DC \u05D9\u05DC\u05D3\u05D9\u05DD, \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05DE\u05D1\u05D5\u05D2\u05E8\u05D9\u05DD, \u05E8\u05D2\u05D9\u05E9\u05D5\u05EA \u05DC\u05E0\u05E1\u05D9\u05E2\u05D5\u05EA, \u05D9\u05DB\u05D5\u05DC\u05EA \u05D4\u05DC\u05D9\u05DB\u05D4 \u05D5\u05DB\u05DC \u05DE\u05D9 \u05E9\u05D0\u05D9\u05E0\u05D5 \u05E0\u05D4\u05E0\u05D4 \u05DE\u05D3\u05E8\u05DB\u05D9\u05DD \u05DE\u05E9\u05D5\u05D1\u05E9\u05D5\u05EA. \u05D2\u05E9\u05DD \u05D9\u05DB\u05D5\u05DC \u05DC\u05E9\u05E0\u05D5\u05EA \u05E9\u05D1\u05D9\u05DC \u05D0\u05D5 \u05DC\u05D4\u05E4\u05D5\u05DA \u05E4\u05E2\u05D9\u05DC\u05D5\u05EA \u05DE\u05EA\u05D5\u05DB\u05E0\u05E0\u05EA \u05DC\u05DC\u05D0 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4; \u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05D5\u05D0 \u05D7\u05DC\u05E7 \u05DE\u05D4\u05D3\u05E8\u05DB\u05D4 \u05D0\u05D7\u05E8\u05D0\u05D9\u05EA.

## 6. \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u05DC\u05DE\u05E2\u05D2\u05DC \u05D4\u05E8\u05D9\u05DD \u05DE\u05D2\u05D5\u05D5\u05DF

\u05D1\u05D7\u05E8\u05D5 \u05D1[\u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2 \u2014 \u05DE\u05E2\u05D2\u05DC \u05D4\u05D4\u05E8\u05D9\u05DD](/tours/samoeng-loop-mountain-circuit) \u05D0\u05DD \u05D0\u05EA\u05DD \u05E8\u05D5\u05E6\u05D9\u05DD \u05DB\u05D1\u05D9\u05E9\u05D9\u05DD \u05E0\u05D5\u05E4\u05D9\u05D9\u05DD, \u05DB\u05E4\u05E8\u05D9\u05DD \u05DB\u05E4\u05E8\u05D9\u05D9\u05DD, \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05D5\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D7\u05D5\u05D5\u05D4 \u05D0\u05D5 \u05E9\u05D5\u05E7 \u05D1\u05DE\u05E2\u05D2\u05DC \u05D0\u05E8\u05D5\u05DA \u05D9\u05D5\u05EA\u05E8. \u05D4\u05D9\u05D0 \u05DE\u05D5\u05E9\u05DB\u05EA \u05D1\u05DE\u05D9\u05D5\u05D7\u05D3 \u05E6\u05DC\u05DE\u05D9\u05DD \u05D5\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05E0\u05D4\u05E0\u05D9\u05DD \u05DE\u05D4\u05D3\u05E8\u05DA \u05E9\u05D1\u05D9\u05DF \u05D4\u05D0\u05D8\u05E8\u05E7\u05E6\u05D9\u05D5\u05EA.

\u05D0\u05DD \u05D0\u05EA\u05DD \u05E8\u05D5\u05DB\u05D1\u05D9\u05DD \u05E2\u05DC \u05D0\u05D5\u05E4\u05E0\u05D5\u05E2 \u05D0\u05D5 \u05E4\u05E9\u05D5\u05D8 \u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05DC\u05DE\u05D5\u05D3 \u05D0\u05EA \u05D4\u05D3\u05E8\u05DA, \u05E4\u05EA\u05D7\u05D5 \u05D0\u05EA [\u05DE\u05D3\u05E8\u05D9\u05DA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2](/motorcycle-tours/samoeng-loop). \u05D4\u05D5\u05D0 \u05DB\u05D5\u05DC\u05DC \u05DE\u05D9\u05D3\u05E2 \u05DC\u05E4\u05D9 \u05DE\u05E7\u05D8\u05E2\u05D9\u05DD \u05D5\u05DE\u05D1\u05D7\u05E8 \u05D2\u05D3\u05D5\u05DC \u05D9\u05D5\u05EA\u05E8 \u05E9\u05DC \u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05E9\u05DE\u05D5\u05E8\u05D9\u05DD, \u05DB\u05DA \u05E9\u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D1\u05D9\u05DF \u05D0\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05DC\u05E4\u05E0\u05D9 \u05E9\u05DE\u05D7\u05DC\u05D9\u05D8\u05D9\u05DD \u05DB\u05DE\u05D4 \u05DC\u05E9\u05DC\u05D1.

## \u05D3\u05E8\u05DA \u05E4\u05E9\u05D5\u05D8\u05D4 \u05DC\u05D1\u05D7\u05D5\u05E8

- \u05D4\u05D4\u05E8 \u05D4\u05D2\u05D1\u05D5\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8 \u05D5\u05DE\u05E4\u05DC\u05D9\u05DD: \u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF
- \u05DB\u05E4\u05E8, \u05E7\u05E4\u05D4 \u05D5\u05E7\u05E6\u05D1 \u05E8\u05D2\u05D5\u05E2 \u05D9\u05D5\u05EA\u05E8: \u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2
- \u05DE\u05D9\u05DD \u05D5\u05E2\u05E6\u05D9\u05E8\u05D4 \u05DE\u05E9\u05E4\u05D7\u05EA\u05D9\u05EA \u05E4\u05E2\u05D9\u05DC\u05D4: \u05DE\u05D0\u05D4 \u05E8\u05D9\u05DD \u05D5\u05D4\u05DE\u05E4\u05DC\u05D9\u05DD \u05D4\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD
- \u05DE\u05E7\u05D3\u05E9, \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05D5\u05D9\u05D5\u05DD \u05D8\u05D1\u05E2 \u05E7\u05E8\u05D5\u05D1: \u05D3\u05D5\u05D9 \u05E1\u05D5\u05D8\u05E4-\u05E4\u05D5\u05D9
- \u05D3\u05E8\u05DB\u05D9 \u05D2'\u05D5\u05E0\u05D2\u05DC \u05D5\u05EA\u05D7\u05D5\u05E9\u05EA \u05D4\u05E8\u05E4\u05EA\u05E7\u05D4 \u05D7\u05D6\u05E7\u05D4: \u05DE\u05D0\u05D4 \u05D5\u05D5\u05D0\u05E0\u05D2
- \u05E0\u05E1\u05D9\u05E2\u05D4 \u05E0\u05D5\u05E4\u05D9\u05EA \u05D5\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05DB\u05E4\u05E8\u05D9\u05D5\u05EA \u05DE\u05D2\u05D5\u05D5\u05E0\u05D5\u05EA: \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2

\u05D0\u05D9\u05DF \u05E6\u05D5\u05E8\u05DA \u05DC\u05D4\u05D7\u05DC\u05D9\u05D8 \u05E8\u05E7 \u05DC\u05E4\u05D9 \u05D4\u05E9\u05DD. \u05E9\u05DC\u05D7\u05D5 \u05DC-WIRO \u05EA\u05D0\u05E8\u05D9\u05DA, \u05D2\u05D5\u05D3\u05DC \u05E7\u05D1\u05D5\u05E6\u05D4, \u05D2\u05D9\u05DC\u05D0\u05D9\u05DD, \u05E0\u05D5\u05D7\u05D5\u05EA \u05D1\u05D4\u05DC\u05D9\u05DB\u05D4, \u05D3\u05E8\u05D9\u05E9\u05D5\u05EA \u05D0\u05D5\u05DB\u05DC \u05D5\u05E9\u05DC\u05D5\u05E9\u05D4 \u05D3\u05D1\u05E8\u05D9\u05DD \u05E9\u05D4\u05DB\u05D9 \u05D7\u05E9\u05D5\u05D1 \u05DC\u05DB\u05DD \u05DC\u05D4\u05E8\u05D2\u05D9\u05E9 \u05D0\u05D5 \u05DC\u05E8\u05D0\u05D5\u05EA. \u05D4\u05E6\u05D5\u05D5\u05EA \u05D9\u05D5\u05DB\u05DC \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC, \u05D0\u05EA \u05D4\u05D2\u05D9\u05E9\u05D4 \u05D4\u05E2\u05D3\u05DB\u05E0\u05D9\u05EA \u05D5\u05D0\u05EA \u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05DC\u05E4\u05E0\u05D9 \u05E9\u05D9\u05E6\u05D9\u05E2 \u05D9\u05D5\u05DD \u05E4\u05E8\u05D8\u05D9 \u05DE\u05E6\u05D9\u05D0\u05D5\u05EA\u05D9.

\u05DC\u05DE\u05E1\u05DC\u05D5\u05DC \u05DE\u05D5\u05EA\u05D0\u05DD \u05D0\u05D9\u05E9\u05D9\u05EA, [\u05E6\u05E8\u05D5 \u05E7\u05E9\u05E8 \u05E2\u05DD WIRO 4x4](/contact) \u05D5\u05E9\u05D0\u05DC\u05D5 \u05D0\u05D9\u05D6\u05D4 \u05D8\u05D9\u05D5\u05DC \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E9\u05DC\u05DB\u05DD.`
      )
    }
  };
}

// shared/blog/hardcodedPosts.ts
function getHardcodedPosts(t2) {
  return {
    "kosher-dining-guide": {
      title: t2(KOSHER_DINING_GUIDE.title, KOSHER_DINING_GUIDE.titleHe),
      date: t2("December 7, 2024", "7 \u05D3\u05E6\u05DE\u05D1\u05E8 2024"),
      readTime: t2("4 min read", "4 \u05D3\u05E7\u05D5\u05EA \u05E7\u05E8\u05D9\u05D0\u05D4"),
      image: "/images/optimized/village_hamlet_rice_fields.jpg",
      content: t2(KOSHER_DINING_GUIDE.content, KOSHER_DINING_GUIDE.contentHe)
    },
    "israeli-traveler-tips": {
      title: t2(
        "Israeli Traveler Tips for Southeast Asia",
        "\u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05D4\u05E9\u05DC\u05DD \u05DC\u05DE\u05D8\u05D9\u05D9\u05DC \u05D4\u05D9\u05E9\u05E8\u05D0\u05DC\u05D9 \u05D1\u05D3\u05E8\u05D5\u05DD \u05DE\u05D6\u05E8\u05D7 \u05D0\u05E1\u05D9\u05D4"
      ),
      date: t2("December 7, 2024", "7 \u05D3\u05E6\u05DE\u05D1\u05E8 2024"),
      readTime: t2("10 min read", "10 \u05D3\u05E7\u05D5\u05EA \u05E7\u05E8\u05D9\u05D0\u05D4"),
      image: "/images/optimized/waterfall_lush_jungle.jpg",
      content: t2(
        `# Essential Tips for Israeli Travelers in Southeast Asia

Drawing from years of experience guiding Israeli travelers through Thailand, Laos, and Vietnam, here are the insider tips you need to know.

## Before You Leave Israel

### Documentation

- **Passport**: Ensure 6+ months validity
- **Entry requirements**: Check official visa and entry rules for every country shortly before departure; requirements can change
- **Travel Insurance**: Essential for adventure activities
- **Vaccination Records**: Recommended vaccines for the region

### Money Matters

- **Currency**: Thai Baht (THB), Lao Kip (LAK), Vietnamese Dong (VND)
- **ATMs**: Widely available in cities, limited in rural areas
- **Credit Cards**: Accepted in major establishments
- **Cash**: Always carry some for markets and small vendors
- **Exchange Rates**: Better rates in-country than at Israeli airports

## Cultural Adaptation

### Language

- **English**: Widely spoken in tourist areas
- **Hebrew**: Surprisingly common in popular Israeli traveler spots
- **Local Languages**: Learning basic Thai/Lao/Vietnamese phrases is appreciated
- **Translation Apps**: Download offline dictionaries

### Social Norms

- **Dress Modestly**: Especially at temples (cover shoulders and knees)
- **Remove Shoes**: Before entering homes and temples
- **Respect Monks**: Don't touch monks or sit higher than them
- **Head and Feet**: Head is sacred, feet are lowest - act accordingly
- **Public Displays**: Keep affection minimal in public

## Health and Safety

### Staying Healthy

- **Water**: Drink only bottled or filtered water
- **Street Food**: Generally safe, look for busy stalls
- **Sun Protection**: SPF 50+, hat, and light long sleeves
- **Insect Repellent**: Essential for jungle areas
- **First Aid**: Carry basic supplies

### Common Issues

- **Stomach Problems**: Bring Imodium and probiotics
- **Dehydration**: Drink water constantly in the heat
- **Sunburn**: More intense than in Israel
- **Mosquito Bites**: Use repellent religiously

## Getting Around

### Transportation

- **Domestic Flights**: Affordable and time-saving
- **Buses**: Comfortable for long distances
- **Tuk-tuks/Songthaews**: Negotiate price before riding
- **Motorbike Rentals**: Requires international license
- **Private Tours**: Best for remote areas (like WIRO 4x4!)

### Navigation

- **Google Maps**: Works well in cities
- **Maps.me**: Better for offline rural navigation
- **Local SIM**: Buy immediately at airport
- **Data Plans**: Cheap and essential

## Israeli Traveler Community

### Meeting Fellow Israelis

- **Chabad Houses**: Community centers in major cities
- **Israeli Restaurants**: Natural gathering spots
- **Hostels**: Popular ones have large Israeli crowds
- **Facebook Groups**: Active Israeli traveler communities

### Shabbat Observance

- **Chabad**: Your primary resource
- **Advance Planning**: Book Shabbat meals early
- **Tour Scheduling**: Plan around Shabbat if observant
- **Emergency Contacts**: Know local Jewish community contacts

## Money-Saving Tips

### Budget Wisely

- **Accommodation**: Negotiate for longer stays
- **Food**: Street food is cheap and delicious
- **Transportation**: Share taxis and book buses in advance
- **Activities**: Book tours directly, not through hotels
- **Bargaining**: Expected at markets (start at 50% of asking price)

### Splurge-Worthy

- **Quality Tours**: Don't compromise on safety (choose WIRO 4x4!)
- **Good Accommodation**: Worth it for comfort and safety
- **Travel Insurance**: Never skip this
- **Authentic Experiences**: Cultural tours and cooking classes

## Communication

### Staying Connected

- **WhatsApp**: Primary communication tool
- **Local SIM**: AIS (Thailand), Unitel (Laos), Viettel (Vietnam)
- **WiFi**: Available in most accommodations
- **VPN**: Useful in some areas

### Calling Home

- **WhatsApp Calls**: Free with WiFi
- **Local SIM**: Cheap international rates
- **Time Difference**: Israel is 5-6 hours behind

## Seasonal Considerations

### Best Time to Visit

- **November-February**: Cool and dry (peak season)
- **March-May**: Hot season (fewer tourists, lower prices)
- **June-October**: Rainy season (lush landscapes, occasional storms)

### What to Pack

- **Light Clothing**: Breathable fabrics
- **Rain Jacket**: Compact and essential
- **Comfortable Shoes**: For walking and hiking
- **Modest Outfit**: For temple visits
- **Swimwear**: For waterfalls and pools

## Final Advice

### Do's

- Be respectful of local culture
- Try new foods and experiences
- Learn basic local phrases
- Support local businesses
- Take photos respectfully

### Don'ts

- Don't disrespect Buddhism or monarchy
- Don't touch people's heads
- Don't point feet at people or Buddha images
- Don't raise your voice or show anger
- Don't assume everyone speaks Hebrew

## Emergency Contacts

- **Israeli Embassy Bangkok**: +66 2 204 9200
- **Tourist Police**: 1155 (Thailand)
- **WIRO 4x4 Emergency**: +66 81 640 1397
- **Chabad Chiang Mai**: [WhatsApp contact]

## Conclusion

Southeast Asia offers incredible experiences for Israeli travelers. With proper preparation and cultural sensitivity, your adventure will be unforgettable. WIRO 4x4 is here to ensure your off-road experiences are safe, kosher-friendly, and authentically amazing.

**Ready to explore?** Contact us to plan your perfect Indochina adventure!`,
        `# \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05D4\u05E9\u05DC\u05DD \u05DC\u05DE\u05D8\u05D9\u05D9\u05DC \u05D4\u05D9\u05E9\u05E8\u05D0\u05DC\u05D9 \u05D1\u05D3\u05E8\u05D5\u05DD \u05DE\u05D6\u05E8\u05D7 \u05D0\u05E1\u05D9\u05D4

\u05D0\u05D7\u05E8\u05D9 \u05E9\u05E0\u05D9\u05DD \u05E9\u05D0\u05E0\u05D7\u05E0\u05D5 \u05DE\u05DC\u05D5\u05D5\u05D9\u05DD \u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05DD \u05D1\u05D8\u05D9\u05D5\u05DC\u05D9 \u05E9\u05D8\u05D7 \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3, \u05DC\u05D0\u05D5\u05E1 \u05D5\u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DD, \u05E8\u05D9\u05DB\u05D6\u05E0\u05D5 \u05D0\u05EA \u05DB\u05DC \u05DE\u05D4 \u05E9\u05DC\u05DE\u05D3\u05E0\u05D5 \u05DC\u05DE\u05D3\u05E8\u05D9\u05DA \u05D0\u05D7\u05D3. \u05D1\u05D9\u05DF \u05D0\u05DD \u05D6\u05D4 \u05D4\u05D8\u05D9\u05D5\u05DC \u05D4\u05D2\u05D3\u05D5\u05DC \u05D0\u05D7\u05E8\u05D9 \u05D4\u05E6\u05D1\u05D0 \u05D0\u05D5 \u05D7\u05D5\u05E4\u05E9\u05D4 \u05DE\u05E9\u05E4\u05D7\u05EA\u05D9\u05EA -- \u05D4\u05D8\u05D9\u05E4\u05D9\u05DD \u05D4\u05D0\u05DC\u05D4 \u05D9\u05D7\u05E1\u05DB\u05D5 \u05DC\u05DB\u05DD \u05DB\u05E1\u05E3, \u05D6\u05DE\u05DF \u05D5\u05D1\u05DC\u05D1\u05D5\u05DC\u05D9\u05DD.

## \u05DC\u05E4\u05E0\u05D9 \u05E9\u05E2\u05D5\u05DC\u05D9\u05DD \u05E2\u05DC \u05D4\u05DE\u05D8\u05D5\u05E1

### \u05DE\u05E1\u05DE\u05DB\u05D9\u05DD -- \u05EA\u05D1\u05D3\u05E7\u05D5 \u05DE\u05E8\u05D0\u05E9

- **\u05D3\u05E8\u05DB\u05D5\u05DF**: \u05DC\u05E4\u05D7\u05D5\u05EA 6 \u05D7\u05D5\u05D3\u05E9\u05D9 \u05EA\u05D5\u05E7\u05E3 \u05DE\u05D9\u05D5\u05DD \u05D4\u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05DE\u05D3\u05D9\u05E0\u05D4 -- \u05D1\u05DC\u05D9 \u05D6\u05D4 \u05DC\u05D0 \u05E2\u05D5\u05DC\u05D9\u05DD \u05E2\u05DC \u05D4\u05D8\u05D9\u05E1\u05D4
- **\u05EA\u05E0\u05D0\u05D9 \u05DB\u05E0\u05D9\u05E1\u05D4**: \u05D1\u05D3\u05E7\u05D5 \u05D1\u05D0\u05EA\u05E8 \u05E8\u05E9\u05DE\u05D9 \u05D0\u05EA \u05DB\u05DC\u05DC\u05D9 \u05D4\u05D5\u05D5\u05D9\u05D6\u05D4 \u05D5\u05D4\u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05DB\u05DC \u05DE\u05D3\u05D9\u05E0\u05D4 \u05E1\u05DE\u05D5\u05DA \u05DC\u05D9\u05E6\u05D9\u05D0\u05D4, \u05DB\u05D9 \u05D4\u05D3\u05E8\u05D9\u05E9\u05D5\u05EA \u05E2\u05E9\u05D5\u05D9\u05D5\u05EA \u05DC\u05D4\u05E9\u05EA\u05E0\u05D5\u05EA
- **\u05D1\u05D9\u05D8\u05D5\u05D7 \u05E0\u05E1\u05D9\u05E2\u05D5\u05EA**: \u05D7\u05D5\u05D1\u05D4, \u05DC\u05D0 \u05D4\u05DE\u05DC\u05E6\u05D4. \u05D1\u05DE\u05D9\u05D5\u05D7\u05D3 \u05D0\u05DD \u05DE\u05EA\u05DB\u05E0\u05E0\u05D9\u05DD \u05D8\u05D9\u05D5\u05DC\u05D9 \u05E9\u05D8\u05D7 \u05D0\u05D5 \u05D0\u05D5\u05E4\u05E0\u05D5\u05E2\u05D9\u05DD
- **\u05D7\u05D9\u05E1\u05D5\u05E0\u05D9\u05DD**: \u05EA\u05EA\u05D9\u05D9\u05E2\u05E6\u05D5 \u05E2\u05DD \u05DE\u05E8\u05E4\u05D0\u05EA \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD -- \u05E6\u05D4\u05D1\u05EA, \u05D8\u05D9\u05E4\u05D5\u05E1 \u05D5\u05E2\u05D5\u05D3

### \u05DB\u05E1\u05E3 -- \u05DB\u05DE\u05D4 \u05D3\u05D1\u05E8\u05D9\u05DD \u05E9\u05D7\u05E9\u05D5\u05D1 \u05DC\u05D3\u05E2\u05EA

- **\u05DE\u05D8\u05D1\u05E2\u05D5\u05EA**: \u05D1\u05D0\u05D8 \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3\u05D9 (THB), \u05E7\u05D9\u05E4 \u05DC\u05D0\u05D5\u05E1\u05D9 (LAK), \u05D3\u05D5\u05E0\u05D2 \u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DE\u05D9 (VND)
- **\u05DB\u05E1\u05E4\u05D5\u05DE\u05D8\u05D9\u05DD**: \u05D1\u05E2\u05E8\u05D9\u05DD \u05D4\u05D2\u05D3\u05D5\u05DC\u05D5\u05EA \u05D9\u05E9 \u05D1\u05DB\u05DC \u05E4\u05D9\u05E0\u05D4, \u05D1\u05D0\u05D6\u05D5\u05E8\u05D9\u05DD \u05DB\u05E4\u05E8\u05D9\u05D9\u05DD -- \u05E4\u05D7\u05D5\u05EA. \u05EA\u05DE\u05E9\u05DB\u05D5 \u05DE\u05E8\u05D0\u05E9
- **\u05DB\u05E8\u05D8\u05D9\u05E1 \u05D0\u05E9\u05E8\u05D0\u05D9**: \u05DE\u05E7\u05D5\u05D1\u05DC \u05D1\u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05D2\u05D3\u05D5\u05DC\u05D9\u05DD, \u05D0\u05D1\u05DC \u05D0\u05DC \u05EA\u05E1\u05DE\u05DB\u05D5 \u05E8\u05E7 \u05E2\u05DC\u05D9\u05D5
- **\u05DE\u05D6\u05D5\u05DE\u05DF**: \u05D7\u05D5\u05D1\u05D4 \u05DC\u05E9\u05D5\u05D5\u05E7\u05D9\u05DD, \u05D0\u05D5\u05DB\u05DC \u05E8\u05D7\u05D5\u05D1, \u05D8\u05D5\u05E7-\u05D8\u05D5\u05E7\u05D9\u05DD \u05D5\u05D1\u05DB\u05DC\u05DC \u05DB\u05DE\u05E2\u05D8 \u05D1\u05DB\u05DC \u05DE\u05E7\u05D5\u05DD \u05DE\u05D7\u05D5\u05E5 \u05DC\u05E2\u05E8\u05D9\u05DD
- **\u05D4\u05DE\u05E8\u05D4**: \u05DC\u05E2\u05D5\u05DC\u05DD \u05D0\u05DC \u05EA\u05DE\u05D9\u05E8\u05D5 \u05D1\u05E0\u05EA\u05D1"\u05D2. \u05D4\u05E9\u05E2\u05E8 \u05D1\u05DE\u05D3\u05D9\u05E0\u05EA \u05D4\u05D9\u05E2\u05D3 \u05EA\u05DE\u05D9\u05D3 \u05D8\u05D5\u05D1 \u05D9\u05D5\u05EA\u05E8, \u05D1\u05D4\u05E8\u05D1\u05D4

## \u05DC\u05D4\u05EA\u05E0\u05D4\u05D2 \u05DB\u05DE\u05D5 \u05DE\u05E7\u05D5\u05DE\u05D9 (\u05D0\u05D5 \u05DC\u05E4\u05D7\u05D5\u05EA \u05DC\u05E0\u05E1\u05D5\u05EA)

### \u05E9\u05E4\u05D4

- **\u05D0\u05E0\u05D2\u05DC\u05D9\u05EA**: \u05D1\u05D0\u05D6\u05D5\u05E8\u05D9 \u05EA\u05D9\u05D9\u05E8\u05D5\u05EA \u05DB\u05D5\u05DC\u05DD \u05DE\u05D3\u05D1\u05E8\u05D9\u05DD, \u05D1\u05E8\u05DE\u05D5\u05EA \u05E9\u05D5\u05E0\u05D5\u05EA
- **\u05E2\u05D1\u05E8\u05D9\u05EA**: \u05EA\u05D5\u05E4\u05EA\u05E2\u05D5 \u05DB\u05DE\u05D4 \u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD \u05DE\u05DB\u05D9\u05E8\u05D9\u05DD \u05DE\u05D9\u05DC\u05D9\u05DD \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA -- "\u05D0\u05D7\u05D9", "\u05E1\u05D1\u05D1\u05D4", "\u05DB\u05DE\u05D4 \u05D6\u05D4" -- \u05D6\u05D4 \u05DB\u05D9 \u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05DD \u05DE\u05D2\u05D9\u05E2\u05D9\u05DD \u05DC\u05E4\u05D4 \u05DB\u05D1\u05E8 \u05E2\u05E9\u05E8\u05D5\u05EA \u05E9\u05E0\u05D9\u05DD
- **\u05EA\u05D0\u05D9\u05EA/\u05DC\u05D0\u05D5\u05E1\u05D9\u05EA/\u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DE\u05D9\u05EA**: \u05D2\u05DD "\u05EA\u05D5\u05D3\u05D4" \u05D5"\u05E9\u05DC\u05D5\u05DD" \u05D1\u05E9\u05E4\u05D4 \u05D4\u05DE\u05E7\u05D5\u05DE\u05D9\u05EA \u05E4\u05D5\u05EA\u05D7\u05D9\u05DD \u05D3\u05DC\u05EA\u05D5\u05EA. \u05EA\u05E9\u05E7\u05D9\u05E2\u05D5 \u05E9\u05EA\u05D9 \u05D3\u05E7\u05D5\u05EA \u05DC\u05DC\u05DE\u05D5\u05D3
- **\u05D0\u05E4\u05DC\u05D9\u05E7\u05E6\u05D9\u05D5\u05EA**: Google Translate \u05E2\u05DD \u05D4\u05D5\u05E8\u05D3\u05D4 \u05D0\u05D5\u05E4\u05DC\u05D9\u05D9\u05DF -- \u05D7\u05D5\u05D1\u05D4

### \u05E0\u05D5\u05E8\u05DE\u05D5\u05EA \u05D7\u05D1\u05E8\u05EA\u05D9\u05D5\u05EA -- \u05D4\u05D3\u05D1\u05E8\u05D9\u05DD \u05E9\u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05DD \u05E0\u05D5\u05D8\u05D9\u05DD \u05DC\u05E9\u05DB\u05D5\u05D7

- **\u05DC\u05D1\u05D5\u05E9 \u05D1\u05DE\u05E7\u05D3\u05E9\u05D9\u05DD**: \u05DB\u05EA\u05E4\u05D9\u05D9\u05DD \u05D5\u05D1\u05E8\u05DB\u05D9\u05D9\u05DD \u05DE\u05DB\u05D5\u05E1\u05D5\u05EA. \u05E8\u05E6\u05D9\u05E0\u05D5, \u05D6\u05D4 \u05DC\u05D0 \u05D0\u05D5\u05E4\u05E6\u05D9\u05D5\u05E0\u05DC\u05D9
- **\u05E0\u05E2\u05DC\u05D9\u05D9\u05DD**: \u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9 \u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05D1\u05EA\u05D9\u05DD \u05D5\u05DE\u05E7\u05D3\u05E9\u05D9\u05DD. \u05EA\u05DE\u05D9\u05D3
- **\u05E0\u05D6\u05D9\u05E8\u05D9\u05DD**: \u05E0\u05E9\u05D9\u05DD \u05DC\u05D0 \u05E0\u05D5\u05D2\u05E2\u05D5\u05EA \u05D1\u05E0\u05D6\u05D9\u05E8\u05D9\u05DD \u05D1\u05DB\u05DC\u05DC. \u05D2\u05D1\u05E8\u05D9\u05DD \u05DE\u05EA\u05D9\u05D9\u05D7\u05E1\u05D9\u05DD \u05D1\u05DB\u05D1\u05D5\u05D3 \u05DE\u05E8\u05D1\u05D9
- **\u05E8\u05D0\u05E9 \u05D5\u05E8\u05D2\u05DC\u05D9\u05D9\u05DD**: \u05D4\u05E8\u05D0\u05E9 \u05E0\u05D7\u05E9\u05D1 \u05DC\u05D7\u05DC\u05E7 \u05D4\u05E7\u05D3\u05D5\u05E9 \u05D1\u05D2\u05D5\u05E3, \u05D4\u05E8\u05D2\u05DC\u05D9\u05D9\u05DD \u05DC\u05E0\u05DE\u05D5\u05DA \u05D1\u05D9\u05D5\u05EA\u05E8. \u05D0\u05DC \u05EA\u05DC\u05D8\u05E4\u05D5 \u05D9\u05DC\u05D3\u05D9\u05DD \u05E2\u05DC \u05D4\u05E8\u05D0\u05E9, \u05D5\u05D0\u05DC \u05EA\u05E6\u05D1\u05D9\u05E2\u05D5 \u05E2\u05DD \u05D4\u05E8\u05D2\u05DC\u05D9\u05D9\u05DD
- **PDA**: \u05D7\u05D9\u05D1\u05D5\u05E7\u05D9\u05DD \u05D5\u05E0\u05E9\u05D9\u05E7\u05D5\u05EA \u05D1\u05E4\u05D5\u05DE\u05D1\u05D9 -- \u05DC\u05D0 \u05DE\u05E7\u05D5\u05D1\u05DC\u05D9\u05DD \u05E4\u05D4. \u05D0\u05E4\u05D9\u05DC\u05D5 \u05D4\u05D7\u05D6\u05E7\u05EA \u05D9\u05D3\u05D9\u05D9\u05DD \u05DE\u05E2\u05D5\u05E8\u05E8\u05EA \u05DE\u05D1\u05D8\u05D9\u05DD

## \u05D1\u05E8\u05D9\u05D0\u05D5\u05EA -- \u05D0\u05DC \u05EA\u05D6\u05DC\u05D6\u05DC\u05D5

### \u05DB\u05DC\u05DC\u05D9\u05DD \u05D1\u05E1\u05D9\u05E1\u05D9\u05D9\u05DD

- **\u05DE\u05D9\u05DD**: \u05E8\u05E7 \u05D1\u05D1\u05E7\u05D1\u05D5\u05E7\u05D9\u05DD \u05E1\u05D2\u05D5\u05E8\u05D9\u05DD, \u05D1\u05DC\u05D9 \u05D9\u05D5\u05E6\u05D0\u05D9 \u05D3\u05D5\u05E4\u05DF. \u05D2\u05DD \u05DC\u05E6\u05D7\u05E6\u05D5\u05D7 \u05E9\u05D9\u05E0\u05D9\u05D9\u05DD
- **\u05D0\u05D5\u05DB\u05DC \u05E8\u05D7\u05D5\u05D1**: \u05D1\u05D3\u05E8\u05DA \u05DB\u05DC\u05DC \u05DE\u05E2\u05D5\u05DC\u05D4 \u05D5\u05D1\u05D8\u05D5\u05D7. \u05D8\u05D9\u05E4: \u05D0\u05DD \u05D4\u05D3\u05D5\u05DB\u05DF \u05E2\u05DE\u05D5\u05E1 \u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD -- \u05E1\u05D9\u05DE\u05DF \u05D8\u05D5\u05D1
- **\u05E9\u05DE\u05E9**: \u05E7\u05E8\u05DD SPF 50+ \u05D6\u05D4 \u05D7\u05D5\u05D1\u05D4. \u05D4\u05E9\u05DE\u05E9 \u05E4\u05D4 \u05D7\u05D6\u05E7\u05D4 \u05D0\u05E4\u05D9\u05DC\u05D5 \u05D1\u05D9\u05D7\u05E1 \u05DC\u05D9\u05E9\u05E8\u05D0\u05DC
- **\u05D9\u05EA\u05D5\u05E9\u05D9\u05DD**: \u05D3\u05D5\u05D7\u05D4 \u05D9\u05EA\u05D5\u05E9\u05D9\u05DD, \u05D1\u05DE\u05D9\u05D5\u05D7\u05D3 \u05D1\u05E9\u05E2\u05D5\u05EA \u05D4\u05E2\u05E8\u05D1 \u05D5\u05D1\u05D0\u05D6\u05D5\u05E8\u05D9 \u05D2'\u05D5\u05E0\u05D2\u05DC. \u05D0\u05DC \u05EA\u05D5\u05D5\u05EA\u05E8\u05D5
- **\u05E2\u05E8\u05DB\u05EA \u05E2\u05D6\u05E8\u05D4 \u05E8\u05D0\u05E9\u05D5\u05E0\u05D4**: \u05E4\u05DC\u05E1\u05D8\u05E8\u05D9\u05DD, \u05D0\u05DC\u05D2\u05DC, \u05E9\u05DC\u05E9\u05D5\u05DC\u05D9\u05DD, \u05DB\u05D0\u05D1\u05D9 \u05E8\u05D0\u05E9 -- \u05D4\u05D1\u05E1\u05D9\u05E1

### \u05DE\u05D4 \u05E9\u05EA\u05DB\u05DC\u05E1 \u05E7\u05D5\u05E8\u05D4

- **\u05D1\u05D8\u05DF**: \u05DB\u05DE\u05E2\u05D8 \u05DB\u05D5\u05DC\u05DD \u05E2\u05D5\u05D1\u05E8\u05D9\u05DD \u05D0\u05EA \u05D6\u05D4. \u05D0\u05D9\u05DE\u05D5\u05D3\u05D9\u05D5\u05DD \u05D5\u05E4\u05E8\u05D5\u05D1\u05D9\u05D5\u05D8\u05D9\u05E7\u05D4 -- \u05EA\u05D1\u05D9\u05D0\u05D5 \u05DE\u05D4\u05D0\u05E8\u05E5
- **\u05D4\u05EA\u05D9\u05D9\u05D1\u05E9\u05D5\u05EA**: \u05E9\u05D5\u05EA\u05D9\u05DD \u05DE\u05D9\u05DD \u05DB\u05DC \u05D4\u05D6\u05DE\u05DF, \u05D2\u05DD \u05DB\u05E9\u05DC\u05D0 \u05E6\u05DE\u05D0\u05D9\u05DD. \u05E4\u05D4 \u05D6\u05D4 35+ \u05DE\u05E2\u05DC\u05D5\u05EA \u05E2\u05DD \u05DC\u05D7\u05D5\u05EA
- **\u05DB\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05DE\u05E9**: \u05D7\u05DE\u05D5\u05E8\u05D5\u05EA \u05D9\u05D5\u05EA\u05E8 \u05DE\u05DE\u05D4 \u05E9\u05DE\u05DB\u05D9\u05E8\u05D9\u05DD \u05D1\u05D9\u05E9\u05E8\u05D0\u05DC -- \u05D0\u05DC \u05EA\u05D6\u05DC\u05D6\u05DC\u05D5
- **\u05D9\u05EA\u05D5\u05E9\u05D9\u05DD**: OFF, \u05D0\u05D5\u05EA\u05D5\u05D1\u05DF, \u05D0\u05D5 \u05DB\u05DC \u05D3\u05D5\u05D7\u05D4 \u05D7\u05D6\u05E7. \u05D1\u05DE\u05D9\u05D5\u05D7\u05D3 \u05D1\u05E6\u05E4\u05D5\u05DF \u05D5\u05D1\u05D0\u05D6\u05D5\u05E8\u05D9\u05DD \u05DB\u05E4\u05E8\u05D9\u05D9\u05DD

## \u05EA\u05D7\u05D1\u05D5\u05E8\u05D4 -- \u05D0\u05D9\u05DA \u05DE\u05E1\u05EA\u05D5\u05D1\u05D1\u05D9\u05DD

### \u05D0\u05D5\u05E4\u05E6\u05D9\u05D5\u05EA

- **\u05D8\u05D9\u05E1\u05D5\u05EA \u05E4\u05E0\u05D9\u05DE\u05D9\u05D5\u05EA**: \u05D6\u05D5\u05DC\u05D5\u05EA (AirAsia, Nok Air) \u05D5\u05D7\u05D5\u05E1\u05DB\u05D5\u05EA \u05D9\u05DE\u05D9\u05DD \u05E9\u05DC\u05DE\u05D9\u05DD \u05E9\u05DC \u05E0\u05E1\u05D9\u05E2\u05D4
- **\u05D0\u05D5\u05D8\u05D5\u05D1\u05D5\u05E1\u05D9\u05DD**: \u05E0\u05D5\u05D7\u05D9\u05DD \u05D5\u05DE\u05E8\u05D5\u05D5\u05D7\u05D9\u05DD, \u05D1\u05DE\u05D9\u05D5\u05D7\u05D3 \u05D0\u05D5\u05D8\u05D5\u05D1\u05D5\u05E1\u05D9 VIP \u05DC\u05D9\u05DC\u05D4
- **\u05D8\u05D5\u05E7-\u05D8\u05D5\u05E7 \u05D5\u05E1\u05D5\u05E0\u05D2\u05D8\u05D0\u05D5**: \u05D7\u05DC\u05E7 \u05DE\u05D4\u05D7\u05D5\u05D5\u05D9\u05D4. \u05EA\u05DE\u05D9\u05D3 \u05DE\u05E1\u05DB\u05DE\u05D9\u05DD \u05DE\u05D7\u05D9\u05E8 \u05DC\u05E4\u05E0\u05D9 \u05E9\u05E2\u05D5\u05DC\u05D9\u05DD
- **\u05D0\u05D5\u05E4\u05E0\u05D5\u05E2\u05D9\u05DD**: \u05D4\u05D3\u05E8\u05DA \u05D4\u05DB\u05D9 \u05D7\u05D5\u05E4\u05E9\u05D9\u05EA -- \u05D0\u05D1\u05DC \u05D7\u05D5\u05D1\u05D4 \u05E8\u05D9\u05E9\u05D9\u05D5\u05DF \u05D1\u05D9\u05E0\u05DC\u05D0\u05D5\u05DE\u05D9 \u05D5\u05D1\u05D9\u05D8\u05D5\u05D7
- **\u05D8\u05D9\u05D5\u05DC \u05E9\u05D8\u05D7 \u05E4\u05E8\u05D8\u05D9**: \u05D4\u05D3\u05E8\u05DA \u05D4\u05DB\u05D9 \u05D1\u05D8\u05D5\u05D7\u05D4 \u05D5\u05DE\u05D4\u05E0\u05D4 \u05DC\u05D4\u05DB\u05D9\u05E8 \u05D0\u05D6\u05D5\u05E8\u05D9\u05DD \u05DE\u05E8\u05D5\u05D7\u05E7\u05D9\u05DD (\u05D1\u05D3\u05D9\u05D5\u05E7 \u05DE\u05D4 \u05E9\u05D0\u05E0\u05D7\u05E0\u05D5 \u05E2\u05D5\u05E9\u05D9\u05DD \u05D1-WIRO 4x4)

### \u05E0\u05D9\u05D5\u05D5\u05D8

- **Google Maps**: \u05DE\u05E6\u05D5\u05D9\u05DF \u05D1\u05E2\u05E8\u05D9\u05DD
- **Maps.me**: \u05E2\u05D3\u05D9\u05E3 \u05DC\u05E9\u05D1\u05D9\u05DC\u05D9\u05DD \u05DB\u05E4\u05E8\u05D9\u05D9\u05DD \u05D5\u05D0\u05D6\u05D5\u05E8\u05D9\u05DD \u05D1\u05DC\u05D9 \u05E7\u05DC\u05D9\u05D8\u05D4
- **\u05E1\u05D9\u05DD \u05DE\u05E7\u05D5\u05DE\u05D9**: \u05E7\u05D5\u05E0\u05D9\u05DD \u05D9\u05E9\u05E8 \u05D1\u05E0\u05D7\u05D9\u05EA\u05D4, \u05D1\u05E9\u05D3\u05D4 \u05D4\u05EA\u05E2\u05D5\u05E4\u05D4
- **\u05D7\u05D1\u05D9\u05DC\u05EA \u05D3\u05D0\u05D8\u05D4**: \u05E2\u05D5\u05DC\u05D4 \u05DB\u05DE\u05E2\u05D8 \u05DB\u05DC\u05D5\u05DD \u05D5\u05DE\u05E9\u05E0\u05D4 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D9\u05DD

## \u05D4\u05E7\u05D4\u05D9\u05DC\u05D4 \u05D4\u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05EA -- \u05D0\u05EA\u05DD \u05DC\u05D0 \u05DC\u05D1\u05D3

### \u05D0\u05D9\u05E4\u05D4 \u05E4\u05D5\u05D2\u05E9\u05D9\u05DD \u05D0\u05EA \u05D4\u05D7\u05D1\u05E8'\u05D4

- **\u05D1\u05EA\u05D9 \u05D7\u05D1"\u05D3**: \u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05D4\u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05DD \u05D1\u05DB\u05DC \u05E2\u05D9\u05E8 \u05D2\u05D3\u05D5\u05DC\u05D4. \u05D0\u05E8\u05D5\u05D7\u05D5\u05EA, \u05D0\u05D5\u05D5\u05D9\u05E8\u05D4, \u05D4\u05E8\u05D2\u05E9\u05EA \u05D1\u05D9\u05EA
- **\u05DE\u05E1\u05E2\u05D3\u05D5\u05EA \u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05D5\u05EA**: \u05DB\u05DF, \u05D2\u05DD \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05D9\u05E9 \u05E9\u05E7\u05E9\u05D5\u05E7\u05D4 \u05D5\u05D7\u05D5\u05DE\u05D5\u05E1
- **\u05D4\u05D5\u05E1\u05D8\u05DC\u05D9\u05DD**: \u05D1\u05D0\u05D6\u05D5\u05E8\u05D9\u05DD \u05DB\u05DE\u05D5 \u05E7\u05D0\u05D5 \u05E1\u05D0\u05DF \u05E8\u05D5\u05D3, \u05D5\u05D5\u05D0\u05E0\u05D2 \u05D5\u05D9\u05D9\u05E0\u05D2, \u05E4\u05D0\u05D9 -- \u05D7\u05E6\u05D9 \u05DE\u05D4\u05D0\u05E0\u05E9\u05D9\u05DD \u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05DD
- **\u05E7\u05D1\u05D5\u05E6\u05D5\u05EA \u05E4\u05D9\u05D9\u05E1\u05D1\u05D5\u05E7**: "\u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05DD \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3", "\u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05DD \u05D1\u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DD" -- \u05E2\u05D3\u05DB\u05D5\u05E0\u05D9\u05DD, \u05D8\u05D9\u05E4\u05D9\u05DD, \u05E9\u05D5\u05EA\u05E4\u05D9\u05DD \u05DC\u05D8\u05D9\u05D5\u05DC

### \u05E9\u05D5\u05DE\u05E8\u05D9\u05DD \u05E9\u05D1\u05EA?

- **\u05D7\u05D1"\u05D3**: \u05D4\u05DB\u05EA\u05D5\u05D1\u05EA \u05E9\u05DC\u05DB\u05DD. \u05D0\u05E8\u05D5\u05D7\u05D5\u05EA \u05E9\u05D1\u05EA \u05E7\u05D4\u05D9\u05DC\u05EA\u05D9\u05D5\u05EA, \u05EA\u05E4\u05D9\u05DC\u05D5\u05EA, \u05D0\u05D5\u05D5\u05D9\u05E8\u05D4 \u05D7\u05DE\u05D4
- **\u05D4\u05D6\u05DE\u05D9\u05E0\u05D5 \u05DE\u05E8\u05D0\u05E9**: \u05D0\u05E8\u05D5\u05D7\u05D5\u05EA \u05E9\u05D1\u05EA \u05E0\u05D2\u05DE\u05E8\u05D5\u05EA \u05DE\u05D4\u05E8, \u05D1\u05DE\u05D9\u05D5\u05D7\u05D3 \u05D1\u05E2\u05D5\u05E0\u05D5\u05EA \u05D4\u05E9\u05D9\u05D0
- **\u05EA\u05D6\u05DE\u05E0\u05D5 \u05D0\u05EA \u05D4\u05D8\u05D9\u05D5\u05DC**: \u05D1-WIRO 4x4 \u05D0\u05E0\u05D7\u05E0\u05D5 \u05D9\u05D5\u05D3\u05E2\u05D9\u05DD \u05DC\u05EA\u05DB\u05E0\u05DF \u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E9\u05DE\u05E1\u05EA\u05D3\u05E8\u05D9\u05DD \u05E2\u05DD \u05E9\u05D1\u05EA
- **\u05E9\u05DE\u05E8\u05D5 \u05D8\u05DC\u05E4\u05D5\u05E0\u05D9\u05DD**: \u05E9\u05DC \u05D7\u05D1"\u05D3 \u05D5\u05E9\u05DC \u05D4\u05E7\u05D4\u05D9\u05DC\u05D4 \u05D4\u05D9\u05D4\u05D5\u05D3\u05D9\u05EA \u05D4\u05DE\u05E7\u05D5\u05DE\u05D9\u05EA, \u05DC\u05DE\u05E7\u05E8\u05D4 \u05D4\u05E6\u05D5\u05E8\u05DA

## \u05DB\u05E1\u05E3 -- \u05D0\u05D9\u05E4\u05D4 \u05D7\u05D5\u05E1\u05DB\u05D9\u05DD \u05D5\u05E2\u05DC \u05DE\u05D4 \u05DE\u05E9\u05E7\u05D9\u05E2\u05D9\u05DD

### \u05D0\u05D9\u05DA \u05E9\u05D5\u05E8\u05D3\u05D9\u05DD \u05D1\u05EA\u05E7\u05E6\u05D9\u05D1

- **\u05DC\u05D9\u05E0\u05D4**: \u05DE\u05EA\u05DE\u05E7\u05D7\u05D9\u05DD, \u05D1\u05DE\u05D9\u05D5\u05D7\u05D3 \u05DC\u05E9\u05D4\u05D9\u05D9\u05D4 \u05E9\u05DC \u05DB\u05DE\u05D4 \u05DC\u05D9\u05DC\u05D5\u05EA. \u05D4\u05E0\u05D7\u05D5\u05EA \u05E0\u05D9\u05DB\u05E8\u05D5\u05EA
- **\u05D0\u05D5\u05DB\u05DC**: \u05E4\u05D0\u05D3 \u05EA\u05D0\u05D9 \u05DE\u05E7\u05D5\u05DE\u05D9 -- \u05D0\u05D5\u05DB\u05DC \u05E8\u05D7\u05D5\u05D1 \u05D6\u05D4 \u05D4\u05D3\u05D1\u05E8 \u05D4\u05DB\u05D9 \u05D8\u05E2\u05D9\u05DD \u05D5\u05D4\u05DB\u05D9 \u05D6\u05D5\u05DC
- **\u05EA\u05D7\u05D1\u05D5\u05E8\u05D4**: \u05E9\u05D9\u05EA\u05D5\u05E3 \u05DE\u05D5\u05E0\u05D9\u05D5\u05EA (Grab), \u05D0\u05D5\u05D8\u05D5\u05D1\u05D5\u05E1\u05D9\u05DD \u05DE\u05D5\u05E7\u05D3\u05DE\u05D9\u05DD
- **\u05D0\u05D8\u05E8\u05E7\u05E6\u05D9\u05D5\u05EA**: \u05D4\u05D6\u05DE\u05D9\u05E0\u05D5 \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA \u05DE\u05D4\u05E1\u05E4\u05E7, \u05DC\u05D0 \u05D3\u05E8\u05DA \u05D4\u05DE\u05DC\u05D5\u05DF -- \u05D4\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF \u05D9\u05DB\u05D5\u05DC \u05DC\u05D4\u05D9\u05D5\u05EA 30-50%
- **\u05DE\u05D9\u05E7\u05D5\u05D7**: \u05D7\u05D5\u05D1\u05D4 \u05D1\u05E9\u05D5\u05D5\u05E7\u05D9\u05DD. \u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05DE\u05D7\u05E6\u05D9 \u05DE\u05D4\u05DE\u05D7\u05D9\u05E8 \u05D5\u05DE\u05E9\u05DD \u05E2\u05D5\u05DC\u05D9\u05DD \u05DC\u05D0\u05D8

### \u05E2\u05DC \u05DE\u05D4 \u05E9\u05D5\u05D5\u05D4 \u05DC\u05E4\u05D6\u05E8

- **\u05D8\u05D9\u05D5\u05DC \u05E9\u05D8\u05D7 \u05D0\u05D9\u05DB\u05D5\u05EA\u05D9**: \u05D1\u05D8\u05D9\u05D7\u05D5\u05EA \u05D6\u05D4 \u05DC\u05D0 \u05DE\u05E9\u05D4\u05D5 \u05E9\u05D7\u05D5\u05E1\u05DB\u05D9\u05DD \u05E2\u05DC\u05D9\u05D5. \u05E2\u05DD WIRO 4x4 \u05D0\u05EA\u05DD \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05DE\u05D3\u05E8\u05D9\u05DB\u05D9\u05DD \u05DE\u05E0\u05D5\u05E1\u05D9\u05DD \u05D5\u05E8\u05DB\u05D1\u05D9\u05DD \u05DE\u05D8\u05D5\u05E4\u05D7\u05D9\u05DD
- **\u05DC\u05D9\u05E0\u05D4 \u05D8\u05D5\u05D1\u05D4**: \u05D0\u05D7\u05E8\u05D9 \u05D9\u05D5\u05DD \u05D8\u05D9\u05D5\u05DC \u05D0\u05EA\u05DD \u05E8\u05D5\u05E6\u05D9\u05DD \u05DE\u05E7\u05DC\u05D7\u05EA \u05D7\u05DE\u05D4 \u05D5\u05DE\u05D9\u05D8\u05D4 \u05E0\u05D5\u05D7\u05D4
- **\u05D1\u05D9\u05D8\u05D5\u05D7**: \u05DB\u05D1\u05E8 \u05D0\u05DE\u05E8\u05E0\u05D5 -- \u05DC\u05D0 \u05DE\u05D3\u05DC\u05D2\u05D9\u05DD \u05E2\u05DC \u05D6\u05D4. \u05DC\u05E2\u05D5\u05DC\u05DD
- **\u05D7\u05D5\u05D5\u05D9\u05D5\u05EA \u05DE\u05E7\u05D5\u05E8\u05D9\u05D5\u05EA**: \u05E9\u05D9\u05E2\u05D5\u05E8 \u05D1\u05D9\u05E9\u05D5\u05DC \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3\u05D9, \u05D8\u05D9\u05D5\u05DC \u05DC\u05DB\u05E4\u05E8\u05D9 \u05D4\u05E8\u05D9\u05DD, \u05D9\u05E8\u05D9\u05D3\u05D4 \u05D1\u05E8\u05E4\u05D8\u05D9\u05E0\u05D2

## \u05DC\u05D4\u05D9\u05E9\u05D0\u05E8 \u05DE\u05D7\u05D5\u05D1\u05E8\u05D9\u05DD

### \u05E7\u05D9\u05E9\u05D5\u05E8\u05D9\u05D5\u05EA

- **\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4**: \u05DB\u05DC\u05D9 \u05D4\u05EA\u05E7\u05E9\u05D5\u05E8\u05EA \u05DE\u05E1\u05E4\u05E8 1 \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3 -- \u05DC\u05DB\u05D5\u05DC\u05DD
- **\u05E1\u05D9\u05DD \u05DE\u05E7\u05D5\u05DE\u05D9**: AIS (\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3), Unitel (\u05DC\u05D0\u05D5\u05E1), Viettel (\u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DD) -- \u05D6\u05D5\u05DC, \u05E4\u05E9\u05D5\u05D8, \u05E2\u05D5\u05D1\u05D3
- **WiFi**: \u05DB\u05DE\u05E2\u05D8 \u05D1\u05DB\u05DC \u05DE\u05E7\u05D5\u05DD \u05DC\u05D9\u05E0\u05D4, \u05D1\u05EA\u05D9 \u05E7\u05E4\u05D4 \u05D5\u05DE\u05E1\u05E2\u05D3\u05D5\u05EA
- **VPN**: \u05E9\u05D5\u05D5\u05D4 \u05DC\u05D4\u05EA\u05E7\u05D9\u05DF, \u05D1\u05E2\u05D9\u05E7\u05E8 \u05D1\u05D5\u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DD

### \u05DC\u05D4\u05EA\u05E7\u05E9\u05E8 \u05D4\u05D1\u05D9\u05EA\u05D4

- **\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4**: \u05E9\u05D9\u05D7\u05D5\u05EA \u05D1\u05D7\u05D9\u05E0\u05DD \u05E2\u05DD WiFi -- \u05D0\u05DE\u05D0 \u05EA\u05E9\u05DE\u05D7
- **\u05E1\u05D9\u05DD \u05DE\u05E7\u05D5\u05DE\u05D9**: \u05E9\u05D9\u05D7\u05D5\u05EA \u05D1\u05D9\u05E0\u05DC\u05D0\u05D5\u05DE\u05D9\u05D5\u05EA \u05D1\u05D6\u05D5\u05DC
- **\u05D4\u05E4\u05E8\u05E9\u05D9 \u05E9\u05E2\u05D5\u05EA**: \u05D9\u05E9\u05E8\u05D0\u05DC 5 \u05E9\u05E2\u05D5\u05EA \u05DE\u05D0\u05D7\u05D5\u05E8 \u05D1\u05D7\u05D5\u05E8\u05E3, 4 \u05D1\u05E7\u05D9\u05E5

## \u05DE\u05EA\u05D9 \u05D4\u05DB\u05D9 \u05D8\u05D5\u05D1 \u05DC\u05D1\u05D5\u05D0

### \u05E2\u05D5\u05E0\u05D5\u05EA

- **\u05E0\u05D5\u05D1\u05DE\u05D1\u05E8-\u05E4\u05D1\u05E8\u05D5\u05D0\u05E8**: \u05D4\u05E2\u05D5\u05E0\u05D4 \u05D4\u05DB\u05D9 \u05D8\u05D5\u05D1\u05D4. \u05DE\u05D6\u05D2 \u05D0\u05D5\u05D5\u05D9\u05E8 \u05E0\u05E2\u05D9\u05DD, \u05D9\u05D1\u05E9 \u05D5\u05E7\u05E8\u05D9\u05E8 \u05D9\u05D7\u05E1\u05D9\u05EA. \u05D6\u05D5 \u05D2\u05DD \u05E2\u05D5\u05E0\u05EA \u05D4\u05E9\u05D9\u05D0 -- \u05D9\u05D5\u05EA\u05E8 \u05EA\u05D9\u05D9\u05E8\u05D9\u05DD \u05D5\u05DE\u05D7\u05D9\u05E8\u05D9\u05DD \u05D2\u05D1\u05D5\u05D4\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8
- **\u05DE\u05E8\u05E5-\u05DE\u05D0\u05D9**: \u05D7\u05DD. \u05DE\u05DE\u05E9 \u05D7\u05DD. \u05D0\u05D1\u05DC \u05E4\u05D7\u05D5\u05EA \u05EA\u05D9\u05D9\u05E8\u05D9\u05DD, \u05DE\u05D7\u05D9\u05E8\u05D9\u05DD \u05E0\u05DE\u05D5\u05DB\u05D9\u05DD, \u05D5\u05D9\u05E9 \u05D1\u05D6\u05D4 \u05D0\u05EA \u05D4\u05E7\u05E1\u05DD \u05E9\u05DC\u05D5
- **\u05D9\u05D5\u05E0\u05D9-\u05D0\u05D5\u05E7\u05D8\u05D5\u05D1\u05E8**: \u05E2\u05D5\u05E0\u05EA \u05D4\u05D2\u05E9\u05DE\u05D9\u05DD. \u05D4\u05E0\u05D5\u05E4\u05D9\u05DD \u05D4\u05DB\u05D9 \u05D9\u05E8\u05D5\u05E7\u05D9\u05DD, \u05DE\u05D7\u05D9\u05E8\u05D9\u05DD \u05D4\u05DB\u05D9 \u05E0\u05DE\u05D5\u05DB\u05D9\u05DD, \u05D0\u05D1\u05DC \u05D2\u05E9\u05DD \u05DB\u05DE\u05E2\u05D8 \u05DB\u05DC \u05D9\u05D5\u05DD

### \u05DE\u05D4 \u05DC\u05D0\u05E8\u05D5\u05D6

- **\u05D1\u05D2\u05D3\u05D9\u05DD \u05E7\u05DC\u05D9\u05DD \u05D5\u05E0\u05D5\u05E9\u05DE\u05D9\u05DD**: \u05DB\u05D5\u05EA\u05E0\u05D4, \u05E4\u05E9\u05EA\u05DF -- \u05D4\u05D2\u05D5\u05E3 \u05D9\u05D5\u05D3\u05D4 \u05DC\u05DB\u05DD
- **\u05DE\u05E2\u05D9\u05DC \u05D2\u05E9\u05DD \u05D3\u05E7**: \u05D7\u05D5\u05D1\u05D4 \u05DB\u05DC \u05D4\u05E9\u05E0\u05D4, \u05D2\u05DD \u05D1\u05E2\u05D5\u05E0\u05D4 \u05D4\u05D9\u05D1\u05E9\u05D4
- **\u05E0\u05E2\u05DC\u05D9 \u05D4\u05DC\u05D9\u05DB\u05D4 \u05E0\u05D5\u05D7\u05D5\u05EA**: \u05DC\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05D5\u05DC\u05D8\u05E8\u05E7\u05D9\u05DD
- **\u05D7\u05D5\u05DC\u05E6\u05D4 \u05E2\u05DD \u05E9\u05E8\u05D5\u05D5\u05DC\u05D9\u05DD \u05D5\u05DE\u05DB\u05E0\u05E1\u05D9\u05D9\u05DD \u05D0\u05E8\u05D5\u05DB\u05D9\u05DD**: \u05DC\u05DE\u05E7\u05D3\u05E9\u05D9\u05DD
- **\u05D1\u05D2\u05D3 \u05D9\u05DD**: \u05DC\u05DE\u05E4\u05DC\u05D9\u05DD, \u05E0\u05D4\u05E8\u05D5\u05EA, \u05D1\u05E8\u05D9\u05DB\u05D5\u05EA -- \u05D4\u05DD \u05D1\u05DB\u05DC \u05DE\u05E7\u05D5\u05DD

## \u05E2\u05E9\u05D4 \u05D5\u05D0\u05DC \u05EA\u05E2\u05E9\u05D4

### \u05DB\u05DF

- \u05DB\u05D1\u05D3\u05D5 \u05D0\u05EA \u05D4\u05EA\u05E8\u05D1\u05D5\u05EA \u05D4\u05DE\u05E7\u05D5\u05DE\u05D9\u05EA -- \u05D0\u05EA\u05DD \u05D0\u05D5\u05E8\u05D7\u05D9\u05DD \u05E4\u05D4
- \u05E0\u05E1\u05D5 \u05DB\u05DC \u05DE\u05D4 \u05E9\u05DE\u05E6\u05D9\u05E2\u05D9\u05DD \u05DC\u05DB\u05DD (\u05D7\u05D5\u05E5 \u05DE\u05E2\u05E7\u05E8\u05D1\u05D9\u05DD \u05DE\u05D8\u05D5\u05D2\u05E0\u05D9\u05DD, \u05E9\u05D6\u05D4 \u05E2\u05E0\u05D9\u05D9\u05DF \u05D0\u05D9\u05E9\u05D9)
- \u05DC\u05DE\u05D3\u05D5 "\u05E7\u05D5\u05E4 \u05E7\u05D5\u05DF \u05E7\u05E8\u05D0\u05E4/\u05E7\u05D4" (\u05EA\u05D5\u05D3\u05D4 \u05D1\u05EA\u05D0\u05D9\u05EA) -- \u05D6\u05D4 \u05E4\u05D5\u05EA\u05D7 \u05DC\u05D1\u05D1\u05D5\u05EA
- \u05E7\u05E0\u05D5 \u05DE\u05D0\u05D5\u05DE\u05E0\u05D9\u05DD \u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD, \u05DC\u05D0 \u05DE\u05D7\u05E0\u05D5\u05D9\u05D5\u05EA \u05EA\u05D9\u05D9\u05E8\u05D9\u05DD
- \u05E6\u05DC\u05DE\u05D5 \u05D1\u05DB\u05D1\u05D5\u05D3 \u05D5\u05D1\u05D4\u05E1\u05DB\u05DE\u05D4

### \u05DC\u05D0

- \u05D0\u05DC \u05EA\u05D1\u05D6\u05D5 \u05D0\u05EA \u05D4\u05D3\u05EA \u05D0\u05D5 \u05D0\u05EA \u05D4\u05DE\u05DC\u05DA -- \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3 \u05D6\u05D4 \u05E2\u05D1\u05D9\u05E8\u05D4 \u05E4\u05DC\u05D9\u05DC\u05D9\u05EA, \u05D1\u05E8\u05E6\u05D9\u05E0\u05D5\u05EA
- \u05D0\u05DC \u05EA\u05DC\u05D8\u05E4\u05D5 \u05D9\u05DC\u05D3\u05D9\u05DD (\u05D0\u05D5 \u05DE\u05D1\u05D5\u05D2\u05E8\u05D9\u05DD) \u05E2\u05DC \u05D4\u05E8\u05D0\u05E9
- \u05D0\u05DC \u05EA\u05E6\u05D1\u05D9\u05E2\u05D5 \u05E2\u05DD \u05D4\u05E8\u05D2\u05DC\u05D9\u05D9\u05DD \u05DC\u05DB\u05D9\u05D5\u05D5\u05DF \u05D0\u05E0\u05E9\u05D9\u05DD, \u05E4\u05E1\u05DC\u05D9 \u05D1\u05D5\u05D3\u05D4\u05D4 \u05D0\u05D5 \u05DE\u05E7\u05D3\u05E9\u05D9\u05DD
- \u05D0\u05DC \u05EA\u05E6\u05E2\u05E7\u05D5 \u05D5\u05D0\u05DC \u05EA\u05EA\u05E0\u05D4\u05D2\u05D5 \u05D0\u05D2\u05E8\u05E1\u05D9\u05D1\u05D9\u05EA -- \u05E4\u05D4 \u05DE\u05E2\u05E8\u05D9\u05DB\u05D9\u05DD \u05E8\u05D5\u05D2\u05E2 \u05D5\u05E9\u05DC\u05D5\u05D5\u05D4
- \u05D0\u05DC \u05EA\u05E6\u05E4\u05D5 \u05E9\u05DB\u05D5\u05DC\u05DD \u05D9\u05D3\u05D1\u05E8\u05D5 \u05E2\u05D1\u05E8\u05D9\u05EA -- \u05D2\u05DD \u05D0\u05DD \u05D4\u05E8\u05D1\u05D4 \u05DE\u05D4\u05DD \u05DB\u05DF

## \u05D8\u05DC\u05E4\u05D5\u05E0\u05D9\u05DD \u05D7\u05E9\u05D5\u05D1\u05D9\u05DD

- **\u05E9\u05D2\u05E8\u05D9\u05E8\u05D5\u05EA \u05D9\u05E9\u05E8\u05D0\u05DC \u05D1\u05D1\u05E0\u05D2\u05E7\u05D5\u05E7**: +66-2-204-9200
- **\u05DE\u05E9\u05D8\u05E8\u05EA \u05EA\u05D9\u05D9\u05E8\u05D5\u05EA (\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3)**: 1155
- **\u05D7\u05D9\u05E8\u05D5\u05DD WIRO 4x4**: +66-81-640-1397
- **\u05D7\u05D1"\u05D3 \u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9**: [\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4]

## \u05E1\u05D9\u05DB\u05D5\u05DD

\u05D3\u05E8\u05D5\u05DD \u05DE\u05D6\u05E8\u05D7 \u05D0\u05E1\u05D9\u05D4 \u05D4\u05D9\u05D0 \u05D7\u05D5\u05D5\u05D9\u05D4 \u05E9\u05DB\u05DC \u05D9\u05E9\u05E8\u05D0\u05DC\u05D9 \u05E6\u05E8\u05D9\u05DA \u05DC\u05D7\u05D5\u05D5\u05EA -- \u05D1\u05D9\u05DF \u05D0\u05DD \u05D1\u05D8\u05D9\u05D5\u05DC \u05D4\u05D2\u05D3\u05D5\u05DC \u05D0\u05D7\u05E8\u05D9 \u05D4\u05E6\u05D1\u05D0, \u05D7\u05D5\u05E4\u05E9\u05EA \u05D6\u05D5\u05D2\u05D5\u05EA, \u05D0\u05D5 \u05D4\u05E8\u05E4\u05EA\u05E7\u05D4 \u05DE\u05E9\u05E4\u05D7\u05EA\u05D9\u05EA. \u05E2\u05DD \u05D4\u05D4\u05DB\u05E0\u05D4 \u05D4\u05E0\u05DB\u05D5\u05E0\u05D4 \u05D5\u05E7\u05E6\u05EA \u05E8\u05D2\u05D9\u05E9\u05D5\u05EA \u05EA\u05E8\u05D1\u05D5\u05EA\u05D9\u05EA, \u05D4\u05D8\u05D9\u05D5\u05DC \u05D4\u05D6\u05D4 \u05D9\u05DC\u05D5\u05D5\u05D4 \u05D0\u05EA\u05DB\u05DD \u05E2\u05D3 \u05E1\u05D5\u05E3 \u05D4\u05D7\u05D9\u05D9\u05DD. \u05D5\u05D0\u05E0\u05D7\u05E0\u05D5 \u05D1-WIRO 4x4 \u05DB\u05D0\u05DF \u05DB\u05D3\u05D9 \u05DC\u05D5\u05D5\u05D3\u05D0 \u05E9\u05D7\u05DC\u05E7 \u05D8\u05D9\u05D5\u05DC\u05D9 \u05D4\u05E9\u05D8\u05D7 \u05D9\u05D4\u05D9\u05D4 \u05D4\u05DB\u05D9 \u05D1\u05D8\u05D5\u05D7, \u05D4\u05DB\u05D9 \u05DB\u05E9\u05E8 \u05D5\u05D4\u05DB\u05D9 \u05DE\u05E8\u05D2\u05E9 \u05E9\u05D0\u05E4\u05E9\u05E8.

**\u05DE\u05D5\u05DB\u05E0\u05D9\u05DD?** \u05E9\u05DC\u05D7\u05D5 \u05DC\u05E0\u05D5 \u05D4\u05D5\u05D3\u05E2\u05D4 \u05D5\u05D1\u05D5\u05D0\u05D5 \u05E0\u05EA\u05DB\u05E0\u05DF \u05D0\u05EA \u05D4\u05D8\u05D9\u05D5\u05DC \u05D4\u05DE\u05D5\u05E9\u05DC\u05DD \u05E9\u05DC\u05DB\u05DD!`
      )
    },
    "cultural-etiquette": {
      title: t2(
        "Cultural Etiquette Guide for Indochina",
        "\u05D0\u05D9\u05DA \u05DC\u05D4\u05EA\u05E0\u05D4\u05D2 \u05D1\u05D0\u05D9\u05E0\u05D3\u05D5\u05E1\u05D9\u05DF -- \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05D4\u05EA\u05E8\u05D1\u05D5\u05EA\u05D9"
      ),
      date: t2("December 7, 2024", "7 \u05D3\u05E6\u05DE\u05D1\u05E8 2024"),
      readTime: t2("7 min read", "7 \u05D3\u05E7\u05D5\u05EA \u05E7\u05E8\u05D9\u05D0\u05D4"),
      image: "/images/optimized/hilltribe_girl_craft_market-md.webp",
      content: t2(
        `# Cultural Etiquette Guide for Thailand, Laos & Vietnam

Understanding and respecting local customs is essential for meaningful travel experiences. Here's your guide to cultural etiquette in Indochina.

## General Principles

### The Concept of "Face"

- **Saving Face**: Never embarrass someone publicly
- **Losing Face**: Avoid confrontation and raised voices
- **Giving Face**: Show respect, especially to elders
- **Smiling**: The universal solution to awkward situations

### Hierarchy and Respect

- **Age**: Elders are highly respected
- **Status**: Show deference to monks, officials, and teachers
- **Royalty**: Never disrespect the monarchy (especially in Thailand)
- **Authority**: Police and officials should be treated with respect

## Religious Etiquette

### Buddhist Temples

**Dress Code**:
- Cover shoulders and knees
- Remove shoes before entering
- Wear modest, respectful clothing
- Avoid tight or revealing clothes

**Behavior**:
- Speak quietly
- Don't point feet at Buddha images
- Don't touch religious artifacts
- Ask before taking photos
- Don't climb on structures

### Monks

**Important Rules**:
- Women: Never touch monks or hand items directly
- Men: Can interact more freely but still show respect
- Don't sit higher than monks
- Give up your seat on public transport
- Step aside when monks pass

## Social Interactions

### Greetings

**Thailand (Wai)**:
- Press palms together at chest level
- Slight bow of the head
- Higher hands = more respect
- Return wais from equals, not children or service staff

**Laos (Nop)**:
- Similar to Thai wai
- More casual in rural areas
- Smile is always appropriate

**Vietnam (Handshake)**:
- Handshakes are common
- Use both hands for extra respect
- Slight bow shows respect

### Physical Contact

**Do's**:
- Handshakes are generally okay
- Pat on the back (same gender)
- Hold hands (friends, same gender)

**Don'ts**:
- Don't touch people's heads (most sacred part)
- Don't point feet at people (lowest, dirtiest part)
- Minimal public affection between couples
- Don't hug unless you're close friends

## Dining Etiquette

### General Rules

- Wait for elder/host to start eating
- Use spoon and fork (not fork to mouth in Thailand)
- Chopsticks in Vietnam and some Lao dishes
- Don't stick chopsticks upright in rice (funeral symbol)
- Try everything offered
- Leave a little food (shows you're satisfied)

### Drinking

- Toast before drinking
- Hold glass with both hands when receiving
- Don't refuse the first drink
- Pace yourself - refills are constant
- "Chok dee" (Thailand), "Chuc suc khoe" (Vietnam)

## Home Visits

### Entering Homes

- **Always** remove shoes
- Bring a small gift
- Greet elders first
- Sit where directed
- Don't step over people

### Gift Giving

**Good Gifts**:
- Fruit baskets
- Sweets/snacks from your country
- Small souvenirs from Israel
- Quality tea or coffee

**Avoid**:
- Alcohol (unless you know they drink)
- Expensive gifts (creates obligation)
- Sharp objects (knives, scissors)
- Clocks (symbol of death in Vietnam)

## Market and Shopping

### Bargaining

- Expected at markets, not in shops with prices
- Start at 50-60% of asking price
- Stay friendly and smile
- Walk away if price is too high (they'll often call you back)
- Don't bargain if you won't buy

### Vendors

- Be patient and polite
- Don't touch items roughly
- Ask before taking photos of products
- Support local artisans
- Small purchases help build relationships

## Photography

### Do's

- Ask permission before photographing people
- Especially important with monks and hill tribes
- Offer to show them the photo
- Respect "no photography" signs
- Share photos if you promised

### Don'ts

- Don't photograph military installations
- Avoid photos of poverty without permission
- Don't photograph people bathing or in private moments
- Be sensitive in villages and sacred sites

## Hill Tribe Visits

### Respectful Behavior

- Hire local guides who know the community
- Ask permission before entering villages
- Don't treat people like zoo animals
- Buy crafts directly from artisans
- Don't give candy to children (creates begging)
- Respect private spaces

### Cultural Sensitivity

- Understand that tribes have different customs
- Some areas are off-limits to outsiders
- Don't touch sacred objects or totems
- Dress modestly
- Learn about their culture beforehand

## Communication Style

### Verbal

- Speak softly and calmly
- Avoid direct confrontation
- Use indirect language for criticism
- "Maybe" often means "no"
- Silence is okay, don't fill it

### Non-Verbal

- Smile frequently
- Nod to show understanding
- Avoid intense eye contact (can be aggressive)
- Pointing with full hand, not finger
- Beckoning with palm down, not up

## Country-Specific Notes

### Thailand

- **Monarchy**: Never criticize the royal family
- **Head**: Most sacred, never touch
- **Feet**: Never point at people or Buddha
- **Left Hand**: Use right hand for giving/receiving

### Laos

- **Relaxed**: More casual than Thailand
- **Baci Ceremony**: If invited, participate respectfully
- **Slow Pace**: Don't rush people
- **Communist History**: Be sensitive about politics

### Vietnam

- **War History**: Be respectful, don't joke
- **Nationalism**: Vietnamese are proud of their country
- **Directness**: Slightly more direct than Thailand/Laos
- **Motorbikes**: Watch out! They're everywhere

## Common Mistakes to Avoid

1. **Losing Your Temper**: Never works, always backfires
2. **Disrespecting Religion**: Serious offense
3. **Public Displays of Affection**: Keep it minimal
4. **Pointing Feet**: At people, Buddha, or sacred objects
5. **Touching Heads**: Even children (ask parents first)
6. **Ignoring Dress Codes**: At temples and formal places
7. **Being Loud**: Especially in public spaces
8. **Refusing Food**: Try to accept and taste
9. **Not Removing Shoes**: When required
10. **Disrespecting Elders**: Always show deference

## When in Doubt

- **Observe**: Watch what locals do
- **Ask**: Your guide or hotel staff
- **Apologize**: If you make a mistake
- **Smile**: It solves most problems
- **Be Humble**: Admit you're learning

## WIRO 4x4 Cultural Guidance

All our tours include cultural briefings:
- Pre-tour orientation on local customs
- Guidance during village visits
- Translation and cultural interpretation
- Appropriate behavior modeling
- Respectful interaction facilitation

## Conclusion

Cultural sensitivity isn't about being perfect - it's about showing respect and willingness to learn. Locals appreciate when visitors make an effort to understand their customs. With these guidelines and WIRO 4x4's experienced guides, you'll navigate Indochina's rich cultural landscape with confidence and respect.

**Questions about cultural etiquette?** Contact us for personalized guidance for your tour.`,
        `# \u05DE\u05D3\u05E8\u05D9\u05DA \u05D4\u05EA\u05E0\u05D4\u05D2\u05D5\u05EA \u05EA\u05E8\u05D1\u05D5\u05EA\u05D9 \u05DC\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3, \u05DC\u05D0\u05D5\u05E1 \u05D5\u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DD

\u05D1\u05D5\u05D0\u05D5 \u05E0\u05D2\u05D9\u05D3 \u05D0\u05EA \u05D6\u05D4 \u05D9\u05E9\u05E8: \u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05DD \u05D9\u05D3\u05D5\u05E2\u05D9\u05DD \u05D1\u05E2\u05D5\u05DC\u05DD \u05DB\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05E8\u05D5\u05E2\u05E9\u05D9\u05DD \u05D5\u05D0\u05E1\u05E8\u05D8\u05D9\u05D1\u05D9\u05D9\u05DD. \u05D1\u05D0\u05D9\u05E0\u05D3\u05D5\u05E1\u05D9\u05DF, \u05D4\u05D2\u05D9\u05E9\u05D4 \u05D4\u05D6\u05D5 \u05E4\u05E9\u05D5\u05D8 \u05DC\u05D0 \u05E2\u05D5\u05D1\u05D3\u05EA. \u05D4\u05DE\u05E0\u05D8\u05DC\u05D9\u05D5\u05EA \u05E4\u05D4 \u05D4\u05E4\u05D5\u05DB\u05D4 \u05DC\u05D7\u05DC\u05D5\u05D8\u05D9\u05DF -- \u05E9\u05E7\u05D8, \u05D7\u05D9\u05D5\u05DA, \u05DB\u05D1\u05D5\u05D3. \u05DE\u05D9 \u05E9\u05DE\u05D1\u05D9\u05DF \u05D0\u05EA \u05D4\u05E7\u05D5\u05D3 \u05D4\u05EA\u05E8\u05D1\u05D5\u05EA\u05D9 \u05DE\u05E7\u05D1\u05DC \u05D7\u05D5\u05D5\u05D9\u05D4 \u05D0\u05D7\u05E8\u05EA \u05DC\u05D2\u05DE\u05E8\u05D9. \u05D4\u05E0\u05D4 \u05DB\u05DC \u05DE\u05D4 \u05E9\u05E6\u05E8\u05D9\u05DA \u05DC\u05D3\u05E2\u05EA.

## \u05D4\u05DB\u05DC\u05DC \u05D4\u05DB\u05D9 \u05D7\u05E9\u05D5\u05D1: "\u05E9\u05DE\u05D9\u05E8\u05EA \u05E4\u05E0\u05D9\u05DD"

### \u05DE\u05D4 \u05D6\u05D4 \u05D0\u05D5\u05DE\u05E8 \u05D1\u05E4\u05D5\u05E2\u05DC

- **\u05DC\u05D0 \u05DE\u05D1\u05D9\u05DB\u05D9\u05DD \u05D0\u05E3 \u05D0\u05D7\u05D3 \u05D1\u05E8\u05D1\u05D9\u05DD**: \u05DC\u05D0 \u05E6\u05D5\u05D7\u05E7\u05D9\u05DD \u05E2\u05DC \u05DE\u05D9\u05E9\u05D4\u05D5, \u05DC\u05D0 \u05DE\u05D1\u05E7\u05E8\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05D1\u05E7\u05D5\u05DC \u05E8\u05DD, \u05DC\u05D0 \u05D2\u05D5\u05E8\u05DE\u05D9\u05DD \u05DC\u05DE\u05E6\u05D1 \u05DC\u05D0 \u05E0\u05E2\u05D9\u05DD
- **\u05E2\u05D9\u05DE\u05D5\u05EA = \u05DB\u05D9\u05E9\u05DC\u05D5\u05DF**: \u05D0\u05DD \u05D4\u05E8\u05DE\u05EA\u05DD \u05D0\u05EA \u05D4\u05E7\u05D5\u05DC, \u05D0\u05EA\u05DD \u05D4\u05E6\u05D3 \u05E9\u05D4\u05E4\u05E1\u05D9\u05D3. \u05EA\u05DE\u05D9\u05D3
- **\u05D7\u05D9\u05D5\u05DA \u05D4\u05D5\u05D0 \u05D4\u05DB\u05DC\u05D9 \u05D4\u05DB\u05D9 \u05D7\u05D6\u05E7**: \u05D2\u05DD \u05DB\u05E9\u05DE\u05E9\u05D4\u05D5 \u05DE\u05EA\u05E1\u05DB\u05DC, \u05D2\u05DD \u05DB\u05E9\u05DC\u05D0 \u05DE\u05D1\u05D9\u05E0\u05D9\u05DD \u05DE\u05D4 \u05E7\u05D5\u05E8\u05D4 -- \u05D7\u05D9\u05D5\u05DA \u05E4\u05D5\u05EA\u05E8 \u05D4\u05DB\u05DC
- **\u05DB\u05D1\u05D5\u05D3 \u05DC\u05DE\u05D1\u05D5\u05D2\u05E8\u05D9\u05DD**: \u05D1\u05DB\u05DC \u05DE\u05E6\u05D1. \u05DE\u05E4\u05E0\u05D9\u05DD \u05DE\u05E7\u05D5\u05DD, \u05DE\u05D3\u05D1\u05E8\u05D9\u05DD \u05D1\u05DB\u05D1\u05D5\u05D3, \u05E9\u05D5\u05DE\u05E2\u05D9\u05DD

### \u05D4\u05D9\u05E8\u05E8\u05DB\u05D9\u05D4 -- \u05DB\u05DB\u05D4 \u05D6\u05D4 \u05E2\u05D5\u05D1\u05D3 \u05E4\u05D4

- **\u05D2\u05D9\u05DC**: \u05DE\u05D1\u05D5\u05D2\u05E8 = \u05D7\u05DB\u05DD = \u05E8\u05D0\u05D5\u05D9 \u05DC\u05DB\u05D1\u05D5\u05D3. \u05D0\u05D9\u05DF \u05E2\u05DC \u05D6\u05D4 \u05D5\u05D9\u05DB\u05D5\u05D7
- **\u05E0\u05D6\u05D9\u05E8\u05D9\u05DD**: \u05D1\u05E8\u05DE\u05D4 \u05D4\u05DB\u05D9 \u05D2\u05D1\u05D5\u05D4\u05D4 \u05E9\u05DC \u05D4\u05DB\u05D1\u05D5\u05D3. \u05DC\u05D0 \u05E0\u05D5\u05D2\u05E2\u05D9\u05DD, \u05DC\u05D0 \u05D9\u05D5\u05E9\u05D1\u05D9\u05DD \u05DE\u05E2\u05DC\u05D9\u05D4\u05DD
- **\u05DE\u05DC\u05D5\u05DB\u05D4 \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3**: \u05E0\u05D5\u05E9\u05D0 \u05E8\u05D2\u05D9\u05E9 \u05D1\u05E8\u05DE\u05D4 \u05E4\u05DC\u05D9\u05DC\u05D9\u05EA. \u05DC\u05D0 \u05DE\u05D3\u05D1\u05E8\u05D9\u05DD \u05E0\u05D2\u05D3 \u05D4\u05DE\u05DC\u05DA, \u05DC\u05D0 \u05D1\u05D1\u05D3\u05D9\u05D7\u05D4, \u05DC\u05D0 \u05D1\u05E6\u05D9\u05E0\u05D9\u05D5\u05EA, \u05DC\u05D0 \u05D1\u05E9\u05D5\u05DD \u05E6\u05D5\u05E8\u05D4
- **\u05DE\u05E9\u05D8\u05E8\u05D4 \u05D5\u05E4\u05E7\u05D9\u05D3\u05D9\u05DD**: \u05DE\u05EA\u05E0\u05D4\u05D2\u05D9\u05DD \u05D1\u05DB\u05D1\u05D5\u05D3 \u05D5\u05D1\u05E1\u05D1\u05DC\u05E0\u05D5\u05EA, \u05D2\u05DD \u05D0\u05DD \u05D6\u05D4 \u05DC\u05D5\u05E7\u05D7 \u05D6\u05DE\u05DF

## \u05D1\u05DE\u05E7\u05D3\u05E9\u05D9\u05DD -- \u05D4\u05DB\u05DC\u05DC\u05D9\u05DD \u05E9\u05DC\u05D0 \u05D2\u05DE\u05D9\u05E9\u05D9\u05DD

### \u05DC\u05D1\u05D5\u05E9

- \u05DB\u05EA\u05E4\u05D9\u05D9\u05DD \u05D5\u05D1\u05E8\u05DB\u05D9\u05D9\u05DD \u05DE\u05DB\u05D5\u05E1\u05D5\u05EA -- \u05D7\u05D5\u05D1\u05D4, \u05DC\u05DC\u05D0 \u05D9\u05D5\u05E6\u05D0\u05D9 \u05D3\u05D5\u05E4\u05DF
- \u05E0\u05E2\u05DC\u05D9\u05D9\u05DD \u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD \u05D1\u05DB\u05E0\u05D9\u05E1\u05D4
- \u05D1\u05D2\u05D3\u05D9\u05DD \u05E6\u05E0\u05D5\u05E2\u05D9\u05DD \u05D5\u05DE\u05DB\u05D5\u05D1\u05D3\u05D9\u05DD, \u05D1\u05DC\u05D9 \u05D2\u05D5\u05E4\u05D9\u05D5\u05EA \u05D5\u05DE\u05DB\u05E0\u05E1\u05D9\u05D9\u05DD \u05E7\u05E6\u05E8\u05D9\u05DD
- \u05DC\u05D0 \u05E6\u05DE\u05D5\u05D3 \u05D5\u05DC\u05D0 \u05D7\u05D5\u05E9\u05E4\u05E0\u05D9 -- \u05EA\u05D6\u05DB\u05E8\u05D5, \u05D6\u05D4 \u05DE\u05E7\u05D5\u05DD \u05E4\u05D5\u05DC\u05D7\u05DF

### \u05D4\u05EA\u05E0\u05D4\u05D2\u05D5\u05EA

- \u05DE\u05D3\u05D1\u05E8\u05D9\u05DD \u05D1\u05DC\u05D7\u05E9
- \u05E8\u05D2\u05DC\u05D9\u05D9\u05DD \u05DE\u05DB\u05D5\u05E4\u05DC\u05D5\u05EA \u05D4\u05E6\u05D9\u05D3\u05D4, \u05DC\u05E2\u05D5\u05DC\u05DD \u05DC\u05D0 \u05DE\u05D5\u05E4\u05E0\u05D5\u05EA \u05DC\u05DB\u05D9\u05D5\u05D5\u05DF \u05E4\u05E1\u05DC\u05D9 \u05D1\u05D5\u05D3\u05D4\u05D4
- \u05D9\u05D3\u05D9\u05D9\u05DD \u05E8\u05D7\u05D5\u05E7\u05D5\u05EA \u05DE\u05D7\u05E4\u05E6\u05D9\u05DD \u05D3\u05EA\u05D9\u05D9\u05DD
- \u05DE\u05E6\u05DC\u05DE\u05D9\u05DD \u05E8\u05E7 \u05D0\u05D7\u05E8\u05D9 \u05E9\u05E9\u05D5\u05D0\u05DC\u05D9\u05DD \u05D0\u05DD \u05DE\u05D5\u05EA\u05E8
- \u05DE\u05DE\u05E9 \u05DC\u05D0 \u05DE\u05D8\u05E4\u05E1\u05D9\u05DD \u05E2\u05DC \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8

### \u05E0\u05D6\u05D9\u05E8\u05D9\u05DD -- \u05DB\u05DC\u05DC\u05D9\u05DD \u05D1\u05E8\u05D5\u05E8\u05D9\u05DD

- **\u05E0\u05E9\u05D9\u05DD**: \u05D0\u05E1\u05D5\u05E8 \u05DC\u05D2\u05E2\u05EA \u05D1\u05E0\u05D6\u05D9\u05E8 \u05D0\u05D5 \u05DC\u05D4\u05D5\u05E9\u05D9\u05D8 \u05DC\u05D5 \u05DE\u05E9\u05D4\u05D5 \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA. \u05DE\u05E0\u05D9\u05D7\u05D9\u05DD \u05D0\u05EA \u05D4\u05D7\u05E4\u05E5 \u05E2\u05DC \u05D4\u05E9\u05D5\u05DC\u05D7\u05DF
- **\u05D2\u05D1\u05E8\u05D9\u05DD**: \u05DE\u05EA\u05E0\u05D4\u05D2\u05D9\u05DD \u05D1\u05DB\u05D1\u05D5\u05D3 \u05D0\u05D1\u05DC \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D9\u05E6\u05D5\u05E8 \u05E7\u05E9\u05E8 \u05D9\u05E9\u05D9\u05E8 \u05D9\u05D5\u05EA\u05E8
- \u05DC\u05D0 \u05D9\u05D5\u05E9\u05D1\u05D9\u05DD \u05D1\u05DE\u05E7\u05D5\u05DD \u05D2\u05D1\u05D5\u05D4 \u05DE\u05D4\u05DD -- \u05DC\u05D0 \u05E2\u05DC \u05E1\u05E4\u05E1\u05DC, \u05DC\u05D0 \u05E2\u05DC \u05DB\u05E1\u05D0, \u05DC\u05D0 \u05E2\u05DC \u05DB\u05DC\u05D5\u05DD
- \u05DE\u05E4\u05E0\u05D9\u05DD \u05DE\u05E7\u05D5\u05DD \u05D1\u05EA\u05D7\u05D1\u05D5\u05E8\u05D4 \u05E6\u05D9\u05D1\u05D5\u05E8\u05D9\u05EA
- \u05DB\u05E9\u05E0\u05D6\u05D9\u05E8 \u05E2\u05D5\u05D1\u05E8 -- \u05D6\u05D6\u05D9\u05DD \u05D4\u05E6\u05D9\u05D3\u05D4

## \u05D1\u05E8\u05DB\u05D5\u05EA -- \u05D0\u05D9\u05DA \u05D0\u05D5\u05DE\u05E8\u05D9\u05DD \u05E9\u05DC\u05D5\u05DD

**\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3 -- \u05D4-"\u05D5\u05D0\u05D9" (Wai)**:
- \u05D9\u05D3\u05D9\u05D9\u05DD \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05DE\u05D5\u05DC \u05D4\u05D7\u05D6\u05D4, \u05D4\u05E0\u05D4\u05D5\u05DF \u05E7\u05DC
- \u05DB\u05DB\u05DC \u05E9\u05D4\u05D9\u05D3\u05D9\u05D9\u05DD \u05D2\u05D1\u05D5\u05D4\u05D5\u05EA \u05D9\u05D5\u05EA\u05E8, \u05DB\u05DB\u05D4 \u05DE\u05D1\u05D9\u05E2\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8 \u05DB\u05D1\u05D5\u05D3
- \u05DE\u05D7\u05D6\u05D9\u05E8\u05D9\u05DD "\u05D5\u05D0\u05D9" \u05DC\u05D0\u05E0\u05E9\u05D9\u05DD \u05D1\u05D2\u05D9\u05DC\u05DB\u05DD \u05D5\u05DE\u05E2\u05DE\u05D3\u05DB\u05DD, \u05DC\u05D0 \u05DC\u05D9\u05DC\u05D3\u05D9\u05DD \u05D0\u05D5 \u05DC\u05DE\u05DC\u05E6\u05E8\u05D9\u05DD

**\u05DC\u05D0\u05D5\u05E1 -- \u05D4-"\u05E0\u05D5\u05B9\u05E4\u05BC" (Nop)**:
- \u05D3\u05D5\u05DE\u05D4 \u05DC"\u05D5\u05D0\u05D9" \u05D4\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3\u05D9, \u05D0\u05D1\u05DC \u05D9\u05D5\u05EA\u05E8 \u05E8\u05D2\u05D5\u05E2
- \u05D1\u05D0\u05D6\u05D5\u05E8\u05D9\u05DD \u05DB\u05E4\u05E8\u05D9\u05D9\u05DD \u05E4\u05E9\u05D5\u05D8 \u05DE\u05D7\u05D9\u05D9\u05DB\u05D9\u05DD \u05D5\u05D6\u05D4\u05D5

**\u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DD -- \u05DC\u05D7\u05D9\u05E6\u05EA \u05D9\u05D3**:
- \u05DC\u05D7\u05D9\u05E6\u05EA \u05D9\u05D3 \u05E8\u05D2\u05D9\u05DC\u05D4, \u05DB\u05DE\u05D5 \u05E9\u05DE\u05DB\u05D9\u05E8\u05D9\u05DD
- \u05DC\u05E9\u05EA\u05D9 \u05D4\u05D9\u05D3\u05D9\u05D9\u05DD -- \u05E1\u05D9\u05DE\u05DF \u05E9\u05DC \u05DB\u05D1\u05D5\u05D3 \u05DE\u05D9\u05D5\u05D7\u05D3
- \u05D4\u05E0\u05D4\u05D5\u05DF \u05E7\u05DC \u05DE\u05D5\u05E1\u05D9\u05E3 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA

## \u05DE\u05D2\u05E2 \u05D2\u05D5\u05E4\u05E0\u05D9 -- \u05DE\u05E4\u05EA \u05D4\u05DE\u05D5\u05EA\u05E8 \u05D5\u05D4\u05D0\u05E1\u05D5\u05E8

**\u05DE\u05D5\u05EA\u05E8**:
- \u05DC\u05D7\u05D9\u05E6\u05EA \u05D9\u05D3 -- \u05DB\u05DE\u05E2\u05D8 \u05EA\u05DE\u05D9\u05D3 \u05D1\u05E1\u05D3\u05E8
- \u05D8\u05E4\u05D9\u05D7\u05D4 \u05E2\u05DC \u05D4\u05D2\u05D1 -- \u05D1\u05D9\u05DF \u05D2\u05D1\u05E8\u05D9\u05DD
- \u05D7\u05D1\u05E8\u05D9\u05DD \u05DE\u05D0\u05D5\u05EA\u05D5 \u05D4\u05DE\u05D9\u05DF \u05DE\u05D7\u05D6\u05D9\u05E7\u05D9\u05DD \u05D9\u05D3\u05D9\u05D9\u05DD -- \u05DB\u05DF, \u05D6\u05D4 \u05E8\u05D2\u05D9\u05DC \u05E4\u05D4

**\u05D0\u05E1\u05D5\u05E8**:
- **\u05E8\u05D0\u05E9**: \u05D4\u05D7\u05DC\u05E7 \u05D4\u05DB\u05D9 \u05E7\u05D3\u05D5\u05E9. \u05DC\u05D0 \u05E0\u05D5\u05D2\u05E2\u05D9\u05DD, \u05D2\u05DD \u05DC\u05D0 \u05D1\u05DC\u05D8\u05D9\u05E4\u05D4 \u05D7\u05D1\u05E8\u05D9\u05EA, \u05D2\u05DD \u05DC\u05D0 \u05DC\u05D9\u05DC\u05D3\u05D9\u05DD
- **\u05E8\u05D2\u05DC\u05D9\u05D9\u05DD**: \u05D4\u05D7\u05DC\u05E7 \u05D4\u05DB\u05D9 \u05E0\u05DE\u05D5\u05DA. \u05DC\u05D0 \u05DE\u05E6\u05D1\u05D9\u05E2\u05D9\u05DD, \u05DC\u05D0 \u05E9\u05DE\u05D9\u05DD \u05E2\u05DC \u05E9\u05D5\u05DC\u05D7\u05DF, \u05DC\u05D0 \u05DE\u05DB\u05D5\u05D5\u05E0\u05D9\u05DD \u05DC\u05D0\u05E0\u05E9\u05D9\u05DD
- **\u05D7\u05D9\u05D1\u05D5\u05E7/\u05E0\u05E9\u05D9\u05E7\u05D4 \u05D1\u05E6\u05D9\u05D1\u05D5\u05E8**: \u05DC\u05D0 \u05DE\u05E7\u05D5\u05D1\u05DC \u05DB\u05DC\u05DC, \u05D2\u05DD \u05D1\u05D9\u05DF \u05D6\u05D5\u05D2\u05D5\u05EA. \u05E9\u05DE\u05E8\u05D5 \u05D0\u05EA \u05D6\u05D4 \u05DC\u05D7\u05D3\u05E8
- **\u05D7\u05D9\u05D1\u05D5\u05E7**: \u05E8\u05E7 \u05D1\u05D9\u05DF \u05D7\u05D1\u05E8\u05D9\u05DD \u05DE\u05DE\u05E9 \u05E7\u05E8\u05D5\u05D1\u05D9\u05DD, \u05D5\u05D0\u05E4\u05D9\u05DC\u05D5 \u05D0\u05D6 -- \u05D1\u05D6\u05D4\u05D9\u05E8\u05D5\u05EA

## \u05D0\u05D5\u05DB\u05DC -- \u05D4\u05DB\u05DC\u05DC\u05D9\u05DD \u05E9\u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05DB\u05D9\u05E8

### \u05E2\u05DC \u05D4\u05E9\u05D5\u05DC\u05D7\u05DF

- \u05DE\u05D7\u05DB\u05D9\u05DD \u05E9\u05D4\u05D6\u05E7\u05DF/\u05D4\u05DE\u05D0\u05E8\u05D7 \u05D9\u05EA\u05D7\u05D9\u05DC. \u05D0\u05D6 \u05E8\u05E7 \u05D0\u05D6 \u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD
- \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3 \u05D0\u05D5\u05DB\u05DC\u05D9\u05DD \u05E2\u05DD \u05DB\u05E3 \u05D5\u05DE\u05D6\u05DC\u05D2 -- \u05D4\u05DE\u05D6\u05DC\u05D2 \u05D3\u05D5\u05D7\u05E3 \u05DC\u05DB\u05E3, \u05D4\u05DB\u05E3 \u05E0\u05DB\u05E0\u05E1\u05EA \u05DC\u05E4\u05D4. \u05DC\u05D0 \u05D4\u05DE\u05D6\u05DC\u05D2
- \u05D1\u05D5\u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DD -- \u05DE\u05E7\u05DC\u05D5\u05EA \u05D0\u05DB\u05D9\u05DC\u05D4. \u05EA\u05EA\u05D0\u05DE\u05E0\u05D5 \u05E7\u05E6\u05EA \u05DE\u05E8\u05D0\u05E9
- **\u05DC\u05E2\u05D5\u05DC\u05DD** \u05DC\u05D0 \u05EA\u05D5\u05E7\u05E2\u05D9\u05DD \u05DE\u05E7\u05DC\u05D5\u05EA \u05D6\u05E7\u05D5\u05E4\u05D9\u05DD \u05D1\u05D0\u05D5\u05E8\u05D6 -- \u05D6\u05D4 \u05DE\u05D6\u05DB\u05D9\u05E8 \u05E7\u05D8\u05D5\u05E8\u05EA \u05DC\u05DC\u05D5\u05D5\u05D9\u05D4
- \u05EA\u05E0\u05E1\u05D5 \u05DE\u05DB\u05DC \u05D3\u05D1\u05E8 \u05E9\u05DE\u05D2\u05D9\u05E9\u05D9\u05DD -- \u05D2\u05DD \u05D0\u05DD \u05DC\u05D0 \u05D9\u05D5\u05D3\u05E2\u05D9\u05DD \u05DE\u05D4 \u05D6\u05D4
- \u05DC\u05D4\u05E9\u05D0\u05D9\u05E8 \u05E7\u05E6\u05EA \u05D0\u05D5\u05DB\u05DC \u05D1\u05E6\u05DC\u05D7\u05EA = "\u05E9\u05D1\u05E2\u05EA\u05D9, \u05EA\u05D5\u05D3\u05D4". \u05DC\u05E0\u05E7\u05D5\u05EA \u05D0\u05EA \u05D4\u05E6\u05DC\u05D7\u05EA = "\u05D0\u05E0\u05D9 \u05E2\u05D3\u05D9\u05D9\u05DF \u05E8\u05E2\u05D1"

### \u05DB\u05E9\u05DE\u05D5\u05D6\u05D2\u05D9\u05DD \u05DC\u05DB\u05DD

- \u05DE\u05E8\u05D9\u05DE\u05D9\u05DD \u05DB\u05D5\u05E1\u05D9\u05EA \u05D5\u05D0\u05D5\u05DE\u05E8\u05D9\u05DD "\u05DC\u05D7\u05D9\u05D9\u05DD" -- "Chok Dee" \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3, "Chuc Suc Khoe" \u05D1\u05D5\u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DD
- \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05DB\u05D5\u05E1 \u05D1\u05E9\u05EA\u05D9 \u05D9\u05D3\u05D9\u05D9\u05DD -- \u05DE\u05D7\u05D5\u05D5\u05D4 \u05E9\u05DC \u05DB\u05D1\u05D5\u05D3
- \u05DC\u05D0 \u05DE\u05E1\u05E8\u05D1\u05D9\u05DD \u05DC\u05DB\u05D5\u05E1 \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4, \u05D2\u05DD \u05D0\u05DD \u05D0\u05EA\u05DD \u05DC\u05D0 \u05E9\u05D5\u05EA\u05D9\u05DD
- \u05E9\u05D9\u05DE\u05D5 \u05DC\u05D1: \u05D9\u05DE\u05DC\u05D0\u05D5 \u05DC\u05DB\u05DD \u05DB\u05DC \u05E9\u05E0\u05D9\u05D9\u05D4. \u05EA\u05E9\u05EA\u05D5 \u05DC\u05D0\u05D8 \u05D0\u05DD \u05DC\u05D0 \u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05D4\u05E9\u05EA\u05DB\u05E8

## \u05DB\u05E9\u05DE\u05D5\u05D6\u05DE\u05E0\u05D9\u05DD \u05DC\u05D1\u05D9\u05EA \u05DE\u05E7\u05D5\u05DE\u05D9

### \u05DB\u05E0\u05D9\u05E1\u05D4

- \u05E0\u05E2\u05DC\u05D9\u05D9\u05DD \u05D1\u05D7\u05D5\u05E5. \u05EA\u05DE\u05D9\u05D3, \u05D1\u05DC\u05D9 \u05D7\u05E8\u05D9\u05D2\u05D9\u05DD
- \u05EA\u05D1\u05D9\u05D0\u05D5 \u05DE\u05EA\u05E0\u05D4 \u05E7\u05D8\u05E0\u05D4 (\u05E2\u05D5\u05D3 \u05E8\u05D2\u05E2 \u05E0\u05E4\u05E8\u05D8)
- \u05DE\u05D1\u05E8\u05DB\u05D9\u05DD \u05D0\u05EA \u05D4\u05D1\u05D5\u05D2\u05E8\u05D9\u05DD \u05E8\u05D0\u05E9\u05D5\u05DF
- \u05D9\u05D5\u05E9\u05D1\u05D9\u05DD \u05D0\u05D9\u05E4\u05D4 \u05E9\u05DE\u05E8\u05D0\u05D9\u05DD \u05DC\u05DB\u05DD -- \u05D0\u05DC \u05EA\u05D1\u05D7\u05E8\u05D5 \u05DC\u05E2\u05E6\u05DE\u05DB\u05DD
- \u05D0\u05DD \u05D0\u05E0\u05E9\u05D9\u05DD \u05D9\u05D5\u05E9\u05D1\u05D9\u05DD \u05E2\u05DC \u05D4\u05E8\u05E6\u05E4\u05D4 -- \u05DC\u05D0 \u05D3\u05D5\u05E8\u05DB\u05D9\u05DD \u05DE\u05E2\u05DC\u05D9\u05D4\u05DD, \u05E2\u05D5\u05E7\u05E4\u05D9\u05DD

### \u05DE\u05D4 \u05DE\u05D1\u05D9\u05D0\u05D9\u05DD

**\u05DE\u05EA\u05E0\u05D5\u05EA \u05E9\u05E2\u05D5\u05E9\u05D5\u05EA \u05E9\u05DE\u05D7**:
- \u05E1\u05DC \u05E4\u05D9\u05E8\u05D5\u05EA -- \u05EA\u05DE\u05D9\u05D3 \u05E2\u05D5\u05D1\u05D3
- \u05DE\u05DE\u05EA\u05E7\u05D9\u05DD \u05DE\u05D4\u05D0\u05E8\u05E5 -- \u05D1\u05DE\u05D1\u05D4, \u05E9\u05D5\u05E7\u05D5\u05DC\u05D3 \u05E2\u05DC\u05D9\u05EA, \u05D7\u05DC\u05D1\u05D4
- \u05DE\u05D6\u05DB\u05E8\u05EA \u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05EA \u05E7\u05D8\u05E0\u05D4
- \u05EA\u05D4 \u05D0\u05D5 \u05E7\u05E4\u05D4 \u05D0\u05D9\u05DB\u05D5\u05EA\u05D9

**\u05DE\u05D4 \u05DC\u05D0**:
- \u05D0\u05DC\u05DB\u05D5\u05D4\u05D5\u05DC -- \u05E8\u05E7 \u05D0\u05DD \u05D0\u05EA\u05DD \u05D1\u05D8\u05D5\u05D7\u05D9\u05DD \u05E9\u05D4\u05DD \u05E9\u05D5\u05EA\u05D9\u05DD
- \u05DE\u05EA\u05E0\u05D5\u05EA \u05D9\u05E7\u05E8\u05D5\u05EA \u05DE\u05D3\u05D9 -- \u05D9\u05D5\u05E6\u05E8 \u05DE\u05D7\u05D5\u05D9\u05D1\u05D5\u05EA \u05DC\u05D0 \u05E0\u05E2\u05D9\u05DE\u05D4
- \u05E1\u05DB\u05D9\u05E0\u05D9\u05DD \u05D0\u05D5 \u05DE\u05E1\u05E4\u05E8\u05D9\u05D9\u05DD -- \u05E1\u05DE\u05DC \u05E9\u05DC \u05E0\u05D9\u05EA\u05D5\u05E7
- \u05E9\u05E2\u05D5\u05E0\u05D9\u05DD -- \u05E1\u05DE\u05DC \u05DE\u05D5\u05D5\u05EA \u05D1\u05D5\u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DD. \u05D1\u05E8\u05E6\u05D9\u05E0\u05D5\u05EA

## \u05DE\u05D9\u05E7\u05D5\u05D7 -- \u05D0\u05D5\u05DE\u05E0\u05D5\u05EA \u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05EA \u05E9\u05E2\u05D5\u05D1\u05D3\u05EA \u05D2\u05DD \u05D1\u05D0\u05E1\u05D9\u05D4

- \u05D1\u05E9\u05D5\u05D5\u05E7\u05D9\u05DD -- \u05DB\u05DF, \u05D6\u05D4 \u05D7\u05DC\u05E7 \u05DE\u05D4\u05DE\u05E9\u05D7\u05E7. \u05D1\u05D7\u05E0\u05D5\u05D9\u05D5\u05EA \u05E2\u05DD \u05DE\u05D7\u05D9\u05E8\u05D5\u05E0\u05D9\u05DD -- \u05DC\u05D0
- \u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05DE-50-60% \u05DE\u05D4\u05DE\u05D7\u05D9\u05E8 \u05E9\u05E0\u05D0\u05DE\u05E8, \u05D5\u05E2\u05D5\u05DC\u05D9\u05DD \u05DE\u05E9\u05DD
- \u05D4\u05DB\u05D9 \u05D7\u05E9\u05D5\u05D1: \u05DC\u05D7\u05D9\u05D9\u05DA, \u05DC\u05D4\u05E0\u05D5\u05EA \u05DE\u05D4\u05EA\u05D4\u05DC\u05D9\u05DA. \u05D6\u05D4 \u05DC\u05D0 \u05E7\u05E8\u05D1 -- \u05D6\u05D4 \u05E8\u05D9\u05E7\u05D5\u05D3
- \u05D8\u05E8\u05D9\u05E7 \u05E7\u05DC\u05D0\u05E1\u05D9: \u05D0\u05DD \u05D4\u05DE\u05D7\u05D9\u05E8 \u05DC\u05D0 \u05DE\u05EA\u05D0\u05D9\u05DD, \u05D0\u05DE\u05E8\u05D5 "\u05EA\u05D5\u05D3\u05D4" \u05D5\u05EA\u05EA\u05D7\u05D9\u05DC\u05D5 \u05DC\u05DC\u05DB\u05EA. \u05D1-80% \u05DE\u05D4\u05DE\u05E7\u05E8\u05D9\u05DD \u05D9\u05E7\u05E8\u05D0\u05D5 \u05DC\u05DB\u05DD \u05D7\u05D6\u05E8\u05D4 \u05E2\u05DD \u05DE\u05D7\u05D9\u05E8 \u05D8\u05D5\u05D1 \u05D9\u05D5\u05EA\u05E8
- \u05DB\u05DC\u05DC \u05D6\u05D4\u05D1: \u05D0\u05DC \u05EA\u05EA\u05DE\u05E7\u05D7\u05D5 \u05D0\u05DD \u05D0\u05EA\u05DD \u05DC\u05D0 \u05D1\u05D0\u05DE\u05EA \u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05E7\u05E0\u05D5\u05EA

## \u05E6\u05D9\u05DC\u05D5\u05DD -- \u05E9\u05D0\u05DC\u05D5 \u05DC\u05E4\u05E0\u05D9 \u05E9\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD

**\u05DB\u05DF**:
- \u05EA\u05E9\u05D0\u05DC\u05D5 \u05E8\u05E9\u05D5\u05EA \u05DC\u05E4\u05E0\u05D9 \u05E9\u05DE\u05E6\u05DC\u05DE\u05D9\u05DD \u05D0\u05E0\u05E9\u05D9\u05DD. \u05EA\u05DE\u05D9\u05D3
- \u05E0\u05D6\u05D9\u05E8\u05D9\u05DD \u05D5\u05D1\u05E0\u05D9 \u05E9\u05D1\u05D8\u05D9 \u05D4\u05E8\u05D9\u05DD -- \u05E8\u05D2\u05D9\u05E9\u05D9\u05DD \u05D1\u05DE\u05D9\u05D5\u05D7\u05D3. \u05EA\u05E9\u05D0\u05DC\u05D5 \u05E4\u05E2\u05DE\u05D9\u05D9\u05DD
- \u05EA\u05E6\u05D9\u05E2\u05D5 \u05DC\u05D4\u05E8\u05D0\u05D5\u05EA \u05D0\u05EA \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 -- \u05D6\u05D4 \u05D2\u05D5\u05E8\u05DD \u05DC\u05D7\u05D9\u05D5\u05DA
- \u05E8\u05E9\u05D5\u05DD "\u05D0\u05E1\u05D5\u05E8 \u05DC\u05E6\u05DC\u05DD"? \u05D0\u05D6 \u05D0\u05E1\u05D5\u05E8 \u05DC\u05E6\u05DC\u05DD
- \u05D4\u05D1\u05D8\u05D7\u05EA\u05DD \u05DC\u05E9\u05DC\u05D5\u05D7 \u05EA\u05DE\u05D5\u05E0\u05D4? \u05EA\u05E9\u05DC\u05D7\u05D5

**\u05DC\u05D0**:
- \u05DE\u05EA\u05E7\u05E0\u05D9\u05DD \u05E6\u05D1\u05D0\u05D9\u05D9\u05DD -- \u05D0\u05E4\u05D9\u05DC\u05D5 \u05DC\u05D0 \u05DE\u05E7\u05E8\u05D5\u05D1
- \u05D0\u05E0\u05E9\u05D9\u05DD \u05D1\u05E1\u05D9\u05D8\u05D5\u05D0\u05E6\u05D9\u05D5\u05EA \u05E7\u05E9\u05D5\u05EA -- \u05DC\u05D0 \u05D1\u05DC\u05D9 \u05DC\u05E9\u05D0\u05D5\u05DC
- \u05D0\u05E0\u05E9\u05D9\u05DD \u05E8\u05D5\u05D7\u05E6\u05D9\u05DD, \u05DE\u05EA\u05E4\u05DC\u05DC\u05D9\u05DD \u05D0\u05D5 \u05D1\u05E8\u05D2\u05E2\u05D9\u05DD \u05D0\u05D9\u05E0\u05D8\u05D9\u05DE\u05D9\u05D9\u05DD
- \u05DB\u05E4\u05E8\u05D9\u05DD \u05D5\u05D0\u05EA\u05E8\u05D9\u05DD \u05E7\u05D3\u05D5\u05E9\u05D9\u05DD -- \u05E2\u05DD \u05E8\u05D2\u05D9\u05E9\u05D5\u05EA \u05DE\u05E7\u05E1\u05D9\u05DE\u05DC\u05D9\u05EA

## \u05DB\u05E4\u05E8\u05D9 \u05E9\u05D1\u05D8\u05D9 \u05D4\u05E8\u05D9\u05DD -- \u05DC\u05D0 \u05D2\u05DF \u05D7\u05D9\u05D5\u05EA

### \u05DB\u05DC\u05DC\u05D9\u05DD \u05D1\u05E1\u05D9\u05E1\u05D9\u05D9\u05DD

- \u05EA\u05D2\u05D9\u05E2\u05D5 \u05E2\u05DD \u05DE\u05D3\u05E8\u05D9\u05DA \u05DE\u05E7\u05D5\u05DE\u05D9 \u05E9\u05DE\u05DB\u05D9\u05E8 \u05D0\u05EA \u05D4\u05E7\u05D4\u05D9\u05DC\u05D4 \u05D5\u05D9\u05E9 \u05DC\u05D5 \u05E7\u05E9\u05E8 \u05D0\u05D9\u05E9\u05D9
- \u05DE\u05D1\u05E7\u05E9\u05D9\u05DD \u05E8\u05E9\u05D5\u05EA \u05DC\u05E4\u05E0\u05D9 \u05E9\u05E0\u05DB\u05E0\u05E1\u05D9\u05DD \u05DC\u05DB\u05E4\u05E8
- \u05D4\u05D0\u05E0\u05E9\u05D9\u05DD \u05D4\u05D0\u05DC\u05D4 \u05D7\u05D9\u05D9\u05DD \u05E4\u05D4 -- \u05D4\u05DD \u05DC\u05D0 \u05D0\u05D8\u05E8\u05E7\u05E6\u05D9\u05D4 \u05EA\u05D9\u05D9\u05E8\u05D5\u05EA\u05D9\u05EA. \u05EA\u05D6\u05DB\u05E8\u05D5 \u05D0\u05EA \u05D6\u05D4
- \u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05EA\u05DE\u05D5\u05DA? \u05E7\u05E0\u05D5 \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA \u05DE\u05D4\u05D0\u05D5\u05DE\u05E0\u05D9\u05DD, \u05DC\u05D0 \u05DE\u05D4\u05D7\u05E0\u05D5\u05EA \u05D1\u05E2\u05D9\u05E8
- **\u05DC\u05D0 \u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05DE\u05DE\u05EA\u05E7\u05D9\u05DD \u05DC\u05D9\u05DC\u05D3\u05D9\u05DD** -- \u05D6\u05D4 \u05D9\u05D5\u05E6\u05E8 \u05EA\u05E8\u05D1\u05D5\u05EA \u05E9\u05DC \u05E7\u05D1\u05E6\u05E0\u05D5\u05EA \u05D5\u05EA\u05DC\u05D5\u05EA. \u05D1\u05DE\u05E7\u05D5\u05DD, \u05EA\u05E7\u05E0\u05D5 \u05DE\u05D4\u05DD
- \u05DB\u05D1\u05D3\u05D5 \u05D7\u05DC\u05DC\u05D9\u05DD \u05E4\u05E8\u05D8\u05D9\u05D9\u05DD \u05D5\u05E7\u05D3\u05D5\u05E9\u05D9\u05DD

### \u05DC\u05D4\u05EA\u05DB\u05D5\u05E0\u05DF \u05DE\u05E8\u05D0\u05E9

- \u05DB\u05DC \u05E9\u05D1\u05D8 \u05E9\u05D5\u05E0\u05D4 -- \u05E7\u05D0\u05E8\u05DF, \u05D0\u05E7\u05D4, \u05DC\u05D0\u05D4\u05D5, \u05DC\u05D9\u05E1\u05D5 -- \u05DC\u05DB\u05DC \u05D0\u05D7\u05D3 \u05DE\u05E0\u05D4\u05D2\u05D9\u05DD \u05D0\u05D7\u05E8\u05D9\u05DD
- \u05D9\u05E9 \u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05E9\u05E1\u05D2\u05D5\u05E8\u05D9\u05DD \u05DC\u05DE\u05D1\u05E7\u05E8\u05D9\u05DD. \u05D0\u05DC \u05EA\u05EA\u05E2\u05E7\u05E9\u05D5
- \u05DC\u05D0 \u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05D7\u05E4\u05E6\u05D9\u05DD \u05E7\u05D3\u05D5\u05E9\u05D9\u05DD, \u05D8\u05D5\u05D8\u05DE\u05D9\u05DD, \u05D0\u05D5 \u05DE\u05D1\u05E0\u05D9\u05DD \u05D3\u05EA\u05D9\u05D9\u05DD
- \u05DC\u05D5\u05D1\u05E9\u05D9\u05DD \u05E6\u05E0\u05D5\u05E2 -- \u05D6\u05D4 \u05D1\u05E1\u05D9\u05E1\u05D9
- \u05EA\u05E7\u05E8\u05D0\u05D5 \u05E7\u05E6\u05EA \u05DE\u05E8\u05D0\u05E9. \u05D0\u05E4\u05D9\u05DC\u05D5 \u05DE\u05D0\u05DE\u05E8 \u05E7\u05E6\u05E8 \u05DE\u05E9\u05E0\u05D4 \u05D0\u05EA \u05DB\u05DC \u05D4\u05D7\u05D5\u05D5\u05D9\u05D4

## \u05D0\u05D9\u05DA \u05DE\u05D3\u05D1\u05E8\u05D9\u05DD -- \u05D4\u05D4\u05D1\u05D3\u05DC \u05E9\u05DE\u05E9\u05E0\u05D4 \u05D4\u05DB\u05DC

### \u05DE\u05D9\u05DC\u05D9\u05DD

- \u05DE\u05D3\u05D1\u05E8\u05D9\u05DD \u05D1\u05D8\u05D5\u05DF \u05E0\u05DE\u05D5\u05DA \u05D5\u05E8\u05D2\u05D5\u05E2. \u05E6\u05E2\u05E7\u05D5\u05EA = \u05DB\u05D9\u05E9\u05DC\u05D5\u05DF
- \u05E2\u05D9\u05DE\u05D5\u05EA \u05D9\u05E9\u05D9\u05E8 \u05D4\u05D5\u05D0 \u05E4\u05E9\u05D5\u05D8 \u05DC\u05D0 \u05D0\u05D5\u05E4\u05E6\u05D9\u05D4. \u05EA\u05DE\u05E6\u05D0\u05D5 \u05D3\u05E8\u05DA \u05E2\u05D5\u05E7\u05E4\u05EA
- \u05D1\u05D9\u05E7\u05D5\u05E8\u05EA? \u05E8\u05E7 \u05D1\u05E2\u05E7\u05D9\u05E4\u05D9\u05DF, \u05D1\u05E6\u05D5\u05E8\u05D4 \u05E2\u05D3\u05D9\u05E0\u05D4
- \u05DB\u05E9\u05D0\u05D5\u05DE\u05E8\u05D9\u05DD \u05DC\u05DB\u05DD "\u05D0\u05D5\u05DC\u05D9" -- \u05EA\u05D1\u05D9\u05E0\u05D5 \u05E9\u05D6\u05D4 "\u05DC\u05D0"
- \u05E9\u05EA\u05D9\u05E7\u05D4 \u05D4\u05D9\u05D0 \u05D7\u05DC\u05E7 \u05DE\u05D4\u05E9\u05D9\u05D7\u05D4. \u05D0\u05DC \u05EA\u05DE\u05D4\u05E8\u05D5 \u05DC\u05DE\u05DC\u05D0 \u05D0\u05D5\u05EA\u05D4

### \u05E9\u05E4\u05EA \u05D2\u05D5\u05E3

- \u05D7\u05D9\u05D9\u05DB\u05D5. \u05D4\u05E8\u05D1\u05D4. \u05D2\u05DD \u05D0\u05DD \u05D6\u05D4 \u05DC\u05D0 \u05D8\u05D1\u05E2\u05D9 \u05DC\u05DB\u05DD -- \u05D6\u05D4 \u05D4\u05DB\u05DC\u05D9 \u05DE\u05E1\u05E4\u05E8 1
- \u05D4\u05E0\u05D4\u05E0\u05D5 \u05D1\u05E8\u05D0\u05E9 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E8\u05D0\u05D5\u05EA \u05E9\u05D0\u05EA\u05DD \u05DE\u05E7\u05E9\u05D9\u05D1\u05D9\u05DD
- \u05DE\u05D1\u05D8 \u05D9\u05E9\u05D9\u05E8 \u05D5\u05D7\u05D6\u05E7 \u05D1\u05E2\u05D9\u05E0\u05D9\u05D9\u05DD? \u05D1\u05D0\u05E1\u05D9\u05D4 \u05D6\u05D4 \u05E0\u05EA\u05E4\u05E1 \u05DB\u05D0\u05D2\u05E8\u05E1\u05D9\u05D1\u05D9. \u05EA\u05E8\u05DB\u05DB\u05D5
- \u05DE\u05E6\u05D1\u05D9\u05E2\u05D9\u05DD \u05E2\u05DC \u05DE\u05E9\u05D4\u05D5? \u05E2\u05DD \u05DB\u05DC \u05DB\u05E3 \u05D4\u05D9\u05D3, \u05DC\u05D0 \u05E2\u05DD \u05D0\u05E6\u05D1\u05E2
- \u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05DC\u05DE\u05D9\u05E9\u05D4\u05D5? \u05DB\u05E3 \u05D9\u05D3 \u05DB\u05DC\u05E4\u05D9 \u05DE\u05D8\u05D4 \u05D5\u05EA\u05E0\u05D5\u05E2\u05D4 \u05E4\u05E0\u05D9\u05DE\u05D4. \u05DB\u05E3 \u05D9\u05D3 \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D6\u05D4 \u05D2\u05E1

## \u05D4\u05D1\u05D3\u05DC\u05D9\u05DD \u05D1\u05D9\u05DF \u05D4\u05DE\u05D3\u05D9\u05E0\u05D5\u05EA

### \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3

- **\u05D4\u05DE\u05DC\u05DA**: \u05E0\u05D5\u05E9\u05D0 \u05D0\u05D3\u05D5\u05DD. \u05D1\u05D9\u05E7\u05D5\u05E8\u05EA \u05E2\u05DC \u05D4\u05DE\u05DC\u05D5\u05DB\u05D4 \u05D4\u05D9\u05D0 \u05E2\u05D1\u05D9\u05E8\u05D4 \u05E4\u05DC\u05D9\u05DC\u05D9\u05EA \u05E9\u05E0\u05E2\u05E0\u05E9\u05EA \u05D1\u05DE\u05D0\u05E1\u05E8. \u05D1\u05E8\u05E6\u05D9\u05E0\u05D5\u05EA \u05D2\u05DE\u05D5\u05E8\u05D4
- **\u05E8\u05D0\u05E9**: \u05D4\u05D7\u05DC\u05E7 \u05D4\u05DB\u05D9 \u05E7\u05D3\u05D5\u05E9 \u05D1\u05D2\u05D5\u05E3. \u05DC\u05D0 \u05E0\u05D5\u05D2\u05E2\u05D9\u05DD. \u05E0\u05E7\u05D5\u05D3\u05D4
- **\u05E8\u05D2\u05DC\u05D9\u05D9\u05DD**: \u05DC\u05D0 \u05DE\u05DB\u05D5\u05D5\u05E0\u05D9\u05DD \u05DC\u05DB\u05D9\u05D5\u05D5\u05DF \u05D0\u05E0\u05E9\u05D9\u05DD, \u05DE\u05E7\u05D3\u05E9\u05D9\u05DD \u05D0\u05D5 \u05E4\u05E1\u05DC\u05D9\u05DD
- **\u05D9\u05D3 \u05D9\u05DE\u05D9\u05DF**: \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05D5\u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05D1\u05D9\u05D3 \u05D9\u05DE\u05D9\u05DF. \u05D4\u05E9\u05DE\u05D0\u05DC\u05D9\u05EA \u05E0\u05D7\u05E9\u05D1\u05EA \u05DC\u05D0 \u05E0\u05E7\u05D9\u05D9\u05D4

### \u05DC\u05D0\u05D5\u05E1

- **\u05D4\u05D0\u05D5\u05D5\u05D9\u05E8\u05D4**: \u05D4\u05E8\u05D1\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05E8\u05D2\u05D5\u05E2\u05D4 \u05DE\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3. \u05D4\u05E7\u05E6\u05D1 \u05D0\u05D9\u05D8\u05D9, \u05D5\u05D4\u05DE\u05E0\u05D8\u05DC\u05D9\u05D5\u05EA \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4
- **\u05D8\u05E7\u05E1 \u05D1\u05D0\u05E6'\u05D9 (Baci)**: \u05D8\u05E7\u05E1 \u05D1\u05E8\u05DB\u05D4 \u05DE\u05E1\u05D5\u05E8\u05EA\u05D9. \u05D0\u05DD \u05DE\u05D6\u05DE\u05D9\u05E0\u05D9\u05DD -- \u05EA\u05E9\u05EA\u05EA\u05E4\u05D5, \u05D6\u05D5 \u05D7\u05D5\u05D5\u05D9\u05D4 \u05DE\u05D9\u05D5\u05D7\u05D3\u05EA
- **"\u05E1\u05D0\u05D1\u05D0\u05D9\u05D3\u05D9"**: \u05D0\u05DC \u05EA\u05DE\u05D4\u05E8\u05D5 \u05D0\u05E0\u05E9\u05D9\u05DD. \u05D4\u05D3\u05D1\u05E8\u05D9\u05DD \u05E7\u05D5\u05E8\u05D9\u05DD \u05D1\u05E7\u05E6\u05D1 \u05E9\u05DC\u05D4\u05DD
- **\u05E4\u05D5\u05DC\u05D9\u05D8\u05D9\u05E7\u05D4**: \u05DE\u05D3\u05D9\u05E0\u05D4 \u05E7\u05D5\u05DE\u05D5\u05E0\u05D9\u05E1\u05D8\u05D9\u05EA. \u05EA\u05D4\u05D9\u05D5 \u05DE\u05D5\u05D3\u05E2\u05D9\u05DD \u05D5\u05DC\u05D0 \u05EA\u05E2\u05DC\u05D5 \u05D0\u05EA \u05D4\u05E0\u05D5\u05E9\u05D0

### \u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DD

- **\u05DE\u05DC\u05D7\u05DE\u05EA \u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DD**: \u05E0\u05D5\u05E9\u05D0 \u05E8\u05D2\u05D9\u05E9 \u05D1\u05D9\u05D5\u05EA\u05E8. \u05DC\u05D0 \u05D1\u05D3\u05D9\u05D7\u05D5\u05EA, \u05DC\u05D0 \u05D4\u05E2\u05E8\u05D5\u05EA, \u05DB\u05DC\u05D5\u05DD
- **\u05D2\u05D0\u05D5\u05D5\u05D4 \u05DC\u05D0\u05D5\u05DE\u05D9\u05EA**: \u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DE\u05D9\u05DD \u05D2\u05D0\u05D9\u05DD \u05DE\u05D0\u05D5\u05D3 \u05D1\u05DE\u05D3\u05D9\u05E0\u05D4 \u05D5\u05D1\u05D4\u05D9\u05E1\u05D8\u05D5\u05E8\u05D9\u05D4 \u05E9\u05DC\u05D4\u05DD. \u05EA\u05DB\u05D1\u05D3\u05D5 \u05D0\u05EA \u05D6\u05D4
- **\u05EA\u05E7\u05E9\u05D5\u05E8\u05EA \u05D9\u05E9\u05D9\u05E8\u05D4 \u05D9\u05D5\u05EA\u05E8**: \u05D1\u05D4\u05E9\u05D5\u05D5\u05D0\u05D4 \u05DC\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3 \u05D5\u05DC\u05D0\u05D5\u05E1, \u05D5\u05D9\u05D9\u05D8\u05E0\u05D0\u05DE\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8 \u05D9\u05E9\u05D9\u05E8\u05D9\u05DD. \u05D0\u05D1\u05DC \u05E2\u05D3\u05D9\u05D9\u05DF -- \u05D1\u05E0\u05D9\u05DE\u05D5\u05E1
- **\u05D0\u05D5\u05E4\u05E0\u05D5\u05E2\u05D9\u05DD**: \u05D4\u05DD \u05D1\u05DB\u05DC \u05DE\u05E7\u05D5\u05DD. \u05D1\u05E8\u05D7\u05D5\u05D1, \u05E2\u05DC \u05D4\u05DE\u05D3\u05E8\u05DB\u05D4, \u05D1\u05E0\u05D9\u05D2\u05D5\u05D3 \u05DC\u05DB\u05D9\u05D5\u05D5\u05DF. \u05EA\u05E1\u05EA\u05DB\u05DC\u05D5 \u05DC\u05DB\u05DC \u05D4\u05E6\u05D3\u05D3\u05D9\u05DD, \u05DB\u05DC \u05D4\u05D6\u05DE\u05DF

## 10 \u05D8\u05E2\u05D5\u05D9\u05D5\u05EA \u05E9\u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05DD \u05E2\u05D5\u05E9\u05D9\u05DD (\u05D5\u05D0\u05D9\u05DA \u05DC\u05D4\u05D9\u05DE\u05E0\u05E2 \u05DE\u05D4\u05DF)

1. **\u05DC\u05E6\u05E2\u05D5\u05E7 \u05D0\u05D5 \u05DC\u05D4\u05E8\u05D9\u05DD \u05E7\u05D5\u05DC**: \u05D0\u05E3 \u05E4\u05E2\u05DD \u05DC\u05D0 \u05E2\u05D5\u05D1\u05D3. \u05D0\u05E3 \u05E4\u05E2\u05DD. \u05D4\u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD \u05D9\u05D9\u05E1\u05D2\u05E8\u05D5 \u05DC\u05D2\u05DE\u05E8\u05D9
2. **\u05DC\u05D6\u05DC\u05D6\u05DC \u05D1\u05D3\u05EA**: \u05E2\u05D1\u05D9\u05E8\u05D4 \u05D7\u05DE\u05D5\u05E8\u05D4 \u05E9\u05D9\u05DB\u05D5\u05DC\u05D4 \u05DC\u05D2\u05E8\u05D5\u05E8 \u05DE\u05D0\u05E1\u05E8 \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3
3. **\u05E0\u05E9\u05D9\u05E7\u05D5\u05EA \u05D5\u05D7\u05D9\u05D1\u05D5\u05E7\u05D9\u05DD \u05D1\u05E6\u05D9\u05D1\u05D5\u05E8**: \u05E4\u05D4 \u05D6\u05D4 \u05DC\u05D0 \u05E7\u05D5\u05DC\u05E0\u05D9 \u05DB\u05DE\u05D5 \u05D1\u05D9\u05E9\u05E8\u05D0\u05DC. \u05E9\u05DE\u05E8\u05D5 \u05D0\u05EA \u05D6\u05D4 \u05DC\u05E4\u05E8\u05D8\u05D9
4. **\u05DB\u05D9\u05D5\u05D5\u05DF \u05E8\u05D2\u05DC\u05D9\u05D9\u05DD**: \u05DC\u05D0 \u05DC\u05DB\u05D9\u05D5\u05D5\u05DF \u05D1\u05D5\u05D3\u05D4\u05D4, \u05DC\u05D0 \u05DC\u05DB\u05D9\u05D5\u05D5\u05DF \u05D0\u05E0\u05E9\u05D9\u05DD, \u05DC\u05D0 \u05DC\u05DB\u05D9\u05D5\u05D5\u05DF \u05DE\u05E7\u05D3\u05E9\u05D9\u05DD
5. **\u05DC\u05D9\u05D8\u05D5\u05E3 \u05E8\u05D0\u05E9\u05D9\u05DD**: \u05D2\u05DD \u05E9\u05DC \u05D9\u05DC\u05D3\u05D9\u05DD \u05D7\u05DE\u05D5\u05D3\u05D9\u05DD. \u05EA\u05E9\u05D0\u05DC\u05D5 \u05D0\u05EA \u05D4\u05D4\u05D5\u05E8\u05D9\u05DD \u05D5\u05EA\u05DB\u05D1\u05D3\u05D5 \u05D0\u05DD \u05D0\u05D5\u05DE\u05E8\u05D9\u05DD \u05DC\u05D0
6. **\u05D2\u05D5\u05E4\u05D9\u05D9\u05D4 \u05D5\u05DE\u05DB\u05E0\u05E1\u05D9\u05D9\u05DD \u05E7\u05E6\u05E8\u05D9\u05DD \u05D1\u05DE\u05E7\u05D3\u05E9**: \u05DC\u05D1\u05D5\u05E9 \u05E6\u05E0\u05D5\u05E2 \u05D4\u05D5\u05D0 \u05DC\u05D0 \u05D0\u05D5\u05E4\u05E6\u05D9\u05D4 -- \u05D4\u05D5\u05D0 \u05EA\u05E0\u05D0\u05D9 \u05DB\u05E0\u05D9\u05E1\u05D4
7. **\u05D3\u05D9\u05D1\u05D5\u05E8 \u05D7\u05D6\u05E7 \u05D5\u05E8\u05D5\u05E2\u05E9**: \u05D1\u05DE\u05D9\u05D5\u05D7\u05D3 \u05D1\u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05E9\u05E7\u05D8\u05D9\u05DD, \u05DE\u05E7\u05D3\u05E9\u05D9\u05DD, \u05D5\u05D1\u05EA\u05D7\u05D1\u05D5\u05E8\u05D4 \u05E6\u05D9\u05D1\u05D5\u05E8\u05D9\u05EA
8. **\u05DC\u05E1\u05E8\u05D1 \u05DC\u05D0\u05D5\u05DB\u05DC**: \u05D2\u05DD \u05D0\u05DD \u05DC\u05D0 \u05DE\u05DB\u05D9\u05E8\u05D9\u05DD -- \u05D8\u05E2\u05D9\u05DE\u05D4 \u05E7\u05D8\u05E0\u05D4 \u05DE\u05E8\u05D0\u05D4 \u05DB\u05D1\u05D5\u05D3
9. **\u05DC\u05D4\u05D9\u05DB\u05E0\u05E1 \u05E2\u05DD \u05E0\u05E2\u05DC\u05D9\u05D9\u05DD**: \u05EA\u05E1\u05EA\u05DB\u05DC\u05D5 \u05E2\u05DC \u05D4\u05DB\u05E0\u05D9\u05E1\u05D4 -- \u05D9\u05E9 \u05E0\u05E2\u05DC\u05D9\u05D9\u05DD? \u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD
10. **\u05DC\u05D0 \u05DC\u05DB\u05D1\u05D3 \u05DE\u05D1\u05D5\u05D2\u05E8\u05D9\u05DD**: \u05EA\u05DE\u05D9\u05D3 \u05EA\u05E0\u05D5 \u05DB\u05D1\u05D5\u05D3 \u05DC\u05D0\u05E0\u05E9\u05D9\u05DD \u05DE\u05D1\u05D5\u05D2\u05E8\u05D9\u05DD \u05DE\u05DB\u05DD

## \u05DC\u05D0 \u05D1\u05D8\u05D5\u05D7\u05D9\u05DD \u05DE\u05D4 \u05DC\u05E2\u05E9\u05D5\u05EA? \u05D9\u05E9 \u05DB\u05DC\u05DC \u05E4\u05E9\u05D5\u05D8

- **\u05EA\u05E1\u05EA\u05DB\u05DC\u05D5 \u05E1\u05D1\u05D9\u05D1**: \u05DE\u05D4 \u05D4\u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD \u05E2\u05D5\u05E9\u05D9\u05DD? \u05EA\u05E2\u05E9\u05D5 \u05DB\u05DE\u05D5\u05D4\u05DD
- **\u05EA\u05E9\u05D0\u05DC\u05D5**: \u05D0\u05EA \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA, \u05D0\u05EA \u05D4\u05E6\u05D5\u05D5\u05EA \u05D1\u05DE\u05DC\u05D5\u05DF, \u05D0\u05EA \u05DE\u05D9 \u05E9\u05E0\u05E8\u05D0\u05D4 \u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9
- **\u05D8\u05E2\u05D9\u05EA\u05DD? \u05EA\u05EA\u05E0\u05E6\u05DC\u05D5**: \u05D7\u05D9\u05D5\u05DA + \u05D4\u05E0\u05D4\u05D5\u05DF = \u05E1\u05DC\u05D9\u05D7\u05D4 \u05DE\u05E7\u05D5\u05D1\u05DC\u05EA
- **\u05D7\u05D9\u05D9\u05DB\u05D5**: \u05D4\u05DE\u05E4\u05EA\u05D7 \u05D4\u05D0\u05D5\u05E0\u05D9\u05D1\u05E8\u05E1\u05DC\u05D9 \u05D1\u05DB\u05DC \u05DE\u05E7\u05D5\u05DD \u05D1\u05D0\u05E1\u05D9\u05D4
- **\u05D4\u05DB\u05D9\u05E8\u05D5 \u05E9\u05D0\u05EA\u05DD \u05DC\u05D5\u05DE\u05D3\u05D9\u05DD**: \u05E2\u05E0\u05D5\u05D5\u05D4 \u05D0\u05DE\u05D9\u05EA\u05D9\u05EA \u05E4\u05D5\u05EA\u05D7\u05EA \u05D3\u05DC\u05EA\u05D5\u05EA

## \u05D4\u05D4\u05DB\u05E0\u05D4 \u05D4\u05EA\u05E8\u05D1\u05D5\u05EA\u05D9\u05EA \u05E9\u05DC\u05E0\u05D5 \u05D1-WIRO 4x4

\u05D1\u05DB\u05DC \u05D8\u05D9\u05D5\u05DC \u05D0\u05E0\u05D7\u05E0\u05D5 \u05D3\u05D5\u05D0\u05D2\u05D9\u05DD \u05E9\u05EA\u05D2\u05D9\u05E2\u05D5 \u05DE\u05D5\u05DB\u05E0\u05D9\u05DD:
- \u05EA\u05D3\u05E8\u05D9\u05DA \u05DE\u05E7\u05D9\u05E3 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D8\u05D9\u05D5\u05DC \u05E2\u05DC \u05D4\u05DB\u05DC\u05DC\u05D9\u05DD \u05D4\u05EA\u05E8\u05D1\u05D5\u05EA\u05D9\u05D9\u05DD \u05E9\u05DC \u05DB\u05DC \u05D0\u05D6\u05D5\u05E8
- \u05DC\u05D9\u05D5\u05D5\u05D9 \u05D5\u05D4\u05D3\u05E8\u05DB\u05D4 \u05D1\u05D6\u05DE\u05DF \u05D1\u05D9\u05E7\u05D5\u05E8\u05D9\u05DD \u05D1\u05DB\u05E4\u05E8\u05D9\u05DD \u05D5\u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05E7\u05D3\u05D5\u05E9\u05D9\u05DD
- \u05D4\u05DE\u05D3\u05E8\u05D9\u05DB\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5 \u05D3\u05D5\u05D1\u05E8\u05D9 \u05D4\u05E9\u05E4\u05D4 \u05D4\u05DE\u05E7\u05D5\u05DE\u05D9\u05EA \u05D5\u05DE\u05DB\u05D9\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05E7\u05D5\u05D3\u05D9\u05DD
- \u05E2\u05D6\u05E8\u05D4 \u05D1\u05EA\u05E7\u05E9\u05D5\u05E8\u05EA \u05E2\u05DD \u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD -- \u05EA\u05E8\u05D2\u05D5\u05DD, \u05D4\u05E1\u05D1\u05E8\u05D9\u05DD, \u05D2\u05D9\u05E9\u05D5\u05E8 \u05EA\u05E8\u05D1\u05D5\u05EA\u05D9
- \u05D3\u05D5\u05D2\u05DE\u05D4 \u05D0\u05D9\u05E9\u05D9\u05EA -- \u05D4\u05DE\u05D3\u05E8\u05D9\u05DB\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5 \u05DE\u05E8\u05D0\u05D9\u05DD \u05D0\u05D9\u05DA \u05DE\u05EA\u05E0\u05D4\u05D2\u05D9\u05DD \u05E0\u05DB\u05D5\u05DF

## \u05E9\u05D5\u05E8\u05D4 \u05EA\u05D7\u05EA\u05D5\u05E0\u05D4

\u05DC\u05D0 \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA \u05DE\u05D5\u05E9\u05DC\u05DE\u05D9\u05DD -- \u05E6\u05E8\u05D9\u05DA \u05DC\u05E0\u05E1\u05D5\u05EA. \u05D4\u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD \u05D1\u05D0\u05D9\u05E0\u05D3\u05D5\u05E1\u05D9\u05DF \u05DE\u05E2\u05E8\u05D9\u05DB\u05D9\u05DD \u05DE\u05D0\u05D5\u05D3 \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05E9\u05E2\u05D5\u05E9\u05D9\u05DD \u05DE\u05D0\u05DE\u05E5 \u05DC\u05D4\u05D1\u05D9\u05DF \u05D0\u05EA \u05D4\u05EA\u05E8\u05D1\u05D5\u05EA \u05E9\u05DC\u05D4\u05DD, \u05D2\u05DD \u05D0\u05DD \u05D8\u05D5\u05E2\u05D9\u05DD \u05DC\u05E4\u05E2\u05DE\u05D9\u05DD. \u05D7\u05D9\u05D5\u05DA, \u05E2\u05E0\u05D5\u05D5\u05D4, \u05D5\u05DB\u05D1\u05D5\u05D3 -- \u05E9\u05DC\u05D5\u05E9\u05EA \u05D4\u05DE\u05D9\u05DC\u05D9\u05DD \u05D4\u05D0\u05DC\u05D4 \u05D9\u05E9\u05E0\u05D5 \u05DC\u05DB\u05DD \u05D0\u05EA \u05D4\u05D8\u05D9\u05D5\u05DC \u05DE\u05E7\u05E6\u05D4 \u05DC\u05E7\u05E6\u05D4.

**\u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05D4\u05D2\u05D9\u05E2 \u05DE\u05D5\u05DB\u05E0\u05D9\u05DD?** \u05D3\u05D1\u05E8\u05D5 \u05D0\u05D9\u05EA\u05E0\u05D5 \u05D5\u05E0\u05D3\u05D0\u05D2 \u05E9\u05EA\u05DB\u05D9\u05E8\u05D5 \u05D0\u05EA \u05D4\u05EA\u05E8\u05D1\u05D5\u05EA \u05DC\u05E2\u05D5\u05DE\u05E7 \u05DC\u05E4\u05E0\u05D9 \u05E9\u05DE\u05D2\u05D9\u05E2\u05D9\u05DD.`
      )
    },
    ...getAdditionalHardcodedPosts(t2)
  };
}

// server/seoMiddleware.ts
init_packages();

// shared/tourSeoOverrides.ts
var TOUR_SEO_OVERRIDES = {
  "doi-inthanon-roof-of-thailand": {
    title: "Private Doi Inthanon Tour from Chiang Mai \u2014 Roof of Thailand 4x4",
    description: "Private Doi Inthanon tour to Thailand's 2,565m peak, Pha Dok Siew trail, a Karen village coffee farm, and Wachirathan Waterfall."
  },
  "mae-wang-jungle-wilderness": {
    title: "Mae Wang Jungle 4x4 Adventure \u2014 Private Tour from Chiang Mai",
    description: "Plan a private Mae Wang 4x4 day from Chiang Mai with jungle tracks, river scenery and Pha Chor. Confirm access and optional activities before booking."
  }
};
function resolveTourSeoMeta(slug, fallback) {
  return TOUR_SEO_OVERRIDES[slug] ?? fallback;
}

// shared/aboutContent.ts
var ABOUT_CONTENT = {
  bio: {
    en: "Wiro founded WIRO 4x4 and serves as the primary guide for most tours. He speaks fluent Hebrew and has extensive experience guiding Israeli travelers, helping Hebrew-speaking guests understand the places and practical details along the route.",
    he: "\u05D5\u05D9\u05E8\u05D5 \u05D9\u05D9\u05E1\u05D3 \u05D0\u05EA WIRO 4x4 \u05D5\u05DE\u05E9\u05DE\u05E9 \u05DB\u05DE\u05D3\u05E8\u05D9\u05DA \u05D4\u05E8\u05D0\u05E9\u05D9 \u05D1\u05E8\u05D5\u05D1 \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD. \u05D4\u05D5\u05D0 \u05D3\u05D5\u05D1\u05E8 \u05E2\u05D1\u05E8\u05D9\u05EA \u05E9\u05D5\u05D8\u05E4\u05EA \u05D5\u05D1\u05E2\u05DC \u05E0\u05D9\u05E1\u05D9\u05D5\u05DF \u05E8\u05D1 \u05D1\u05D4\u05D3\u05E8\u05DB\u05EA \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05DD, \u05D5\u05DE\u05E1\u05D9\u05D9\u05E2 \u05DC\u05D0\u05D5\u05E8\u05D7\u05D9\u05DD \u05D3\u05D5\u05D1\u05E8\u05D9 \u05E2\u05D1\u05E8\u05D9\u05EA \u05DC\u05D4\u05D1\u05D9\u05DF \u05D0\u05EA \u05D4\u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05D5\u05D0\u05EA \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD \u05D4\u05DE\u05E2\u05E9\u05D9\u05D9\u05DD \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC."
  },
  planning: {
    en: "WIRO focuses on private tours, Hebrew-first support when requested, and WhatsApp-first planning. Share your dates, pickup area, group size and any Shabbat or meal requirements so arrangements can be confirmed before booking.",
    he: "WIRO \u05DE\u05EA\u05DE\u05E7\u05D3\u05EA \u05D1\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E4\u05E8\u05D8\u05D9\u05D9\u05DD, \u05D1\u05EA\u05DE\u05D9\u05DB\u05D4 \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA \u05DC\u05E4\u05D9 \u05D1\u05E7\u05E9\u05D4 \u05D5\u05D1\u05EA\u05DB\u05E0\u05D5\u05DF \u05E9\u05DE\u05EA\u05D7\u05D9\u05DC \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4. \u05E9\u05DC\u05D7\u05D5 \u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD, \u05D0\u05D6\u05D5\u05E8 \u05D0\u05D9\u05E1\u05D5\u05E3, \u05DE\u05E1\u05E4\u05E8 \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D5\u05E6\u05E8\u05DB\u05D9 \u05E9\u05D1\u05EA \u05D0\u05D5 \u05D0\u05D5\u05DB\u05DC \u05DB\u05D3\u05D9 \u05DC\u05D0\u05E9\u05E8 \u05D0\u05EA \u05D4\u05E1\u05D9\u05D3\u05D5\u05E8\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4."
  },
  tours: {
    en: "Compare the complete Chiang Mai 4x4 tour collection, including the private Doi Inthanon and Mae Wang routes.",
    he: "\u05D4\u05E9\u05D5\u05D5 \u05D1\u05D9\u05DF \u05DB\u05DC \u05D8\u05D9\u05D5\u05DC\u05D9 \u05D4-4x4 \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9, \u05DB\u05D5\u05DC\u05DC \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05D4\u05E4\u05E8\u05D8\u05D9\u05D9\u05DD \u05DC\u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF \u05D5\u05DC\u05DE\u05D0\u05D4 \u05D5\u05D5\u05D0\u05E0\u05D2."
  }
};

// shared/commercialLandingContent.ts
var sharedIncluded = [
  {
    en: "Private 4x4 vehicle, driver-guide, fuel, and basic tour insurance",
    he: "\u05E8\u05DB\u05D1 4x4 \u05E4\u05E8\u05D8\u05D9, \u05E0\u05D4\u05D2-\u05DE\u05D3\u05E8\u05D9\u05DA, \u05D3\u05DC\u05E7 \u05D5\u05D1\u05D9\u05D8\u05D5\u05D7 \u05D8\u05D9\u05D5\u05DC \u05D1\u05E1\u05D9\u05E1\u05D9"
  },
  {
    en: "Route planning and pickup from Chiang Mai city centre or most nearby areas",
    he: "\u05EA\u05DB\u05E0\u05D5\u05DF \u05DE\u05E1\u05DC\u05D5\u05DC \u05D5\u05D0\u05D9\u05E1\u05D5\u05E3 \u05DE\u05DE\u05E8\u05DB\u05D6 \u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05D0\u05D5 \u05DE\u05E8\u05D5\u05D1 \u05D4\u05D0\u05D6\u05D5\u05E8\u05D9\u05DD \u05D4\u05E7\u05E8\u05D5\u05D1\u05D9\u05DD"
  },
  {
    en: "Flexible stops and a pace agreed for your private group",
    he: "\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D2\u05DE\u05D9\u05E9\u05D5\u05EA \u05D5\u05E7\u05E6\u05D1 \u05E9\u05DE\u05D5\u05EA\u05D0\u05DD \u05DE\u05E8\u05D0\u05E9 \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05D4\u05E4\u05E8\u05D8\u05D9\u05EA \u05E9\u05DC\u05DB\u05DD"
  }
];
var sharedExcluded = [
  {
    en: "Attraction or national-park entry fees unless your quote says otherwise",
    he: "\u05D3\u05DE\u05D9 \u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05D0\u05D8\u05E8\u05E7\u05E6\u05D9\u05D5\u05EA \u05D0\u05D5 \u05DC\u05E4\u05D0\u05E8\u05E7\u05D9\u05DD \u05DC\u05D0\u05D5\u05DE\u05D9\u05D9\u05DD, \u05D0\u05DC\u05D0 \u05D0\u05DD \u05E0\u05DB\u05EA\u05D1 \u05D0\u05D7\u05E8\u05EA \u05D1\u05D4\u05E6\u05E2\u05D4"
  },
  {
    en: "Meals, accommodation, and services not confirmed in your written plan",
    he: "\u05D0\u05E8\u05D5\u05D7\u05D5\u05EA, \u05DC\u05D9\u05E0\u05D4 \u05D5\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD \u05E9\u05DC\u05D0 \u05D0\u05D5\u05E9\u05E8\u05D5 \u05D1\u05EA\u05DB\u05E0\u05D9\u05EA \u05D4\u05DB\u05EA\u05D5\u05D1\u05D4 \u05E9\u05DC\u05DB\u05DD"
  },
  {
    en: "Pickup outside the standard area; we confirm any extra transport cost first",
    he: "\u05D0\u05D9\u05E1\u05D5\u05E3 \u05DE\u05D7\u05D5\u05E5 \u05DC\u05D0\u05D6\u05D5\u05E8 \u05D4\u05E8\u05D2\u05D9\u05DC; \u05DB\u05DC \u05E2\u05DC\u05D5\u05EA \u05D4\u05E1\u05E2\u05D4 \u05E0\u05D5\u05E1\u05E4\u05EA \u05EA\u05D0\u05D5\u05E9\u05E8 \u05DE\u05E8\u05D0\u05E9"
  }
];
var COMMERCIAL_LANDING_CONTENT = {
  kosher: {
    intent: "kosher",
    paths: COMMERCIAL_SEO_BY_INTENT.kosher.paths,
    sourceCodes: { en: "KOSHER-PAGE-EN", he: "KOSHER-PAGE-HE" },
    metaTitle: {
      en: COMMERCIAL_SEO_BY_INTENT.kosher.metadata.en.title,
      he: COMMERCIAL_SEO_BY_INTENT.kosher.metadata.he.title
    },
    metaDescription: {
      en: COMMERCIAL_SEO_BY_INTENT.kosher.metadata.en.description,
      he: COMMERCIAL_SEO_BY_INTENT.kosher.metadata.he.description
    },
    eyebrow: {
      en: "Kosher-aware expedition planning",
      he: "\u05EA\u05DB\u05E0\u05D5\u05DF \u05D8\u05D9\u05D5\u05DC \u05E9\u05DE\u05EA\u05D7\u05E9\u05D1 \u05D1\u05DB\u05E9\u05E8\u05D5\u05EA"
    },
    h1: {
      en: "Kosher-Friendly Tours in Chiang Mai",
      he: "\u05D8\u05D9\u05D5\u05DC\u05D9 \u05D2\u05F3\u05D9\u05E4\u05D9\u05DD \u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9\u05D9\u05DD \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA"
    },
    intro: {
      en: "A private 4x4 day for Jewish and Israeli travelers who want food, timing, and route decisions checked before booking\u2014not improvised on the road.",
      he: "\u05D9\u05D5\u05DD 4x4 \u05E4\u05E8\u05D8\u05D9 \u05DC\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D9\u05D4\u05D5\u05D3\u05D9\u05DD \u05D5\u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05DD \u05E9\u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DE\u05E8\u05D0\u05E9 \u05D0\u05EA \u05D4\u05D0\u05D5\u05DB\u05DC, \u05D4\u05D6\u05DE\u05E0\u05D9\u05DD \u05D5\u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u2014 \u05D5\u05DC\u05D0 \u05DC\u05D0\u05DC\u05EA\u05E8 \u05EA\u05D5\u05DA \u05DB\u05D3\u05D9 \u05D4\u05D8\u05D9\u05D5\u05DC."
    },
    audience: {
      en: "Best for families and small private groups who need kosher-friendly options, prayer breaks, or Shabbat-sensitive scheduling.",
      he: "\u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05D5\u05DC\u05E7\u05D1\u05D5\u05E6\u05D5\u05EA \u05E4\u05E8\u05D8\u05D9\u05D5\u05EA \u05E7\u05D8\u05E0\u05D5\u05EA \u05E9\u05E6\u05E8\u05D9\u05DB\u05D5\u05EA \u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9\u05D5\u05EA \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA, \u05D4\u05E4\u05E1\u05E7\u05D5\u05EA \u05DC\u05EA\u05E4\u05D9\u05DC\u05D4 \u05D0\u05D5 \u05EA\u05DB\u05E0\u05D5\u05DF \u05E9\u05DE\u05EA\u05D7\u05E9\u05D1 \u05D1\u05E9\u05D1\u05EA."
    },
    heroImage: COMMERCIAL_SEO_BY_INTENT.kosher.heroImage,
    heroAlt: {
      en: "Packed kosher-friendly meal options prepared for a WIRO 4x4 day trip",
      he: "\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D0\u05D5\u05DB\u05DC \u05D0\u05E8\u05D5\u05D6\u05D5\u05EA \u05D5\u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9\u05D5\u05EA \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA \u05DC\u05D8\u05D9\u05D5\u05DC \u05D9\u05D5\u05DD \u05E9\u05DC WIRO 4x4"
    },
    duration: { en: "5\u201310 hours", he: "5\u201310 \u05E9\u05E2\u05D5\u05EA" },
    pickup: {
      en: "Chiang Mai city-centre hotels and most nearby areas; ask us to confirm an address outside the usual zone.",
      he: "\u05DE\u05DC\u05D5\u05E0\u05D5\u05EA \u05D1\u05DE\u05E8\u05DB\u05D6 \u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05D5\u05E8\u05D5\u05D1 \u05D4\u05D0\u05D6\u05D5\u05E8\u05D9\u05DD \u05D4\u05E7\u05E8\u05D5\u05D1\u05D9\u05DD; \u05DC\u05DB\u05EA\u05D5\u05D1\u05EA \u05DE\u05D7\u05D5\u05E5 \u05DC\u05D0\u05D6\u05D5\u05E8 \u05D4\u05E8\u05D2\u05D9\u05DC \u05E0\u05D1\u05D3\u05D5\u05E7 \u05DE\u05E8\u05D0\u05E9."
    },
    groupSize: {
      en: "1\u20136 guests per vehicle. Larger groups can use multiple vehicles after a custom check.",
      he: "1\u20136 \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D1\u05E8\u05DB\u05D1. \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05D2\u05D3\u05D5\u05DC\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05EA\u05D0\u05DD \u05DB\u05DE\u05D4 \u05E8\u05DB\u05D1\u05D9\u05DD \u05DC\u05D0\u05D7\u05E8 \u05D1\u05D3\u05D9\u05E7\u05D4 \u05E4\u05E8\u05D8\u05E0\u05D9\u05EA."
    },
    familySuitability: {
      en: "Children are welcome. We adjust walking, breaks, and route length to ages and mobility shared before confirmation.",
      he: "\u05D9\u05DC\u05D3\u05D9\u05DD \u05DE\u05D5\u05D6\u05DE\u05E0\u05D9\u05DD. \u05E0\u05EA\u05D0\u05D9\u05DD \u05D4\u05DC\u05D9\u05DB\u05D4, \u05D4\u05E4\u05E1\u05E7\u05D5\u05EA \u05D5\u05D0\u05D5\u05E8\u05DA \u05DE\u05E1\u05DC\u05D5\u05DC \u05DC\u05D2\u05D9\u05DC\u05D9\u05DD \u05D5\u05DC\u05E0\u05D9\u05D9\u05D3\u05D5\u05EA \u05E9\u05EA\u05DE\u05E1\u05E8\u05D5 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D0\u05D9\u05E9\u05D5\u05E8."
    },
    planningBoundary: {
      en: "Kosher-friendly does not mean every remote stop is certified. Tell us your kashrut level. We confirm feasible providers, sealed items, or packed-meal options. We do not drive during Shabbat; timing and Hebrew-guide availability must be confirmed for your date.",
      he: "\u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9 \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA \u05D0\u05D9\u05E0\u05D5 \u05D0\u05D5\u05DE\u05E8 \u05E9\u05DB\u05DC \u05E2\u05E6\u05D9\u05E8\u05D4 \u05DE\u05E8\u05D5\u05D7\u05E7\u05EA \u05DE\u05D7\u05D6\u05D9\u05E7\u05D4 \u05EA\u05E2\u05D5\u05D3\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA. \u05E1\u05E4\u05E8\u05D5 \u05DC\u05E0\u05D5 \u05D0\u05EA \u05E8\u05DE\u05EA \u05D4\u05DB\u05E9\u05E8\u05D5\u05EA, \u05D5\u05E0\u05D0\u05E9\u05E8 \u05E1\u05E4\u05E7\u05D9\u05DD \u05D0\u05E4\u05E9\u05E8\u05D9\u05D9\u05DD, \u05DE\u05D5\u05E6\u05E8\u05D9\u05DD \u05E1\u05D2\u05D5\u05E8\u05D9\u05DD \u05D0\u05D5 \u05D0\u05E8\u05D5\u05D7\u05D4 \u05D0\u05E8\u05D5\u05D6\u05D4. \u05D0\u05D9\u05E0\u05E0\u05D5 \u05E0\u05D5\u05E1\u05E2\u05D9\u05DD \u05D1\u05E9\u05D1\u05EA; \u05D9\u05E9 \u05DC\u05D0\u05E9\u05E8 \u05DE\u05E8\u05D0\u05E9 \u05D0\u05EA \u05D4\u05D6\u05DE\u05E0\u05D9\u05DD \u05D5\u05D0\u05EA \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA."
    },
    itinerary: [
      {
        title: { en: "Mae Kampong", he: "\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2" },
        detail: {
          en: "Mountain village, viewpoints, and flexible food timing on a 5\u20137 hour day.",
          he: "\u05DB\u05E4\u05E8 \u05D4\u05E8\u05E8\u05D9, \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05D5\u05EA\u05D6\u05DE\u05D5\u05DF \u05D0\u05D5\u05DB\u05DC \u05D2\u05DE\u05D9\u05E9 \u05D1\u05D9\u05D5\u05DD \u05E9\u05DC 5\u20137 \u05E9\u05E2\u05D5\u05EA."
        }
      },
      {
        title: { en: "Doi Inthanon", he: "\u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF" },
        detail: {
          en: "A 7\u20138 hour mountain day with a packed-meal plan agreed before departure.",
          he: "\u05D9\u05D5\u05DD \u05D4\u05E8\u05E8\u05D9 \u05E9\u05DC 7\u20138 \u05E9\u05E2\u05D5\u05EA \u05E2\u05DD \u05EA\u05DB\u05E0\u05D5\u05DF \u05D0\u05E8\u05D5\u05D7\u05D4 \u05D0\u05E8\u05D5\u05D6\u05D4 \u05E9\u05E1\u05D5\u05D2\u05E8\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D9\u05E6\u05D9\u05D0\u05D4."
        }
      },
      {
        title: {
          en: "Sticky Waterfalls & Mae Rim",
          he: "\u05D4\u05DE\u05E4\u05DC\u05D9\u05DD \u05D4\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD \u05D5\u05DE\u05D0\u05D4 \u05E8\u05D9\u05DD"
        },
        detail: {
          en: "A family-paced 7\u20138 hour route with stops chosen around your food and mobility needs.",
          he: "\u05DE\u05E1\u05DC\u05D5\u05DC \u05E9\u05DC 7\u20138 \u05E9\u05E2\u05D5\u05EA \u05D1\u05E7\u05E6\u05D1 \u05DE\u05E9\u05E4\u05D7\u05EA\u05D9, \u05E2\u05DD \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05DC\u05E4\u05D9 \u05E6\u05E8\u05DB\u05D9 \u05D4\u05D0\u05D5\u05DB\u05DC \u05D5\u05D4\u05E0\u05D9\u05D9\u05D3\u05D5\u05EA \u05E9\u05DC\u05DB\u05DD."
        }
      }
    ],
    included: sharedIncluded,
    excluded: sharedExcluded,
    relatedTours: [
      {
        href: "/tours/doi-inthanon-roof-of-thailand",
        label: {
          en: "Doi Inthanon route details",
          he: "\u05E4\u05E8\u05D8\u05D9 \u05DE\u05E1\u05DC\u05D5\u05DC \u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF"
        }
      },
      {
        href: "/tours/mae-kampong-hidden-village",
        label: { en: "Mae Kampong route details", he: "\u05E4\u05E8\u05D8\u05D9 \u05DE\u05E1\u05DC\u05D5\u05DC \u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2" }
      }
    ],
    whatsappMessage: {
      en: "Hi WIRO 4x4, we are planning a kosher-friendly private tour. Dates: __ Group size and ages: __ Pickup hotel: __ Kashrut level: __ Shabbat or Hebrew needs: __",
      he: "\u05E9\u05DC\u05D5\u05DD WIRO 4x4, \u05D0\u05E0\u05D7\u05E0\u05D5 \u05DE\u05EA\u05DB\u05E0\u05E0\u05D9\u05DD \u05D8\u05D9\u05D5\u05DC \u05E4\u05E8\u05D8\u05D9 \u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9 \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA. \u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD: __ \u05DE\u05E1\u05E4\u05E8 \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D5\u05D2\u05D9\u05DC\u05D9\u05DD: __ \u05DE\u05DC\u05D5\u05DF \u05DC\u05D0\u05D9\u05E1\u05D5\u05E3: __ \u05E8\u05DE\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA: __ \u05E6\u05E8\u05DB\u05D9 \u05E9\u05D1\u05EA \u05D0\u05D5 \u05E2\u05D1\u05E8\u05D9\u05EA: __"
    },
    whatsappLabel: {
      en: "Check kosher-tour availability on WhatsApp",
      he: "\u05D1\u05D3\u05D9\u05E7\u05EA \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05DC\u05D8\u05D9\u05D5\u05DC \u05DB\u05E9\u05E8 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4"
    }
  },
  hebrewGuide: {
    intent: "hebrewGuide",
    paths: COMMERCIAL_SEO_BY_INTENT.hebrewGuide.paths,
    sourceCodes: { en: "HEBREW-GUIDE-EN", he: "HEBREW-GUIDE-HE" },
    metaTitle: {
      en: COMMERCIAL_SEO_BY_INTENT.hebrewGuide.metadata.en.title,
      he: COMMERCIAL_SEO_BY_INTENT.hebrewGuide.metadata.he.title
    },
    metaDescription: {
      en: COMMERCIAL_SEO_BY_INTENT.hebrewGuide.metadata.en.description,
      he: COMMERCIAL_SEO_BY_INTENT.hebrewGuide.metadata.he.description
    },
    eyebrow: {
      en: "Local routes, explained in Hebrew",
      he: "\u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD, \u05D1\u05D4\u05E1\u05D1\u05E8 \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA"
    },
    h1: {
      en: "Hebrew-Speaking Guide in Chiang Mai",
      he: "\u05DE\u05D3\u05E8\u05D9\u05DA \u05D3\u05D5\u05D1\u05E8 \u05E2\u05D1\u05E8\u05D9\u05EA \u05D1\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9"
    },
    intro: {
      en: "Plan a private Northern Thailand day with clear Hebrew communication from the first route decision to the final pickup time.",
      he: "\u05EA\u05DB\u05E0\u05E0\u05D5 \u05D9\u05D5\u05DD \u05E4\u05E8\u05D8\u05D9 \u05D1\u05E6\u05E4\u05D5\u05DF \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3 \u05E2\u05DD \u05EA\u05E7\u05E9\u05D5\u05E8\u05EA \u05D1\u05E8\u05D5\u05E8\u05D4 \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA \u2014 \u05DE\u05D1\u05D7\u05D9\u05E8\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D5\u05E2\u05D3 \u05E9\u05E2\u05EA \u05D4\u05D0\u05D9\u05E1\u05D5\u05E3 \u05D4\u05E1\u05D5\u05E4\u05D9\u05EA."
    },
    audience: {
      en: "For Israeli families, couples, and small groups who want local context and practical decisions explained in Hebrew.",
      he: "\u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05D5\u05EA, \u05D6\u05D5\u05D2\u05D5\u05EA \u05D5\u05E7\u05D1\u05D5\u05E6\u05D5\u05EA \u05E7\u05D8\u05E0\u05D5\u05EA \u05E9\u05E8\u05D5\u05E6\u05D9\u05DD \u05D4\u05E7\u05E9\u05E8 \u05DE\u05E7\u05D5\u05DE\u05D9 \u05D5\u05D4\u05D7\u05DC\u05D8\u05D5\u05EA \u05DE\u05E2\u05E9\u05D9\u05D5\u05EA \u05D1\u05D4\u05E1\u05D1\u05E8 \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA."
    },
    heroImage: COMMERCIAL_SEO_BY_INTENT.hebrewGuide.heroImage,
    heroAlt: {
      en: "WIRO guide beside a 4x4 vehicle in Northern Thailand",
      he: "\u05D4\u05DE\u05D3\u05E8\u05D9\u05DA WIRO \u05DC\u05D9\u05D3 \u05E8\u05DB\u05D1 4x4 \u05D1\u05E6\u05E4\u05D5\u05DF \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3"
    },
    duration: { en: "5\u201310 hours", he: "5\u201310 \u05E9\u05E2\u05D5\u05EA" },
    pickup: {
      en: "Chiang Mai city centre and most nearby hotels, with the exact time set after the route is chosen.",
      he: "\u05DE\u05E8\u05DB\u05D6 \u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05D5\u05E8\u05D5\u05D1 \u05D4\u05DE\u05DC\u05D5\u05E0\u05D5\u05EA \u05D4\u05E7\u05E8\u05D5\u05D1\u05D9\u05DD; \u05D4\u05E9\u05E2\u05D4 \u05D4\u05DE\u05D3\u05D5\u05D9\u05E7\u05EA \u05E0\u05E7\u05D1\u05E2\u05EA \u05D0\u05D7\u05E8\u05D9 \u05D1\u05D7\u05D9\u05E8\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC."
    },
    groupSize: {
      en: "1\u20136 guests per vehicle; multiple vehicles require advance coordination.",
      he: "1\u20136 \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D1\u05E8\u05DB\u05D1; \u05DB\u05DE\u05D4 \u05E8\u05DB\u05D1\u05D9\u05DD \u05D3\u05D5\u05E8\u05E9\u05D9\u05DD \u05EA\u05D9\u05D0\u05D5\u05DD \u05DE\u05E8\u05D0\u05E9."
    },
    familySuitability: {
      en: "Suitable for families when we know the children's ages, walking comfort, and preferred pace before the day.",
      he: "\u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05DB\u05E9\u05D0\u05E0\u05D7\u05E0\u05D5 \u05D9\u05D5\u05D3\u05E2\u05D9\u05DD \u05DE\u05E8\u05D0\u05E9 \u05D0\u05EA \u05D2\u05D9\u05DC\u05D9 \u05D4\u05D9\u05DC\u05D3\u05D9\u05DD, \u05E0\u05D5\u05D7\u05D5\u05EA \u05D4\u05D4\u05DC\u05D9\u05DB\u05D4 \u05D5\u05D4\u05E7\u05E6\u05D1 \u05D4\u05DE\u05D5\u05E2\u05D3\u05E3."
    },
    planningBoundary: {
      en: "Hebrew support is subject to guide availability, so confirm it for your exact date. Kosher-friendly meals and Shabbat-sensitive timing are separate planning items and are included only when agreed in writing.",
      he: "\u05D4\u05E9\u05D9\u05E8\u05D5\u05EA \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA \u05EA\u05DC\u05D5\u05D9 \u05D1\u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA, \u05D5\u05DC\u05DB\u05DF \u05E6\u05E8\u05D9\u05DA \u05DC\u05D0\u05E9\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05EA\u05D0\u05E8\u05D9\u05DA \u05D4\u05DE\u05D3\u05D5\u05D9\u05E7. \u05D0\u05D5\u05DB\u05DC \u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9 \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA \u05D5\u05EA\u05DB\u05E0\u05D5\u05DF \u05E9\u05DE\u05EA\u05D7\u05E9\u05D1 \u05D1\u05E9\u05D1\u05EA \u05D4\u05DD \u05E1\u05E2\u05D9\u05E4\u05D9\u05DD \u05E0\u05E4\u05E8\u05D3\u05D9\u05DD \u05D5\u05E0\u05DB\u05DC\u05DC\u05D9\u05DD \u05E8\u05E7 \u05DC\u05D0\u05D7\u05E8 \u05D0\u05D9\u05E9\u05D5\u05E8 \u05DB\u05EA\u05D5\u05D1."
    },
    itinerary: [
      {
        title: { en: "Doi Suthep-Pui", he: "\u05D3\u05D5\u05D9 \u05E1\u05D5\u05D8\u05E4-\u05E4\u05D5\u05D9" },
        detail: {
          en: "A 5\u20137 hour mountain and viewpoint route.",
          he: "\u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05E8\u05D9\u05DD \u05D5\u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05E9\u05DC 5\u20137 \u05E9\u05E2\u05D5\u05EA."
        }
      },
      {
        title: { en: "Mae Kampong", he: "\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2" },
        detail: {
          en: "Village stories, mountain roads, and stops explained in Hebrew.",
          he: "\u05E1\u05D9\u05E4\u05D5\u05E8\u05D9 \u05DB\u05E4\u05E8, \u05D3\u05E8\u05DB\u05D9 \u05D4\u05E8\u05D9\u05DD \u05D5\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D1\u05D4\u05E1\u05D1\u05E8 \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA."
        }
      },
      {
        title: { en: "Samoeng Loop", he: "\u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2" },
        detail: {
          en: "A longer scenic circuit for groups comfortable with an 8\u201310 hour day.",
          he: "\u05DE\u05E1\u05DC\u05D5\u05DC \u05E0\u05D5\u05E4\u05D9 \u05D0\u05E8\u05D5\u05DA \u05DC\u05E7\u05D1\u05D5\u05E6\u05D5\u05EA \u05E9\u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05D4\u05DF \u05D9\u05D5\u05DD \u05E9\u05DC 8\u201310 \u05E9\u05E2\u05D5\u05EA."
        }
      }
    ],
    included: sharedIncluded,
    excluded: sharedExcluded,
    relatedTours: [
      {
        href: "/tours/doi-suthep-pui-beyond-temple",
        label: {
          en: "Doi Suthep-Pui route details",
          he: "\u05E4\u05E8\u05D8\u05D9 \u05DE\u05E1\u05DC\u05D5\u05DC \u05D3\u05D5\u05D9 \u05E1\u05D5\u05D8\u05E4-\u05E4\u05D5\u05D9"
        }
      },
      {
        href: "/tours/samoeng-loop-mountain-circuit",
        label: {
          en: "Samoeng Loop route details",
          he: "\u05E4\u05E8\u05D8\u05D9 \u05DE\u05E1\u05DC\u05D5\u05DC \u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2"
        }
      }
    ],
    planningSection: {
      eyebrow: {
        en: "Private planning for Israeli travelers",
        he: "\u05EA\u05DB\u05E0\u05D5\u05DF \u05E4\u05E8\u05D8\u05D9 \u05DC\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05DD"
      },
      title: {
        en: "Plan a Private Chiang Mai Tour for Your Group",
        he: "\u05EA\u05DB\u05E0\u05E0\u05D5 \u05D8\u05D9\u05D5\u05DC \u05E4\u05E8\u05D8\u05D9 \u05D1\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E9\u05DC\u05DB\u05DD"
      },
      body: {
        en: "WIRO runs private tours only, with route and practical details coordinated on WhatsApp. Wiro is the founder, a fluent Hebrew speaker, and the primary guide for most tours, with extensive experience guiding Israeli travelers. Confirm Hebrew-guide availability for your date, kosher-friendly planning when needed, and Shabbat timing in advance. Mae Wang is the only tour not scheduled on Shabbat because of its remote location.",
        he: "WIRO \u05DE\u05E4\u05E2\u05D9\u05DC\u05D4 \u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E4\u05E8\u05D8\u05D9\u05D9\u05DD \u05D1\u05DC\u05D1\u05D3, \u05D5\u05D0\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05D5\u05D4\u05E4\u05E8\u05D8\u05D9\u05DD \u05D4\u05DE\u05E2\u05E9\u05D9\u05D9\u05DD \u05DE\u05EA\u05D0\u05DE\u05D9\u05DD \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4. \u05D5\u05D9\u05E8\u05D5 \u05D4\u05D5\u05D0 \u05D4\u05DE\u05D9\u05D9\u05E1\u05D3, \u05D3\u05D5\u05D1\u05E8 \u05E2\u05D1\u05E8\u05D9\u05EA \u05E9\u05D5\u05D8\u05E4\u05EA \u05D5\u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05D4\u05E8\u05D0\u05E9\u05D9 \u05D1\u05E8\u05D5\u05D1 \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD, \u05D5\u05D1\u05E2\u05DC \u05E0\u05D9\u05E1\u05D9\u05D5\u05DF \u05E8\u05D1 \u05D1\u05D4\u05D3\u05E8\u05DB\u05EA \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05DD. \u05D9\u05E9 \u05DC\u05D0\u05E9\u05E8 \u05DE\u05E8\u05D0\u05E9 \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05DE\u05D3\u05E8\u05D9\u05DA \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA \u05DC\u05EA\u05D0\u05E8\u05D9\u05DA \u05E9\u05DC\u05DB\u05DD, \u05EA\u05DB\u05E0\u05D5\u05DF \u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9 \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA \u05DC\u05E4\u05D9 \u05D4\u05E6\u05D5\u05E8\u05DA \u05D5\u05EA\u05D6\u05DE\u05D5\u05DF \u05E1\u05D1\u05D9\u05D1 \u05E9\u05D1\u05EA. \u05DE\u05D0\u05D4 \u05D5\u05D5\u05D0\u05E0\u05D2 \u05D4\u05D5\u05D0 \u05D4\u05D8\u05D9\u05D5\u05DC \u05D4\u05D9\u05D7\u05D9\u05D3 \u05E9\u05D0\u05D9\u05E0\u05D5 \u05DE\u05EA\u05D5\u05D6\u05DE\u05DF \u05D1\u05E9\u05D1\u05EA \u05D1\u05D2\u05DC\u05DC \u05DE\u05D9\u05E7\u05D5\u05DE\u05D5 \u05D4\u05DE\u05E8\u05D5\u05D7\u05E7."
      },
      links: [
        {
          href: "/tours",
          label: {
            en: "Compare all Chiang Mai 4x4 tours",
            he: "\u05D4\u05E9\u05D5\u05D5 \u05D1\u05D9\u05DF \u05DB\u05DC \u05D8\u05D9\u05D5\u05DC\u05D9 \u05D4-4x4 \u05D1\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9"
          }
        },
        {
          href: "/tours/doi-inthanon-roof-of-thailand",
          label: {
            en: "Private Doi Inthanon tour",
            he: "\u05D8\u05D9\u05D5\u05DC \u05E4\u05E8\u05D8\u05D9 \u05DC\u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF"
          }
        },
        {
          href: "/tours/mae-wang-jungle-wilderness",
          label: {
            en: "Mae Wang jungle adventure",
            he: "\u05D4\u05E8\u05E4\u05EA\u05E7\u05EA \u05D4\u05D2\u05F3\u05D5\u05E0\u05D2\u05DC \u05D1\u05DE\u05D0\u05D4 \u05D5\u05D5\u05D0\u05E0\u05D2"
          }
        },
        {
          href: "/kosher-tours",
          hrefHe: "/he/kosher-tours-chiang-mai",
          label: {
            en: "Kosher-friendly tour planning",
            he: "\u05EA\u05DB\u05E0\u05D5\u05DF \u05D8\u05D9\u05D5\u05DC \u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9 \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA"
          }
        },
        {
          href: "/about",
          label: { en: "Meet Wiro", he: "\u05D4\u05DB\u05D9\u05E8\u05D5 \u05D0\u05EA \u05D5\u05D9\u05E8\u05D5" }
        }
      ]
    },
    whatsappMessage: {
      en: "Hi WIRO 4x4, we need a Hebrew-speaking guide. Dates: __ Group size and ages: __ Pickup hotel: __ Route ideas: __ Kosher or Shabbat needs: __",
      he: "\u05E9\u05DC\u05D5\u05DD WIRO 4x4, \u05D0\u05E0\u05D7\u05E0\u05D5 \u05E6\u05E8\u05D9\u05DB\u05D9\u05DD \u05DE\u05D3\u05E8\u05D9\u05DA \u05D3\u05D5\u05D1\u05E8 \u05E2\u05D1\u05E8\u05D9\u05EA. \u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD: __ \u05DE\u05E1\u05E4\u05E8 \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D5\u05D2\u05D9\u05DC\u05D9\u05DD: __ \u05DE\u05DC\u05D5\u05DF \u05DC\u05D0\u05D9\u05E1\u05D5\u05E3: __ \u05E8\u05E2\u05D9\u05D5\u05E0\u05D5\u05EA \u05DC\u05DE\u05E1\u05DC\u05D5\u05DC: __ \u05E6\u05E8\u05DB\u05D9 \u05DB\u05E9\u05E8\u05D5\u05EA \u05D0\u05D5 \u05E9\u05D1\u05EA: __"
    },
    whatsappLabel: {
      en: "Check Hebrew-guide availability on WhatsApp",
      he: "\u05D1\u05D3\u05D9\u05E7\u05EA \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05DE\u05D3\u05E8\u05D9\u05DA \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4"
    }
  },
  family: {
    intent: "family",
    paths: COMMERCIAL_SEO_BY_INTENT.family.paths,
    sourceCodes: { en: "FAMILY-PAGE-EN", he: "FAMILY-PAGE-HE" },
    metaTitle: {
      en: COMMERCIAL_SEO_BY_INTENT.family.metadata.en.title,
      he: COMMERCIAL_SEO_BY_INTENT.family.metadata.he.title
    },
    metaDescription: {
      en: COMMERCIAL_SEO_BY_INTENT.family.metadata.en.description,
      he: COMMERCIAL_SEO_BY_INTENT.family.metadata.he.description
    },
    eyebrow: {
      en: "An expedition dossier for your family",
      he: "\u05EA\u05D9\u05E7 \u05DE\u05E1\u05E2 \u05DC\u05DE\u05E9\u05E4\u05D7\u05D4 \u05E9\u05DC\u05DB\u05DD"
    },
    h1: {
      en: "Private Family 4x4 Tours in Chiang Mai",
      he: "\u05D8\u05D9\u05D5\u05DC\u05D9 4x4 \u05E4\u05E8\u05D8\u05D9\u05D9\u05DD \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05D1\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9"
    },
    intro: {
      en: "Choose a real Northern Thailand route, then shape the walking, stops, food, and timing around your family's ages and energy.",
      he: "\u05D1\u05D7\u05E8\u05D5 \u05DE\u05E1\u05DC\u05D5\u05DC \u05D0\u05DE\u05D9\u05EA\u05D9 \u05D1\u05E6\u05E4\u05D5\u05DF \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3, \u05D5\u05D0\u05D6 \u05E0\u05EA\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D4\u05DC\u05D9\u05DB\u05D4, \u05D4\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA, \u05D4\u05D0\u05D5\u05DB\u05DC \u05D5\u05D4\u05D6\u05DE\u05E0\u05D9\u05DD \u05DC\u05D2\u05D9\u05DC\u05D9\u05DD \u05D5\u05DC\u05D0\u05E0\u05E8\u05D2\u05D9\u05D4 \u05E9\u05DC \u05D4\u05DE\u05E9\u05E4\u05D7\u05D4."
    },
    audience: {
      en: "For parents, children, grandparents, and multigenerational groups who prefer one private vehicle and a flexible day.",
      he: "\u05DC\u05D4\u05D5\u05E8\u05D9\u05DD, \u05D9\u05DC\u05D3\u05D9\u05DD, \u05E1\u05D1\u05D9\u05DD \u05D5\u05E7\u05D1\u05D5\u05E6\u05D5\u05EA \u05E8\u05D1\u05BE\u05D3\u05D5\u05E8\u05D9\u05D5\u05EA \u05E9\u05DE\u05E2\u05D3\u05D9\u05E4\u05D9\u05DD \u05E8\u05DB\u05D1 \u05E4\u05E8\u05D8\u05D9 \u05D0\u05D7\u05D3 \u05D5\u05D9\u05D5\u05DD \u05D2\u05DE\u05D9\u05E9."
    },
    heroImage: COMMERCIAL_SEO_BY_INTENT.family.heroImage,
    heroAlt: {
      en: "Family travelers beside a WIRO 4x4 vehicle in Northern Thailand",
      he: "\u05DE\u05E9\u05E4\u05D7\u05D4 \u05DE\u05D8\u05D9\u05D9\u05DC\u05EA \u05DC\u05D9\u05D3 \u05E8\u05DB\u05D1 WIRO 4x4 \u05D1\u05E6\u05E4\u05D5\u05DF \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3"
    },
    duration: { en: "5\u201310 hours", he: "5\u201310 \u05E9\u05E2\u05D5\u05EA" },
    pickup: {
      en: "Pickup and drop-off at Chiang Mai city-centre hotels and most surrounding areas.",
      he: "\u05D0\u05D9\u05E1\u05D5\u05E3 \u05D5\u05D4\u05D7\u05D6\u05E8\u05D4 \u05D1\u05DE\u05DC\u05D5\u05E0\u05D5\u05EA \u05D1\u05DE\u05E8\u05DB\u05D6 \u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05D5\u05D1\u05E8\u05D5\u05D1 \u05D4\u05D0\u05D6\u05D5\u05E8\u05D9\u05DD \u05D4\u05E1\u05DE\u05D5\u05DB\u05D9\u05DD."
    },
    groupSize: {
      en: "1\u20136 guests per vehicle. Ask for a multiple-vehicle plan for 7 or more.",
      he: "1\u20136 \u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D1\u05E8\u05DB\u05D1. \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E9\u05DC 7 \u05D5\u05DE\u05E2\u05DC\u05D4 \u05D1\u05E7\u05E9\u05D5 \u05EA\u05DB\u05E0\u05D5\u05DF \u05E2\u05DD \u05DB\u05DE\u05D4 \u05E8\u05DB\u05D1\u05D9\u05DD."
    },
    familySuitability: {
      en: "All ages can join, but route suitability depends on walking, road comfort, weather, and the youngest traveler's needs.",
      he: "\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E6\u05E8\u05E3 \u05D0\u05EA \u05DB\u05DC \u05D4\u05D2\u05D9\u05DC\u05D9\u05DD, \u05D0\u05D1\u05DC \u05D4\u05EA\u05D0\u05DE\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05EA\u05DC\u05D5\u05D9\u05D4 \u05D1\u05D4\u05DC\u05D9\u05DB\u05D4, \u05D1\u05E0\u05D5\u05D7\u05D5\u05EA \u05D1\u05D3\u05E8\u05DB\u05D9 \u05E9\u05D8\u05D7, \u05D1\u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05D5\u05D1\u05E6\u05E8\u05DB\u05D9\u05DD \u05E9\u05DC \u05D4\u05DE\u05D8\u05D9\u05D9\u05DC \u05D4\u05E6\u05E2\u05D9\u05E8 \u05D1\u05D9\u05D5\u05EA\u05E8."
    },
    planningBoundary: {
      en: "We confirm route conditions, child seating requests, attraction availability, kosher-friendly food, Hebrew support, and Shabbat timing before booking. None should be assumed until written into your plan.",
      he: "\u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4 \u05E0\u05D0\u05E9\u05E8 \u05EA\u05E0\u05D0\u05D9 \u05DE\u05E1\u05DC\u05D5\u05DC, \u05D1\u05E7\u05E9\u05D5\u05EA \u05DC\u05DE\u05D5\u05E9\u05D1\u05D9 \u05D9\u05DC\u05D3\u05D9\u05DD, \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05D0\u05D8\u05E8\u05E7\u05E6\u05D9\u05D5\u05EA, \u05D0\u05D5\u05DB\u05DC \u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9 \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA, \u05EA\u05DE\u05D9\u05DB\u05D4 \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA \u05D5\u05D6\u05DE\u05E0\u05D9 \u05E9\u05D1\u05EA. \u05D0\u05D9\u05DF \u05DC\u05D4\u05E0\u05D9\u05D7 \u05E9\u05E1\u05E2\u05D9\u05E3 \u05DB\u05DC\u05E9\u05D4\u05D5 \u05DB\u05DC\u05D5\u05DC \u05E2\u05D3 \u05E9\u05D4\u05D5\u05D0 \u05DE\u05D5\u05E4\u05D9\u05E2 \u05D1\u05EA\u05DB\u05E0\u05D9\u05EA \u05D4\u05DB\u05EA\u05D5\u05D1\u05D4."
    },
    itinerary: [
      {
        title: { en: "Easy village day", he: "\u05D9\u05D5\u05DD \u05DB\u05E4\u05E8 \u05E8\u05D2\u05D5\u05E2" },
        detail: {
          en: "Mae Kampong in 5\u20137 hours, with short stops and a family pace.",
          he: "\u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05D1\u05BE5\u20137 \u05E9\u05E2\u05D5\u05EA, \u05E2\u05DD \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05E7\u05E6\u05E8\u05D5\u05EA \u05D5\u05E7\u05E6\u05D1 \u05DE\u05E9\u05E4\u05D7\u05EA\u05D9."
        }
      },
      {
        title: { en: "Waterfall day", he: "\u05D9\u05D5\u05DD \u05DE\u05E4\u05DC\u05D9\u05DD" },
        detail: {
          en: "Sticky Waterfalls and Mae Rim in 7\u20138 hours, adjusted to walking confidence.",
          he: "\u05D4\u05DE\u05E4\u05DC\u05D9\u05DD \u05D4\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD \u05D5\u05DE\u05D0\u05D4 \u05E8\u05D9\u05DD \u05D1\u05BE7\u20138 \u05E9\u05E2\u05D5\u05EA, \u05D1\u05D4\u05EA\u05D0\u05DE\u05D4 \u05DC\u05D1\u05D9\u05D8\u05D7\u05D5\u05DF \u05D1\u05D4\u05DC\u05D9\u05DB\u05D4."
        }
      },
      {
        title: { en: "Mountain discovery", he: "\u05D9\u05D5\u05DD \u05D2\u05D9\u05DC\u05D5\u05D9 \u05D1\u05D4\u05E8\u05D9\u05DD" },
        detail: {
          en: "Doi Inthanon in 7\u20138 hours for families comfortable with a fuller day.",
          he: "\u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF \u05D1\u05BE7\u20138 \u05E9\u05E2\u05D5\u05EA \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05E9\u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05D4\u05DF \u05D9\u05D5\u05DD \u05DE\u05DC\u05D0 \u05D9\u05D5\u05EA\u05E8."
        }
      }
    ],
    included: sharedIncluded,
    excluded: sharedExcluded,
    relatedTours: [
      {
        href: "/tours/mae-kampong-hidden-village",
        label: {
          en: "See the Mae Kampong family route",
          he: "\u05E8\u05D0\u05D5 \u05D0\u05EA \u05DE\u05E1\u05DC\u05D5\u05DC \u05DE\u05D0\u05D4 \u05E7\u05DE\u05E4\u05D5\u05E0\u05D2 \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA"
        }
      },
      {
        href: "/tours/maerim-sticky-waterfalls",
        label: {
          en: "See the Sticky Waterfalls route",
          he: "\u05E8\u05D0\u05D5 \u05D0\u05EA \u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05DE\u05E4\u05DC\u05D9\u05DD \u05D4\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD"
        }
      }
    ],
    whatsappMessage: {
      en: "Hi WIRO 4x4, we are planning a private family tour. Dates: __ Adults and children's ages: __ Pickup hotel: __ Route ideas: __ Food, mobility, or language needs: __",
      he: "\u05E9\u05DC\u05D5\u05DD WIRO 4x4, \u05D0\u05E0\u05D7\u05E0\u05D5 \u05DE\u05EA\u05DB\u05E0\u05E0\u05D9\u05DD \u05D8\u05D9\u05D5\u05DC \u05DE\u05E9\u05E4\u05D7\u05EA\u05D9 \u05E4\u05E8\u05D8\u05D9. \u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD: __ \u05DE\u05D1\u05D5\u05D2\u05E8\u05D9\u05DD \u05D5\u05D2\u05D9\u05DC\u05D9 \u05D9\u05DC\u05D3\u05D9\u05DD: __ \u05DE\u05DC\u05D5\u05DF \u05DC\u05D0\u05D9\u05E1\u05D5\u05E3: __ \u05E8\u05E2\u05D9\u05D5\u05E0\u05D5\u05EA \u05DC\u05DE\u05E1\u05DC\u05D5\u05DC: __ \u05E6\u05E8\u05DB\u05D9 \u05D0\u05D5\u05DB\u05DC, \u05E0\u05D9\u05D9\u05D3\u05D5\u05EA \u05D0\u05D5 \u05E9\u05E4\u05D4: __"
    },
    whatsappLabel: {
      en: "Check family-tour availability on WhatsApp",
      he: "\u05D1\u05D3\u05D9\u05E7\u05EA \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05DC\u05D8\u05D9\u05D5\u05DC \u05DE\u05E9\u05E4\u05D7\u05EA\u05D9 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4"
    }
  }
};

// server/seoPageBody.ts
init_const();

// shared/faqItems.ts
var FAQ_ITEMS = [
  {
    id: "booking-process",
    category: "booking",
    questionEn: "How do I book a tour with WIRO 4x4?",
    questionHe: "\u05D0\u05D9\u05DA \u05D0\u05E0\u05D9 \u05DE\u05D6\u05DE\u05D9\u05DF \u05D8\u05D9\u05D5\u05DC \u05E2\u05DD WIRO 4x4?",
    answerEn: "Booking is easy! You can use our online booking form, send us a message on WhatsApp, or email us directly. We recommend booking at least 48 hours in advance to secure your preferred date and tour. For peak season (November-February), we suggest booking 1-2 weeks ahead.",
    answerHe: "\u05D4\u05D4\u05D6\u05DE\u05E0\u05D4 \u05E7\u05DC\u05D4! \u05E0\u05D9\u05EA\u05DF \u05DC\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05D8\u05D5\u05E4\u05E1 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4 \u05D4\u05DE\u05E7\u05D5\u05D5\u05DF \u05E9\u05DC\u05E0\u05D5, \u05DC\u05E9\u05DC\u05D5\u05D7 \u05DC\u05E0\u05D5 \u05D4\u05D5\u05D3\u05E2\u05D4 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4, \u05D0\u05D5 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05DC\u05E0\u05D5 \u05DE\u05D9\u05D9\u05DC \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA. \u05D0\u05E0\u05D5 \u05DE\u05DE\u05DC\u05D9\u05E6\u05D9\u05DD \u05DC\u05D4\u05D6\u05DE\u05D9\u05DF \u05DC\u05E4\u05D7\u05D5\u05EA 48 \u05E9\u05E2\u05D5\u05EA \u05DE\u05E8\u05D0\u05E9 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05D1\u05D8\u05D9\u05D7 \u05D0\u05EA \u05D4\u05EA\u05D0\u05E8\u05D9\u05DA \u05D5\u05D4\u05D8\u05D9\u05D5\u05DC \u05D4\u05DE\u05D5\u05E2\u05D3\u05E4\u05D9\u05DD \u05E2\u05DC\u05D9\u05DB\u05DD. \u05D1\u05E2\u05D5\u05E0\u05EA \u05D4\u05E9\u05D9\u05D0 (\u05E0\u05D5\u05D1\u05DE\u05D1\u05E8-\u05E4\u05D1\u05E8\u05D5\u05D0\u05E8), \u05D0\u05E0\u05D5 \u05DE\u05E6\u05D9\u05E2\u05D9\u05DD \u05DC\u05D4\u05D6\u05DE\u05D9\u05DF 1-2 \u05E9\u05D1\u05D5\u05E2\u05D5\u05EA \u05DE\u05E8\u05D0\u05E9."
  },
  {
    id: "cancellation-policy",
    category: "booking",
    questionEn: "What is your cancellation policy?",
    questionHe: "\u05DE\u05D4\u05D9 \u05DE\u05D3\u05D9\u05E0\u05D9\u05D5\u05EA \u05D4\u05D1\u05D9\u05D8\u05D5\u05DC \u05E9\u05DC\u05DB\u05DD?",
    answerEn: "We offer free cancellation up to 48 hours before the tour start time. Cancellations within 24-48 hours receive a 50% refund. Cancellations less than 24 hours before the tour are non-refundable. In case of severe weather, we will reschedule at no extra cost.",
    answerHe: "\u05D0\u05E0\u05D5 \u05DE\u05E6\u05D9\u05E2\u05D9\u05DD \u05D1\u05D9\u05D8\u05D5\u05DC \u05D7\u05D9\u05E0\u05DD \u05E2\u05D3 48 \u05E9\u05E2\u05D5\u05EA \u05DC\u05E4\u05E0\u05D9 \u05DE\u05D5\u05E2\u05D3 \u05EA\u05D7\u05D9\u05DC\u05EA \u05D4\u05D8\u05D9\u05D5\u05DC. \u05D1\u05D9\u05D8\u05D5\u05DC\u05D9\u05DD \u05D1\u05D9\u05DF 24 \u05DC-48 \u05E9\u05E2\u05D5\u05EA \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05D4\u05D7\u05D6\u05E8 \u05E9\u05DC 50%. \u05D1\u05D9\u05D8\u05D5\u05DC\u05D9\u05DD \u05E4\u05D7\u05D5\u05EA \u05DE-24 \u05E9\u05E2\u05D5\u05EA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D8\u05D9\u05D5\u05DC \u05D0\u05D9\u05E0\u05DD \u05E0\u05D9\u05EA\u05E0\u05D9\u05DD \u05DC\u05D4\u05D7\u05D6\u05E8. \u05D1\u05DE\u05E7\u05E8\u05D4 \u05E9\u05DC \u05DE\u05D6\u05D2 \u05D0\u05D5\u05D5\u05D9\u05E8 \u05E7\u05D9\u05E6\u05D5\u05E0\u05D9, \u05E0\u05EA\u05D6\u05DE\u05DF \u05DE\u05D7\u05D3\u05E9 \u05DC\u05DC\u05D0 \u05E2\u05DC\u05D5\u05EA \u05E0\u05D5\u05E1\u05E4\u05EA."
  },
  {
    id: "payment-methods",
    category: "booking",
    questionEn: "What payment methods do you accept?",
    questionHe: "\u05D0\u05D9\u05DC\u05D5 \u05D0\u05DE\u05E6\u05E2\u05D9 \u05EA\u05E9\u05DC\u05D5\u05DD \u05D0\u05EA\u05DD \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD?",
    answerEn: "We accept bank transfers, cash (Thai Baht, US Dollars, Israeli Shekels), and major credit cards. A 30% deposit is required to confirm your booking, with the remaining balance due on the day of the tour. We will send you payment details after your booking is confirmed.",
    answerHe: "\u05D0\u05E0\u05D5 \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05D4\u05E2\u05D1\u05E8\u05D5\u05EA \u05D1\u05E0\u05E7\u05D0\u05D9\u05D5\u05EA, \u05DE\u05D6\u05D5\u05DE\u05DF (\u05D1\u05D0\u05D8 \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3\u05D9, \u05D3\u05D5\u05DC\u05E8 \u05D0\u05DE\u05E8\u05D9\u05E7\u05D0\u05D9, \u05E9\u05E7\u05DC \u05D9\u05E9\u05E8\u05D0\u05DC\u05D9), \u05D5\u05DB\u05E8\u05D8\u05D9\u05E1\u05D9 \u05D0\u05E9\u05E8\u05D0\u05D9 \u05DE\u05E8\u05DB\u05D6\u05D9\u05D9\u05DD. \u05E0\u05D3\u05E8\u05E9\u05EA \u05DE\u05E7\u05D3\u05DE\u05D4 \u05E9\u05DC 30% \u05DC\u05D0\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4, \u05DB\u05D0\u05E9\u05E8 \u05D4\u05D9\u05EA\u05E8\u05D4 \u05DE\u05E9\u05D5\u05DC\u05DE\u05EA \u05D1\u05D9\u05D5\u05DD \u05D4\u05D8\u05D9\u05D5\u05DC. \u05E0\u05E9\u05DC\u05D7 \u05DC\u05DB\u05DD \u05E4\u05E8\u05D8\u05D9 \u05EA\u05E9\u05DC\u05D5\u05DD \u05DC\u05D0\u05D7\u05E8 \u05D0\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4."
  },
  {
    id: "kosher-food",
    category: "kosher",
    questionEn: "What kosher food options are available during tours?",
    questionHe: "\u05D0\u05D9\u05DC\u05D5 \u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D0\u05D5\u05DB\u05DC \u05DB\u05E9\u05E8 \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05D1\u05DE\u05D4\u05DC\u05DA \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD?",
    answerEn: "Kosher-friendly meal planning is available on all tours. Depending on route and advance notice, options may include packed kosher meals and, when available, meals from local providers you can review in advance. Share your kosher level before booking and we will confirm what is feasible for your itinerary.",
    answerHe: "\u05EA\u05DB\u05E0\u05D5\u05DF \u05D0\u05D5\u05DB\u05DC \u05D9\u05D3\u05D9\u05D3\u05D5\u05EA\u05D9 \u05DC\u05DB\u05E9\u05E8\u05D5\u05EA \u05D6\u05DE\u05D9\u05DF \u05D1\u05DB\u05DC \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD. \u05D1\u05D4\u05EA\u05D0\u05DD \u05DC\u05DE\u05E1\u05DC\u05D5\u05DC \u05D5\u05DC\u05D4\u05D5\u05D3\u05E2\u05D4 \u05DE\u05E8\u05D0\u05E9, \u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D9\u05DB\u05D5\u05DC\u05D5\u05EA \u05DC\u05DB\u05DC\u05D5\u05DC \u05D0\u05E8\u05D5\u05D7\u05D5\u05EA \u05DB\u05E9\u05E8\u05D5\u05EA \u05D0\u05E8\u05D5\u05D6\u05D5\u05EA, \u05D5\u05D1\u05DB\u05E4\u05D5\u05E3 \u05DC\u05D6\u05DE\u05D9\u05E0\u05D5\u05EA, \u05D0\u05E8\u05D5\u05D7\u05D5\u05EA \u05DE\u05E1\u05E4\u05E7\u05D9\u05DD \u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD \u05E9\u05EA\u05D5\u05DB\u05DC\u05D5 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DE\u05E8\u05D0\u05E9. \u05E9\u05EA\u05E4\u05D5 \u05D0\u05EA \u05E8\u05DE\u05EA \u05D4\u05DB\u05E9\u05E8\u05D5\u05EA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4 \u05D5\u05E0\u05D0\u05E9\u05E8 \u05DE\u05D4 \u05D0\u05E4\u05E9\u05E8\u05D9 \u05DC\u05DE\u05E1\u05DC\u05D5\u05DC \u05E9\u05DC\u05DB\u05DD."
  },
  {
    id: "shabbat-observance",
    category: "kosher",
    questionEn: "How do you handle Shabbat observance during multi-day trips?",
    questionHe: "\u05D0\u05D9\u05DA \u05D0\u05EA\u05DD \u05DE\u05EA\u05DE\u05D5\u05D3\u05D3\u05D9\u05DD \u05E2\u05DD \u05E9\u05DE\u05D9\u05E8\u05EA \u05E9\u05D1\u05EA \u05D1\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E8\u05D1-\u05D9\u05D5\u05DE\u05D9\u05D9\u05DD?",
    answerEn: "When requested, we plan multi-day itineraries to support Shabbat observance. Trips can include a Shabbat hotel stop, and we help coordinate timing, accommodation options, and meal planning based on availability. For Shabbat-observant itineraries, no driving or activities are scheduled during Shabbat hours.",
    answerHe: "\u05DB\u05E9\u05DE\u05D1\u05E7\u05E9\u05D9\u05DD \u05D6\u05D0\u05EA \u05DE\u05E8\u05D0\u05E9, \u05D0\u05E0\u05D5 \u05DE\u05EA\u05DB\u05E0\u05E0\u05D9\u05DD \u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05E8\u05D1-\u05D9\u05D5\u05DE\u05D9\u05D9\u05DD \u05E9\u05DE\u05EA\u05D7\u05E9\u05D1\u05D9\u05DD \u05D1\u05E9\u05DE\u05D9\u05E8\u05EA \u05E9\u05D1\u05EA. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05DC\u05D1 \u05E2\u05E6\u05D9\u05E8\u05D4 \u05D1\u05DE\u05DC\u05D5\u05DF \u05DC\u05E9\u05D1\u05EA, \u05D5\u05D0\u05E0\u05D5 \u05E2\u05D5\u05D6\u05E8\u05D9\u05DD \u05DC\u05EA\u05D0\u05DD \u05D6\u05DE\u05E0\u05D9\u05DD, \u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05DC\u05D9\u05E0\u05D4 \u05D5\u05EA\u05DB\u05E0\u05D5\u05DF \u05D0\u05E8\u05D5\u05D7\u05D5\u05EA \u05DC\u05E4\u05D9 \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA. \u05D1\u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05DC\u05E9\u05D5\u05DE\u05E8\u05D9 \u05E9\u05D1\u05EA \u05DC\u05D0 \u05DE\u05EA\u05D5\u05DB\u05E0\u05E0\u05D5\u05EA \u05E0\u05E1\u05D9\u05E2\u05D5\u05EA \u05D0\u05D5 \u05E4\u05E2\u05D9\u05DC\u05D5\u05D9\u05D5\u05EA \u05D1\u05E9\u05E2\u05D5\u05EA \u05D4\u05E9\u05D1\u05EA."
  },
  {
    id: "hebrew-guide",
    category: "tours",
    questionEn: "Do you offer Hebrew-speaking guides?",
    questionHe: "\u05D4\u05D0\u05DD \u05D0\u05EA\u05DD \u05DE\u05E6\u05D9\u05E2\u05D9\u05DD \u05DE\u05D3\u05E8\u05D9\u05DB\u05D9\u05DD \u05D3\u05D5\u05D1\u05E8\u05D9 \u05E2\u05D1\u05E8\u05D9\u05EA?",
    answerEn: "Yes. Our founder Wiro speaks fluent Hebrew and is the primary guide on many tours. Hebrew guidance helps with clear communication and cultural context throughout the day. If Hebrew support is essential for your dates, confirm guide availability with us before booking.",
    answerHe: "\u05DB\u05DF. \u05D4\u05DE\u05D9\u05D9\u05E1\u05D3 \u05E9\u05DC\u05E0\u05D5 \u05D5\u05D9\u05E8\u05D5 \u05D3\u05D5\u05D1\u05E8 \u05E2\u05D1\u05E8\u05D9\u05EA \u05E9\u05D5\u05D8\u05E4\u05EA \u05D5\u05D4\u05D5\u05D0 \u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05D4\u05E8\u05D0\u05E9\u05D9 \u05D1\u05D7\u05DC\u05E7 \u05D2\u05D3\u05D5\u05DC \u05DE\u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD. \u05D4\u05D3\u05E8\u05DB\u05D4 \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA \u05E2\u05D5\u05D6\u05E8\u05EA \u05DC\u05EA\u05E7\u05E9\u05D5\u05E8\u05EA \u05D1\u05E8\u05D5\u05E8\u05D4 \u05D5\u05DC\u05D4\u05D1\u05E0\u05EA \u05D4\u05D4\u05E7\u05E9\u05E8 \u05D4\u05DE\u05E7\u05D5\u05DE\u05D9 \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05D9\u05D5\u05DD. \u05D0\u05DD \u05EA\u05DE\u05D9\u05DB\u05D4 \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA \u05D7\u05D9\u05D5\u05E0\u05D9\u05EA \u05DC\u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD \u05E9\u05DC\u05DB\u05DD, \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D0\u05E9\u05E8 \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05DE\u05D3\u05E8\u05D9\u05DA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4."
  },
  {
    id: "group-sizes",
    category: "tours",
    questionEn: "What group sizes do you accommodate?",
    questionHe: "\u05DC\u05D0\u05D9\u05DC\u05D5 \u05D2\u05D3\u05DC\u05D9 \u05E7\u05D1\u05D5\u05E6\u05D5\u05EA \u05D0\u05EA\u05DD \u05DE\u05EA\u05D0\u05D9\u05DE\u05D9\u05DD?",
    answerEn: "Our standard tours accommodate groups of 1-6 people per vehicle. For larger groups (7+), we can arrange multiple vehicles and provide a custom quote. We also offer private tours for couples, families, and solo travelers. The intimate group size ensures a personalized experience and more flexibility during the tour.",
    answerHe: "\u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05D4\u05E8\u05D2\u05D9\u05DC\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D9\u05DD \u05DC\u05E7\u05D1\u05D5\u05E6\u05D5\u05EA \u05E9\u05DC 1-6 \u05D0\u05E0\u05E9\u05D9\u05DD \u05DC\u05E8\u05DB\u05D1. \u05DC\u05E7\u05D1\u05D5\u05E6\u05D5\u05EA \u05D2\u05D3\u05D5\u05DC\u05D5\u05EA \u05D9\u05D5\u05EA\u05E8 (7+), \u05D0\u05E0\u05D5 \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05E1\u05D3\u05E8 \u05DE\u05E1\u05E4\u05E8 \u05E8\u05DB\u05D1\u05D9\u05DD \u05D5\u05DC\u05E1\u05E4\u05E7 \u05D4\u05E6\u05E2\u05EA \u05DE\u05D7\u05D9\u05E8 \u05DE\u05D5\u05EA\u05D0\u05DE\u05EA. \u05D0\u05E0\u05D5 \u05D2\u05DD \u05DE\u05E6\u05D9\u05E2\u05D9\u05DD \u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E4\u05E8\u05D8\u05D9\u05D9\u05DD \u05DC\u05D6\u05D5\u05D2\u05D5\u05EA, \u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05D5\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9\u05DD \u05D9\u05D7\u05D9\u05D3\u05D9\u05DD. \u05D2\u05D5\u05D3\u05DC \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05D4\u05D0\u05D9\u05E0\u05D8\u05D9\u05DE\u05D9 \u05DE\u05D1\u05D8\u05D9\u05D7 \u05D7\u05D5\u05D5\u05D9\u05D4 \u05D0\u05D9\u05E9\u05D9\u05EA \u05D5\u05D2\u05DE\u05D9\u05E9\u05D5\u05EA \u05E8\u05D1\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05D1\u05DE\u05D4\u05DC\u05DA \u05D4\u05D8\u05D9\u05D5\u05DC."
  },
  {
    id: "children-welcome",
    category: "tours",
    questionEn: "Are children welcome on tours? What are the age policies?",
    questionHe: "\u05D4\u05D0\u05DD \u05D9\u05DC\u05D3\u05D9\u05DD \u05DE\u05EA\u05E7\u05D1\u05DC\u05D9\u05DD \u05D1\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD? \u05DE\u05D4\u05DF \u05DE\u05D3\u05D9\u05E0\u05D9\u05D5\u05EA \u05D4\u05D2\u05D9\u05DC\u05D0\u05D9\u05DD?",
    answerEn: "Absolutely! Children of all ages are welcome. Children under 3 ride free, ages 3-10 receive a 50% discount, and children 11+ are charged the full adult rate. We have child-safe seat belts in all vehicles, and our guides are experienced with family groups. Some tours are better suited for families - just ask us for recommendations.",
    answerHe: "\u05D1\u05D4\u05D7\u05DC\u05D8! \u05D9\u05DC\u05D3\u05D9\u05DD \u05D1\u05DB\u05DC \u05D4\u05D2\u05D9\u05DC\u05D0\u05D9\u05DD \u05DE\u05EA\u05E7\u05D1\u05DC\u05D9\u05DD \u05D1\u05D1\u05E8\u05DB\u05D4. \u05D9\u05DC\u05D3\u05D9\u05DD \u05DE\u05EA\u05D7\u05EA \u05DC\u05D2\u05D9\u05DC 3 \u05E0\u05D5\u05E1\u05E2\u05D9\u05DD \u05D1\u05D7\u05D9\u05E0\u05DD, \u05D2\u05D9\u05DC\u05D0\u05D9 3-10 \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05D4\u05E0\u05D7\u05D4 \u05E9\u05DC 50%, \u05D5\u05D9\u05DC\u05D3\u05D9\u05DD \u05DE\u05D2\u05D9\u05DC 11+ \u05DE\u05E9\u05DC\u05DE\u05D9\u05DD \u05DE\u05D7\u05D9\u05E8 \u05DE\u05D1\u05D5\u05D2\u05E8 \u05DE\u05DC\u05D0. \u05D9\u05E9 \u05DC\u05E0\u05D5 \u05D7\u05D2\u05D5\u05E8\u05D5\u05EA \u05D1\u05D8\u05D9\u05D7\u05D5\u05EA \u05DE\u05D5\u05EA\u05D0\u05DE\u05D5\u05EA \u05DC\u05D9\u05DC\u05D3\u05D9\u05DD \u05D1\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05D9\u05DD, \u05D5\u05D4\u05DE\u05D3\u05E8\u05D9\u05DB\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5 \u05DE\u05E0\u05D5\u05E1\u05D9\u05DD \u05E2\u05DD \u05E7\u05D1\u05D5\u05E6\u05D5\u05EA \u05DE\u05E9\u05E4\u05D7\u05EA\u05D9\u05D5\u05EA. \u05D7\u05DC\u05E7 \u05DE\u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05DE\u05EA\u05D0\u05D9\u05DE\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8 \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA - \u05E4\u05E9\u05D5\u05D8 \u05E9\u05D0\u05DC\u05D5 \u05D0\u05D5\u05EA\u05E0\u05D5 \u05DC\u05D4\u05DE\u05DC\u05E6\u05D5\u05EA."
  },
  {
    id: "what-to-bring",
    category: "practical",
    questionEn: "What should I bring on a tour?",
    questionHe: "\u05DE\u05D4 \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D4\u05D1\u05D9\u05D0 \u05DC\u05D8\u05D9\u05D5\u05DC?",
    answerEn: "We recommend bringing: comfortable hiking shoes or sandals with grip, sunscreen (SPF 50+), insect repellent, a hat or cap, a light rain jacket (especially during rainy season May-October), a refillable water bottle, a camera, and any personal medications. We provide drinking water and snacks on all tours.",
    answerHe: "\u05D0\u05E0\u05D5 \u05DE\u05DE\u05DC\u05D9\u05E6\u05D9\u05DD \u05DC\u05D4\u05D1\u05D9\u05D0: \u05E0\u05E2\u05DC\u05D9 \u05D4\u05DC\u05D9\u05DB\u05D4 \u05E0\u05D5\u05D7\u05D5\u05EA \u05D0\u05D5 \u05E1\u05E0\u05D3\u05DC\u05D9\u05DD \u05E2\u05DD \u05D0\u05D7\u05D9\u05D6\u05D4, \u05E7\u05E8\u05DD \u05D4\u05D2\u05E0\u05D4 (SPF 50+), \u05D3\u05D5\u05D7\u05D4 \u05D7\u05E8\u05E7\u05D9\u05DD, \u05DB\u05D5\u05D1\u05E2 \u05D0\u05D5 \u05DE\u05E6\u05D7\u05D9\u05D9\u05D4, \u05DE\u05E2\u05D9\u05DC \u05D2\u05E9\u05DD \u05E7\u05DC (\u05D1\u05DE\u05D9\u05D5\u05D7\u05D3 \u05D1\u05E2\u05D5\u05E0\u05EA \u05D4\u05D2\u05E9\u05DE\u05D9\u05DD \u05DE\u05D0\u05D9-\u05D0\u05D5\u05E7\u05D8\u05D5\u05D1\u05E8), \u05D1\u05E7\u05D1\u05D5\u05E7 \u05DE\u05D9\u05DD \u05DC\u05DE\u05D9\u05DC\u05D5\u05D9 \u05D7\u05D5\u05D6\u05E8, \u05DE\u05E6\u05DC\u05DE\u05D4, \u05D5\u05EA\u05E8\u05D5\u05E4\u05D5\u05EA \u05D0\u05D9\u05E9\u05D9\u05D5\u05EA. \u05D0\u05E0\u05D5 \u05DE\u05E1\u05E4\u05E7\u05D9\u05DD \u05DE\u05D9 \u05E9\u05EA\u05D9\u05D9\u05D4 \u05D5\u05D7\u05D8\u05D9\u05E4\u05D9\u05DD \u05D1\u05DB\u05DC \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD."
  },
  {
    id: "weather-conditions",
    category: "practical",
    questionEn: "What is the best time to visit Chiang Mai? How does weather affect tours?",
    questionHe: "\u05DE\u05D4\u05D5 \u05D4\u05D6\u05DE\u05DF \u05D4\u05D8\u05D5\u05D1 \u05D1\u05D9\u05D5\u05EA\u05E8 \u05DC\u05D1\u05E7\u05E8 \u05D1\u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9? \u05D0\u05D9\u05DA \u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05DE\u05E9\u05E4\u05D9\u05E2 \u05E2\u05DC \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD?",
    answerEn: "The best season is November to February (cool and dry, 15-30\xB0C). March to May is hot season (up to 40\xB0C). June to October is rainy season - off-road trails can be muddier but the waterfalls are spectacular! We operate year-round and adjust routes based on conditions. If severe weather makes a tour unsafe, we will reschedule at no extra cost.",
    answerHe: "\u05D4\u05E2\u05D5\u05E0\u05D4 \u05D4\u05D8\u05D5\u05D1\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8 \u05D4\u05D9\u05D0 \u05E0\u05D5\u05D1\u05DE\u05D1\u05E8 \u05E2\u05D3 \u05E4\u05D1\u05E8\u05D5\u05D0\u05E8 (\u05E7\u05E8\u05D9\u05E8 \u05D5\u05D9\u05D1\u05E9, 15-30 \u05DE\u05E2\u05DC\u05D5\u05EA). \u05DE\u05E8\u05E5 \u05E2\u05D3 \u05DE\u05D0\u05D9 \u05D4\u05D5\u05D0 \u05E2\u05D5\u05E0\u05D4 \u05D7\u05DE\u05D4 (\u05E2\u05D3 40 \u05DE\u05E2\u05DC\u05D5\u05EA). \u05D9\u05D5\u05E0\u05D9 \u05E2\u05D3 \u05D0\u05D5\u05E7\u05D8\u05D5\u05D1\u05E8 \u05D4\u05D5\u05D0 \u05E2\u05D5\u05E0\u05EA \u05D4\u05D2\u05E9\u05DE\u05D9\u05DD - \u05E9\u05D1\u05D9\u05DC\u05D9 \u05D4\u05E9\u05D8\u05D7 \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D4\u05D9\u05D5\u05EA \u05D1\u05D5\u05E6\u05D9\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8 \u05D0\u05D1\u05DC \u05D4\u05DE\u05E4\u05DC\u05D9\u05DD \u05DE\u05E8\u05D4\u05D9\u05D1\u05D9\u05DD! \u05D0\u05E0\u05D5 \u05E4\u05D5\u05E2\u05DC\u05D9\u05DD \u05DB\u05DC \u05D4\u05E9\u05E0\u05D4 \u05D5\u05DE\u05EA\u05D0\u05D9\u05DE\u05D9\u05DD \u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05DC\u05E4\u05D9 \u05D4\u05EA\u05E0\u05D0\u05D9\u05DD. \u05D0\u05DD \u05DE\u05D6\u05D2 \u05D0\u05D5\u05D5\u05D9\u05E8 \u05E7\u05D9\u05E6\u05D5\u05E0\u05D9 \u05D4\u05D5\u05E4\u05DA \u05D8\u05D9\u05D5\u05DC \u05DC\u05DC\u05D0 \u05D1\u05D8\u05D5\u05D7, \u05E0\u05EA\u05D6\u05DE\u05DF \u05DE\u05D7\u05D3\u05E9 \u05DC\u05DC\u05D0 \u05E2\u05DC\u05D5\u05EA \u05E0\u05D5\u05E1\u05E4\u05EA."
  },
  {
    id: "accessibility",
    category: "practical",
    questionEn: "Are your tours accessible for people with limited mobility?",
    questionHe: "\u05D4\u05D0\u05DD \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E9\u05DC\u05DB\u05DD \u05E0\u05D2\u05D9\u05E9\u05D9\u05DD \u05DC\u05D0\u05E0\u05E9\u05D9\u05DD \u05E2\u05DD \u05DE\u05D5\u05D2\u05D1\u05DC\u05D5\u05EA \u05D1\u05E0\u05D9\u05D9\u05D3\u05D5\u05EA?",
    answerEn: "We do our best to accommodate guests with limited mobility. Our 4x4 vehicles have high clearance and step assists. Some tours involve moderate walking on uneven terrain, but we can customize itineraries to reduce walking distances. Please let us know about any mobility needs when booking so we can plan the best experience for you.",
    answerHe: "\u05D0\u05E0\u05D5 \u05E2\u05D5\u05E9\u05D9\u05DD \u05DB\u05DE\u05D9\u05D8\u05D1 \u05D9\u05DB\u05D5\u05DC\u05EA\u05E0\u05D5 \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05DC\u05D0\u05D5\u05E8\u05D7\u05D9\u05DD \u05E2\u05DD \u05DE\u05D5\u05D2\u05D1\u05DC\u05D5\u05EA \u05D1\u05E0\u05D9\u05D9\u05D3\u05D5\u05EA. \u05DC\u05E8\u05DB\u05D1\u05D9 \u05D4\u05E9\u05D8\u05D7 \u05E9\u05DC\u05E0\u05D5 \u05D9\u05E9 \u05D2\u05D5\u05D1\u05D4 \u05DE\u05E8\u05D5\u05D5\u05D7 \u05D5\u05DE\u05D3\u05E8\u05D2\u05D5\u05EA \u05E2\u05D6\u05E8. \u05D7\u05DC\u05E7 \u05DE\u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05DB\u05D5\u05DC\u05DC\u05D9\u05DD \u05D4\u05DC\u05D9\u05DB\u05D4 \u05DE\u05EA\u05D5\u05E0\u05D4 \u05D1\u05E9\u05D8\u05D7 \u05DC\u05D0 \u05D0\u05D7\u05D9\u05D3, \u05D0\u05D1\u05DC \u05D0\u05E0\u05D5 \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05E6\u05DE\u05E6\u05DD \u05DE\u05E8\u05D7\u05E7\u05D9 \u05D4\u05DC\u05D9\u05DB\u05D4. \u05D0\u05E0\u05D0 \u05D4\u05D5\u05D3\u05D9\u05E2\u05D5 \u05DC\u05E0\u05D5 \u05E2\u05DC \u05DB\u05DC \u05E6\u05D5\u05E8\u05DA \u05D1\u05E0\u05D2\u05D9\u05E9\u05D5\u05EA \u05D1\u05E2\u05EA \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4 \u05DB\u05D3\u05D9 \u05E9\u05E0\u05D5\u05DB\u05DC \u05DC\u05EA\u05DB\u05E0\u05DF \u05D0\u05EA \u05D4\u05D7\u05D5\u05D5\u05D9\u05D4 \u05D4\u05D8\u05D5\u05D1\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8 \u05E2\u05D1\u05D5\u05E8\u05DB\u05DD."
  },
  {
    id: "transport-pickup",
    category: "practical",
    questionEn: "Do you provide hotel pickup and drop-off?",
    questionHe: "\u05D4\u05D0\u05DD \u05D0\u05EA\u05DD \u05DE\u05E1\u05E4\u05E7\u05D9\u05DD \u05D0\u05D9\u05E1\u05D5\u05E3 \u05D5\u05D4\u05D7\u05D6\u05E8\u05D4 \u05DE\u05D4\u05DE\u05DC\u05D5\u05DF?",
    answerEn: "Yes! All our tours include complimentary pickup and drop-off from your hotel or accommodation in Chiang Mai city center and most surrounding areas. Pickup is typically between 7:00-8:00 AM depending on the tour. For accommodations outside the standard pickup zone, we can arrange transport for a small additional fee.",
    answerHe: "\u05DB\u05DF! \u05DB\u05DC \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5 \u05DB\u05D5\u05DC\u05DC\u05D9\u05DD \u05D0\u05D9\u05E1\u05D5\u05E3 \u05D5\u05D4\u05D7\u05D6\u05E8\u05D4 \u05D7\u05D9\u05E0\u05DD \u05DE\u05D4\u05DE\u05DC\u05D5\u05DF \u05D0\u05D5 \u05DE\u05E7\u05D5\u05DD \u05D4\u05DC\u05D9\u05E0\u05D4 \u05E9\u05DC\u05DB\u05DD \u05D1\u05DE\u05E8\u05DB\u05D6 \u05D4\u05E2\u05D9\u05E8 \u05E6'\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05D5\u05E8\u05D5\u05D1 \u05D4\u05D0\u05D6\u05D5\u05E8\u05D9\u05DD \u05D4\u05E1\u05D5\u05D1\u05D1\u05D9\u05DD. \u05D4\u05D0\u05D9\u05E1\u05D5\u05E3 \u05D4\u05D5\u05D0 \u05D1\u05D3\u05E8\u05DA \u05DB\u05DC\u05DC \u05D1\u05D9\u05DF 7:00-8:00 \u05D1\u05D1\u05D5\u05E7\u05E8 \u05D1\u05D4\u05EA\u05D0\u05DD \u05DC\u05D8\u05D9\u05D5\u05DC. \u05DC\u05DC\u05D9\u05E0\u05D4 \u05DE\u05D7\u05D5\u05E5 \u05DC\u05D0\u05D6\u05D5\u05E8 \u05D4\u05D0\u05D9\u05E1\u05D5\u05E3 \u05D4\u05E8\u05D2\u05D9\u05DC, \u05D0\u05E0\u05D5 \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05E1\u05D3\u05E8 \u05D4\u05E1\u05E2\u05D4 \u05D1\u05EA\u05D5\u05E1\u05E4\u05EA \u05EA\u05E9\u05DC\u05D5\u05DD \u05E7\u05D8\u05E0\u05D4."
  },
  {
    id: "safety-measures",
    category: "safety",
    questionEn: "What safety measures do you have in place?",
    questionHe: "\u05D0\u05D9\u05DC\u05D5 \u05D0\u05DE\u05E6\u05E2\u05D9 \u05D1\u05D8\u05D9\u05D7\u05D5\u05EA \u05D9\u05E9 \u05DC\u05DB\u05DD?",
    answerEn: "Safety is a core operating priority for our team. Our 4x4 vehicles are maintained on a regular schedule, and our drivers are experienced in the routes they operate. We carry first-aid kits, emergency communication tools, and drinking water on each tour, and we provide a safety briefing before departure. Passenger insurance details are shared during booking confirmation.",
    answerHe: "\u05D4\u05D1\u05D8\u05D9\u05D7\u05D5\u05EA \u05D4\u05D9\u05D0 \u05E2\u05D9\u05E7\u05E8\u05D5\u05DF \u05EA\u05E4\u05E2\u05D5\u05DC\u05D9 \u05DE\u05E8\u05DB\u05D6\u05D9 \u05D0\u05E6\u05DC\u05E0\u05D5. \u05E8\u05DB\u05D1\u05D9 \u05D4-4x4 \u05E2\u05D5\u05D1\u05E8\u05D9\u05DD \u05EA\u05D7\u05D6\u05D5\u05E7\u05D4 \u05E9\u05D5\u05D8\u05E4\u05EA, \u05D5\u05D4\u05E0\u05D4\u05D2\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5 \u05DE\u05E0\u05D5\u05E1\u05D9\u05DD \u05D1\u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05E9\u05D4\u05DD \u05DE\u05E4\u05E2\u05D9\u05DC\u05D9\u05DD. \u05D1\u05DB\u05DC \u05D8\u05D9\u05D5\u05DC \u05D0\u05E0\u05D5 \u05E0\u05D5\u05E9\u05D0\u05D9\u05DD \u05E2\u05E8\u05DB\u05D5\u05EA \u05E2\u05D6\u05E8\u05D4 \u05E8\u05D0\u05E9\u05D5\u05E0\u05D4, \u05D0\u05DE\u05E6\u05E2\u05D9 \u05EA\u05E7\u05E9\u05D5\u05E8\u05EA \u05D7\u05D9\u05E8\u05D5\u05DD \u05D5\u05DE\u05D9 \u05E9\u05EA\u05D9\u05D9\u05D4, \u05D5\u05DE\u05E2\u05D1\u05D9\u05E8\u05D9\u05DD \u05EA\u05D3\u05E8\u05D9\u05DA \u05D1\u05D8\u05D9\u05D7\u05D5\u05EA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D9\u05E6\u05D9\u05D0\u05D4. \u05E4\u05E8\u05D8\u05D9 \u05D4\u05D1\u05D9\u05D8\u05D5\u05D7 \u05DC\u05E0\u05D5\u05E1\u05E2\u05D9\u05DD \u05E0\u05DE\u05E1\u05E8\u05D9\u05DD \u05D1\u05E9\u05DC\u05D1 \u05D0\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4."
  },
  {
    id: "custom-tours",
    category: "tours",
    questionEn: "Can I create a custom tour itinerary?",
    questionHe: "\u05D4\u05D0\u05DD \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D9\u05E6\u05D5\u05E8 \u05DE\u05E1\u05DC\u05D5\u05DC \u05D8\u05D9\u05D5\u05DC \u05DE\u05D5\u05EA\u05D0\u05DD \u05D0\u05D9\u05E9\u05D9\u05EA?",
    answerEn: "Absolutely! We love creating custom itineraries tailored to your interests, fitness level, and schedule. Whether you want to focus on temples, nature, local villages, food experiences, or a mix of everything - we can design the perfect tour for you. Custom tours can be single-day or multi-day. Contact us with your preferences and we will prepare a personalized proposal.",
    answerHe: "\u05D1\u05D4\u05D7\u05DC\u05D8! \u05D0\u05E0\u05D5 \u05D0\u05D5\u05D4\u05D1\u05D9\u05DD \u05DC\u05D9\u05E6\u05D5\u05E8 \u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05DE\u05D5\u05EA\u05D0\u05DE\u05D9\u05DD \u05D0\u05D9\u05E9\u05D9\u05EA \u05DC\u05D4\u05EA\u05D0\u05DE\u05D4 \u05DC\u05EA\u05D7\u05D5\u05DE\u05D9 \u05D4\u05E2\u05E0\u05D9\u05D9\u05DF, \u05E8\u05DE\u05EA \u05D4\u05DB\u05D5\u05E9\u05E8 \u05D5\u05DC\u05D5\u05D7 \u05D4\u05D6\u05DE\u05E0\u05D9\u05DD \u05E9\u05DC\u05DB\u05DD. \u05D1\u05D9\u05DF \u05D0\u05DD \u05D0\u05EA\u05DD \u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05D4\u05EA\u05DE\u05E7\u05D3 \u05D1\u05DE\u05E7\u05D3\u05E9\u05D9\u05DD, \u05D8\u05D1\u05E2, \u05DB\u05E4\u05E8\u05D9\u05DD \u05DE\u05E7\u05D5\u05DE\u05D9\u05D9\u05DD, \u05D7\u05D5\u05D5\u05D9\u05D5\u05EA \u05D0\u05D5\u05DB\u05DC, \u05D0\u05D5 \u05E9\u05D9\u05DC\u05D5\u05D1 \u05E9\u05DC \u05D4\u05DB\u05DC - \u05D0\u05E0\u05D5 \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05E2\u05E6\u05D1 \u05D0\u05EA \u05D4\u05D8\u05D9\u05D5\u05DC \u05D4\u05DE\u05D5\u05E9\u05DC\u05DD \u05E2\u05D1\u05D5\u05E8\u05DB\u05DD. \u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05DE\u05D5\u05EA\u05D0\u05DE\u05D9\u05DD \u05D0\u05D9\u05E9\u05D9\u05EA \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D4\u05D9\u05D5\u05EA \u05DC\u05D9\u05D5\u05DD \u05D0\u05D7\u05D3 \u05D0\u05D5 \u05DC\u05DE\u05E1\u05E4\u05E8 \u05D9\u05DE\u05D9\u05DD. \u05E6\u05E8\u05D5 \u05D0\u05D9\u05EA\u05E0\u05D5 \u05E7\u05E9\u05E8 \u05E2\u05DD \u05D4\u05D4\u05E2\u05D3\u05E4\u05D5\u05EA \u05E9\u05DC\u05DB\u05DD \u05D5\u05E0\u05DB\u05D9\u05DF \u05D4\u05E6\u05E2\u05D4 \u05D0\u05D9\u05E9\u05D9\u05EA."
  }
];

// shared/tripadvisorReviews.ts
var TRIPADVISOR_REVIEW_SNAPSHOT = {
  rating: "5.0",
  reviewCount: 8,
  checkedOn: "2026-12-08"
};
var TRIPADVISOR_REVIEWS = [
  {
    id: "r1071726943",
    url: "https://www.tripadvisor.com/ShowUserReviews-g293917-d8610288-r1071726943-Wiro_4x4_Indochina_Adventure_Day_Tours-Chiang_Mai.html",
    author: "Journey53715305533",
    visited: "Aug 2026",
    title: "Amazing family experience with Nicky & Wiro!",
    excerpt: "Everything was organized perfectly from beginning to end. \u2026 The kosher food was excellent, fresh and delicious, and every detail was taken care of with great attention."
  },
  {
    id: "r603471429",
    url: "https://www.tripadvisor.com/ShowUserReviews-g293917-d8610288-r603471429-Wiro_4x4_Indochina_Adventure_Day_Tours-Chiang_Mai.html",
    author: "Tony Fernando",
    from: "Dubai, United Arab Emirates",
    visited: "Jun 2018",
    title: "4x4 Adventure through the jungle - Amazing",
    excerpt: "One of the best adventure trips done through the jungle in a 4x4. Very well organized. Very skilled and friendly staff."
  },
  {
    id: "r351361321",
    url: "https://www.tripadvisor.com/ShowUserReviews-g293917-d8610288-r351361321-Wiro_4x4_Indochina_Adventure_Day_Tours-Chiang_Mai.html",
    author: "Tsahi G",
    from: "Kefar Sava, Israel",
    visited: "Feb 2016",
    title: "Great off roading and lots of fun,",
    excerpt: "We did a 2 days private trip from Chaing Mai to Pai. Visit alot of hill tribes villages, Lots of attractions, Great food and great crew."
  }
];

// server/seoPageBody.ts
init_const();

// shared/maeHongSonLoop.ts
var MAE_HONG_SON_STAGES = [
  {
    id: "mae-sariang",
    number: 1,
    name: { en: "The southern road", he: "\u05D4\u05D3\u05E8\u05DA \u05D4\u05D3\u05E8\u05D5\u05DE\u05D9\u05EA" },
    route: { en: "Chiang Mai \u2192 Mae Sariang", he: "\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u2190 \u05DE\u05D0\u05D4 \u05E1\u05D0\u05E8\u05D9\u05D0\u05E0\u05D2" },
    description: {
      en: "Leave Chiang Mai on Highway 108 and let the road settle into forest, river valleys and the quieter rhythm of Mae Sariang.",
      he: "\u05D9\u05D5\u05E6\u05D0\u05D9\u05DD \u05DE\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05D1\u05DB\u05D1\u05D9\u05E9 108 \u05D5\u05E0\u05DB\u05E0\u05E1\u05D9\u05DD \u05D1\u05D4\u05D3\u05E8\u05D2\u05D4 \u05DC\u05D9\u05E2\u05E8\u05D5\u05EA, \u05DC\u05E2\u05DE\u05E7\u05D9 \u05E0\u05D4\u05E8\u05D5\u05EA \u05D5\u05DC\u05E7\u05E6\u05D1 \u05D4\u05E9\u05E7\u05D8 \u05E9\u05DC \u05DE\u05D0\u05D4 \u05E1\u05D0\u05E8\u05D9\u05D0\u05E0\u05D2."
    },
    origin: "Chiang Mai Thailand",
    destination: "Mae Sariang Mae Hong Son Thailand",
    mapLabel: { en: "Open stage 1", he: "\u05E4\u05EA\u05D7\u05D5 \u05D0\u05EA \u05DE\u05E7\u05D8\u05E2 1" }
  },
  {
    id: "khun-yuam",
    number: 2,
    name: { en: "Borderland history", he: "\u05D4\u05D9\u05E1\u05D8\u05D5\u05E8\u05D9\u05D4 \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05D2\u05D1\u05D5\u05DC" },
    route: { en: "Mae Sariang \u2192 Khun Yuam", he: "\u05DE\u05D0\u05D4 \u05E1\u05D0\u05E8\u05D9\u05D0\u05E0\u05D2 \u2190 \u05E7\u05D5\u05DF \u05D9\u05D5\u05D0\u05DD" },
    description: {
      en: "Continue north through a less hurried section of the loop, with Khun Yuam as the cultural anchor and seasonal mountain detours nearby.",
      he: "\u05DE\u05DE\u05E9\u05D9\u05DB\u05D9\u05DD \u05E6\u05E4\u05D5\u05E0\u05D4 \u05D1\u05E7\u05D8\u05E2 \u05E8\u05D2\u05D5\u05E2 \u05D9\u05D5\u05EA\u05E8 \u05E9\u05DC \u05D4\u05DC\u05D5\u05DC\u05D0\u05D4, \u05E2\u05DD \u05E7\u05D5\u05DF \u05D9\u05D5\u05D0\u05DD \u05DB\u05E2\u05D5\u05D2\u05DF \u05EA\u05E8\u05D1\u05D5\u05EA\u05D9 \u05D5\u05E1\u05D8\u05D9\u05D5\u05EA \u05D4\u05E8\u05E8\u05D9\u05D5\u05EA \u05E2\u05D5\u05E0\u05EA\u05D9\u05D5\u05EA \u05D1\u05E7\u05E8\u05D1\u05EA \u05DE\u05E7\u05D5\u05DD."
    },
    origin: "Mae Sariang Mae Hong Son Thailand",
    destination: "Khun Yuam Mae Hong Son Thailand",
    mapLabel: { en: "Open stage 2", he: "\u05E4\u05EA\u05D7\u05D5 \u05D0\u05EA \u05DE\u05E7\u05D8\u05E2 2" }
  },
  {
    id: "mae-hong-son-town",
    number: 3,
    name: { en: "The valley capital", he: "\u05D1\u05D9\u05E8\u05EA \u05D4\u05E2\u05DE\u05E7" },
    route: { en: "Khun Yuam \u2192 Mae Hong Son", he: "\u05E7\u05D5\u05DF \u05D9\u05D5\u05D0\u05DD \u2190 \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF" },
    description: {
      en: "Follow Highway 108 into Mae Hong Son town, where hilltop temples and the lake become the natural pause point of the loop.",
      he: "\u05DE\u05DE\u05E9\u05D9\u05DB\u05D9\u05DD \u05D1\u05DB\u05D1\u05D9\u05E9 108 \u05D0\u05DC \u05D4\u05E2\u05D9\u05E8 \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF, \u05E9\u05D1\u05D4 \u05DE\u05E7\u05D3\u05E9\u05D9\u05DD \u05E2\u05DC \u05D4\u05D4\u05E8 \u05D5\u05D4\u05D0\u05D2\u05DD \u05D9\u05D5\u05E6\u05E8\u05D9\u05DD \u05E0\u05E7\u05D5\u05D3\u05EA \u05E2\u05E6\u05D9\u05E8\u05D4 \u05D8\u05D1\u05E2\u05D9\u05EA \u05D1\u05DE\u05E1\u05DC\u05D5\u05DC."
    },
    origin: "Khun Yuam Mae Hong Son Thailand",
    destination: "Mae Hong Son Thailand",
    mapLabel: { en: "Open stage 3", he: "\u05E4\u05EA\u05D7\u05D5 \u05D0\u05EA \u05DE\u05E7\u05D8\u05E2 3" }
  },
  {
    id: "northern-detours",
    number: 4,
    name: { en: "Northern detours", he: "\u05E1\u05D8\u05D9\u05D5\u05EA \u05E6\u05E4\u05D5\u05E0\u05D9\u05D5\u05EA" },
    route: { en: "Mae Hong Son base day", he: "\u05D9\u05D5\u05DD \u05D1\u05E1\u05D9\u05E1 \u05D1\u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF" },
    description: {
      en: "Use a slower day for Su Tong Pae, Ban Rak Thai or Pang Ung, choosing only what fits current access, weather and your pace.",
      he: "\u05DE\u05E7\u05D3\u05D9\u05E9\u05D9\u05DD \u05D9\u05D5\u05DD \u05E8\u05D2\u05D5\u05E2 \u05DC\u05E1\u05D5 \u05D8\u05D5\u05E0\u05D2 \u05E4\u05D0\u05D4, \u05D1\u05D0\u05DF \u05E8\u05D0\u05E7 \u05EA\u05D0\u05D9 \u05D0\u05D5 \u05E4\u05D0\u05E0\u05D2 \u05D0\u05D5\u05E0\u05D2, \u05D5\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E8\u05E7 \u05DE\u05D4 \u05E9\u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05D2\u05D9\u05E9\u05D4, \u05DC\u05DE\u05D6\u05D2 \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05D5\u05DC\u05E7\u05E6\u05D1 \u05D4\u05E2\u05D3\u05DB\u05E0\u05D9\u05D9\u05DD."
    },
    origin: "Mae Hong Son Thailand",
    destination: "Ban Rak Thai Mae Hong Son Thailand",
    mapLabel: { en: "Open northern detour", he: "\u05E4\u05EA\u05D7\u05D5 \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05D9\u05D4 \u05D4\u05E6\u05E4\u05D5\u05E0\u05D9\u05EA" }
  },
  {
    id: "pang-mapha-pai",
    number: 5,
    name: { en: "Caves and high ridges", he: "\u05DE\u05E2\u05E8\u05D5\u05EA \u05D5\u05E8\u05DB\u05E1\u05D9\u05DD \u05D2\u05D1\u05D5\u05D4\u05D9\u05DD" },
    route: {
      en: "Mae Hong Son \u2192 Pang Mapha \u2192 Pai",
      he: "\u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u2190 \u05E4\u05D0\u05E0\u05D2 \u05DE\u05D0\u05E4\u05D4 \u2190 \u05E4\u05D0\u05D9"
    },
    description: {
      en: "Climb toward Pang Mapha for cave country and mountain viewpoints before following the bends east into Pai.",
      he: "\u05DE\u05D8\u05E4\u05E1\u05D9\u05DD \u05DC\u05DB\u05D9\u05D5\u05D5\u05DF \u05E4\u05D0\u05E0\u05D2 \u05DE\u05D0\u05E4\u05D4, \u05D0\u05D6\u05D5\u05E8 \u05E9\u05DC \u05DE\u05E2\u05E8\u05D5\u05EA \u05D5\u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05D4\u05E8\u05E8\u05D9\u05D5\u05EA, \u05D5\u05D0\u05D6 \u05DE\u05DE\u05E9\u05D9\u05DB\u05D9\u05DD \u05D1\u05E4\u05D9\u05EA\u05D5\u05DC\u05D9\u05DD \u05DE\u05D6\u05E8\u05D7\u05D4 \u05D0\u05DC \u05E4\u05D0\u05D9."
    },
    origin: "Mae Hong Son Thailand",
    destination: "Pai Mae Hong Son Thailand",
    mapLabel: { en: "Open stage 5", he: "\u05E4\u05EA\u05D7\u05D5 \u05D0\u05EA \u05DE\u05E7\u05D8\u05E2 5" }
  },
  {
    id: "return-chiang-mai",
    number: 6,
    name: { en: "The road home", he: "\u05D4\u05D3\u05E8\u05DA \u05D7\u05D6\u05E8\u05D4" },
    route: { en: "Pai \u2192 Chiang Mai", he: "\u05E4\u05D0\u05D9 \u2190 \u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9" },
    description: {
      en: "Return through the familiar mountain bends of Highway 1095, then reconnect with Highway 107 for Chiang Mai.",
      he: "\u05D7\u05D5\u05D6\u05E8\u05D9\u05DD \u05D3\u05E8\u05DA \u05E4\u05D9\u05EA\u05D5\u05DC\u05D9 \u05D4\u05D4\u05E8\u05D9\u05DD \u05D4\u05DE\u05D5\u05DB\u05E8\u05D9\u05DD \u05E9\u05DC \u05DB\u05D1\u05D9\u05E9 1095, \u05D5\u05DE\u05EA\u05D7\u05D1\u05E8\u05D9\u05DD \u05DC\u05DB\u05D1\u05D9\u05E9 107 \u05D1\u05D3\u05E8\u05DA \u05DC\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9."
    },
    origin: "Pai Mae Hong Son Thailand",
    destination: "Chiang Mai Thailand",
    mapLabel: { en: "Open stage 6", he: "\u05E4\u05EA\u05D7\u05D5 \u05D0\u05EA \u05DE\u05E7\u05D8\u05E2 6" }
  }
];
var MAE_HONG_SON_PACES = [
  {
    id: "4",
    label: { en: "4 days", he: "4 \u05D9\u05DE\u05D9\u05DD" },
    eyebrow: { en: "Fast and focused", he: "\u05DE\u05D4\u05D9\u05E8 \u05D5\u05DE\u05DE\u05D5\u05E7\u05D3" },
    summary: {
      en: "For experienced road travelers who are comfortable with longer days and a short list of essential stops.",
      he: "\u05DC\u05DE\u05D8\u05D9\u05D9\u05DC\u05D9 \u05DB\u05D1\u05D9\u05E9 \u05DE\u05E0\u05D5\u05E1\u05D9\u05DD \u05E9\u05E0\u05D5\u05D7 \u05DC\u05D4\u05DD \u05E2\u05DD \u05D9\u05DE\u05D9\u05DD \u05D0\u05E8\u05D5\u05DB\u05D9\u05DD \u05D5\u05E8\u05E9\u05D9\u05DE\u05D4 \u05E7\u05E6\u05E8\u05D4 \u05E9\u05DC \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05DE\u05E8\u05DB\u05D6\u05D9\u05D5\u05EA."
    },
    days: [
      { en: "Chiang Mai \u2192 Mae Sariang", he: "\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u2190 \u05DE\u05D0\u05D4 \u05E1\u05D0\u05E8\u05D9\u05D0\u05E0\u05D2" },
      { en: "Mae Sariang \u2192 Mae Hong Son", he: "\u05DE\u05D0\u05D4 \u05E1\u05D0\u05E8\u05D9\u05D0\u05E0\u05D2 \u2190 \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF" },
      { en: "Mae Hong Son \u2192 Pai", he: "\u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u2190 \u05E4\u05D0\u05D9" },
      { en: "Pai \u2192 Chiang Mai", he: "\u05E4\u05D0\u05D9 \u2190 \u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9" }
    ]
  },
  {
    id: "5",
    label: { en: "5 days", he: "5 \u05D9\u05DE\u05D9\u05DD" },
    eyebrow: { en: "Balanced loop", he: "\u05DC\u05D5\u05DC\u05D0\u05D4 \u05DE\u05D0\u05D5\u05D6\u05E0\u05EA" },
    summary: {
      en: "A practical balance of road time, Mae Hong Son culture, Tham Lod and the atmosphere of Pai.",
      he: "\u05D0\u05D9\u05D6\u05D5\u05DF \u05DE\u05E2\u05E9\u05D9 \u05D1\u05D9\u05DF \u05D6\u05DE\u05DF \u05E2\u05DC \u05D4\u05DB\u05D1\u05D9\u05E9, \u05D4\u05EA\u05E8\u05D1\u05D5\u05EA \u05E9\u05DC \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF, \u05EA\u05D0\u05DD \u05DC\u05D5\u05D3 \u05D5\u05D4\u05D0\u05D5\u05D5\u05D9\u05E8\u05D4 \u05E9\u05DC \u05E4\u05D0\u05D9."
    },
    days: [
      { en: "Chiang Mai \u2192 Mae Sariang", he: "\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u2190 \u05DE\u05D0\u05D4 \u05E1\u05D0\u05E8\u05D9\u05D0\u05E0\u05D2" },
      { en: "Mae Sariang \u2192 Mae Hong Son", he: "\u05DE\u05D0\u05D4 \u05E1\u05D0\u05E8\u05D9\u05D0\u05E0\u05D2 \u2190 \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF" },
      {
        en: "Mae Hong Son and northern detours",
        he: "\u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u05D5\u05D4\u05E1\u05D8\u05D9\u05D5\u05EA \u05D4\u05E6\u05E4\u05D5\u05E0\u05D9\u05D5\u05EA"
      },
      {
        en: "Mae Hong Son \u2192 Tham Lod \u2192 Pai",
        he: "\u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u2190 \u05EA\u05D0\u05DD \u05DC\u05D5\u05D3 \u2190 \u05E4\u05D0\u05D9"
      },
      { en: "Pai \u2192 Chiang Mai", he: "\u05E4\u05D0\u05D9 \u2190 \u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9" }
    ]
  },
  {
    id: "6",
    label: { en: "6 days", he: "6 \u05D9\u05DE\u05D9\u05DD" },
    eyebrow: { en: "WIRO recommended pace", he: "\u05D4\u05E7\u05E6\u05D1 \u05D4\u05DE\u05D5\u05DE\u05DC\u05E5 \u05E9\u05DC WIRO" },
    summary: {
      en: "The fullest expedition-atlas pace, with room for the western towns, a Mae Hong Son base day and fewer rushed decisions.",
      he: "\u05E7\u05E6\u05D1 \u05DE\u05DC\u05D0 \u05D1\u05E1\u05D2\u05E0\u05D5\u05DF \u05D0\u05D8\u05DC\u05E1 \u05DE\u05E1\u05E2, \u05E2\u05DD \u05D6\u05DE\u05DF \u05DC\u05E2\u05D9\u05D9\u05E8\u05D5\u05EA \u05D4\u05DE\u05E2\u05E8\u05D1, \u05D9\u05D5\u05DD \u05D1\u05E1\u05D9\u05E1 \u05D1\u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u05D5\u05E4\u05D7\u05D5\u05EA \u05D4\u05D7\u05DC\u05D8\u05D5\u05EA \u05D1\u05DC\u05D7\u05E5."
    },
    days: MAE_HONG_SON_STAGES.map((stage) => stage.route)
  }
];
var TAT_MAE_HONG_SON = "https://www.tourismthailand.org/Articles/mae-hong-son";
var TAT_NATURAL_ATTRACTIONS = "https://www.tourismthailand.org/Articles/4-natural-tourist-attractions-in-mae-hong-son";
var TAT_ESCAPE = "https://www.tourismthailand.org/Articles/mae-hong-son-pai-a-summary-escape-to-the-valley-of-ethnic-groups-2";
var TAT_MUST_DO = "https://thai.tourismthailand.org/Articles/5-must-do-in-mae-hong-son";
var TAT_TEN_STOPS = "https://thai.tourismthailand.org/Articles/10-%E0%B9%80%E0%B8%97%E0%B9%88-%E0%B8%99%E0%B9%88%E0%B8%B2%E0%B9%80%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%A2%E0%B8%A7-%E0%B9%81%E0%B8%A1%E0%B9%88%E0%B8%AE%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B8%AA%E0%B8%AD%E0%B8%99";
var MAE_HONG_SON_HIGHLIGHTS = [
  {
    id: "mae-sariang",
    name: { en: "Mae Sariang", he: "\u05DE\u05D0\u05D4 \u05E1\u05D0\u05E8\u05D9\u05D0\u05E0\u05D2" },
    description: {
      en: "A small riverside town that gives the southern side of the loop a slower, local beginning.",
      he: "\u05E2\u05D9\u05D9\u05E8\u05D4 \u05E7\u05D8\u05E0\u05D4 \u05E2\u05DC \u05D4\u05E0\u05D4\u05E8 \u05E9\u05DE\u05E2\u05E0\u05D9\u05E7\u05D4 \u05DC\u05E6\u05D3 \u05D4\u05D3\u05E8\u05D5\u05DE\u05D9 \u05E9\u05DC \u05D4\u05DC\u05D5\u05DC\u05D0\u05D4 \u05D4\u05EA\u05D7\u05DC\u05D4 \u05DE\u05E7\u05D5\u05DE\u05D9\u05EA \u05D5\u05E8\u05D2\u05D5\u05E2\u05D4 \u05D9\u05D5\u05EA\u05E8."
    },
    category: "town-food",
    stageId: "mae-sariang",
    searchQuery: "Mae Sariang Mae Hong Son Thailand",
    sourceUrl: TAT_MAE_HONG_SON,
    lastVerified: "2026-09-11",
    liveCheckRequired: false
  },
  {
    id: "khun-yuam-memorial",
    name: { en: "Khun Yuam memorial", he: "\u05D4\u05DE\u05D5\u05D6\u05D9\u05D0\u05D5\u05DF \u05D1\u05E7\u05D5\u05DF \u05D9\u05D5\u05D0\u05DD" },
    description: {
      en: "A focused history stop that adds context to the remote western road and its wartime connections.",
      he: "\u05E2\u05E6\u05D9\u05E8\u05EA \u05D4\u05D9\u05E1\u05D8\u05D5\u05E8\u05D9\u05D4 \u05DE\u05DE\u05D5\u05E7\u05D3\u05EA \u05E9\u05DE\u05D5\u05E1\u05D9\u05E4\u05D4 \u05D4\u05E7\u05E9\u05E8 \u05DC\u05D3\u05E8\u05DA \u05D4\u05DE\u05E2\u05E8\u05D1\u05D9\u05EA \u05D4\u05DE\u05E8\u05D5\u05D7\u05E7\u05EA \u05D5\u05DC\u05E7\u05E9\u05E8\u05D9\u05D4 \u05DE\u05EA\u05E7\u05D5\u05E4\u05EA \u05D4\u05DE\u05DC\u05D7\u05DE\u05D4."
    },
    category: "culture",
    stageId: "khun-yuam",
    searchQuery: "Thai-Japan Friendship Memorial Hall Khun Yuam Thailand",
    sourceUrl: TAT_MAE_HONG_SON,
    lastVerified: "2026-09-11",
    liveCheckRequired: true
  },
  {
    id: "doi-mae-u-kho",
    name: { en: "Doi Mae U Kho", he: "\u05D3\u05D5\u05D9 \u05DE\u05D0\u05D4 \u05D0\u05D5 \u05E7\u05D5" },
    description: {
      en: "A mountain detour known for seasonal Mexican sunflower fields; include it only when the bloom and access suit the trip.",
      he: "\u05E1\u05D8\u05D9\u05D9\u05D4 \u05D4\u05E8\u05E8\u05D9\u05EA \u05D4\u05D9\u05D3\u05D5\u05E2\u05D4 \u05D1\u05E9\u05D3\u05D5\u05EA \u05D7\u05DE\u05E0\u05D9\u05D5\u05EA \u05DE\u05E7\u05E1\u05D9\u05E7\u05E0\u05D9\u05D5\u05EA \u05E2\u05D5\u05E0\u05EA\u05D9\u05D9\u05DD; \u05DE\u05E9\u05DC\u05D1\u05D9\u05DD \u05D0\u05D5\u05EA\u05D4 \u05E8\u05E7 \u05DB\u05E9\u05D4\u05E4\u05E8\u05D9\u05D7\u05D4 \u05D5\u05D4\u05D2\u05D9\u05E9\u05D4 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05DC\u05D8\u05D9\u05D5\u05DC."
    },
    category: "seasonal",
    stageId: "khun-yuam",
    searchQuery: "Doi Mae U Kho Khun Yuam Mae Hong Son Thailand",
    sourceUrl: TAT_TEN_STOPS,
    lastVerified: "2026-09-11",
    liveCheckRequired: true
  },
  {
    id: "doi-kong-mu",
    name: { en: "Wat Phra That Doi Kong Mu", he: "\u05D5\u05D0\u05D8 \u05E4\u05E8\u05D4 \u05EA\u05D0\u05D8 \u05D3\u05D5\u05D9 \u05E7\u05D5\u05E0\u05D2 \u05DE\u05D5" },
    description: {
      en: "A hilltop temple above Mae Hong Son town, valued for the setting and broad valley outlook.",
      he: "\u05DE\u05E7\u05D3\u05E9 \u05E2\u05DC \u05E8\u05D0\u05E9 \u05D2\u05D1\u05E2\u05D4 \u05DE\u05E2\u05DC \u05D4\u05E2\u05D9\u05E8 \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF, \u05E2\u05DD \u05D0\u05D5\u05D5\u05D9\u05E8\u05D4 \u05DE\u05D9\u05D5\u05D7\u05D3\u05EA \u05D5\u05EA\u05E6\u05E4\u05D9\u05EA \u05E8\u05D7\u05D1\u05D4 \u05E2\u05DC \u05D4\u05E2\u05DE\u05E7."
    },
    category: "viewpoints",
    stageId: "mae-hong-son-town",
    searchQuery: "Wat Phra That Doi Kong Mu Mae Hong Son Thailand",
    sourceUrl: TAT_TEN_STOPS,
    lastVerified: "2026-09-11",
    liveCheckRequired: false
  },
  {
    id: "jong-kham-jong-klang",
    name: { en: "Jong Kham & Jong Klang", he: "\u05D2\u05F3\u05D5\u05E0\u05D2 \u05E7\u05D0\u05DD \u05D5\u05D2\u05F3\u05D5\u05E0\u05D2 \u05E7\u05DC\u05D0\u05E0\u05D2" },
    description: {
      en: "The lakeside temple pair gives Mae Hong Son town a distinctive evening and early-morning atmosphere.",
      he: "\u05E6\u05DE\u05D3 \u05D4\u05DE\u05E7\u05D3\u05E9\u05D9\u05DD \u05E9\u05E2\u05DC \u05E9\u05E4\u05EA \u05D4\u05D0\u05D2\u05DD \u05DE\u05E2\u05E0\u05D9\u05E7 \u05DC\u05E2\u05D9\u05E8 \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u05D0\u05D5\u05D5\u05D9\u05E8\u05D4 \u05DE\u05D9\u05D5\u05D7\u05D3\u05EA \u05D1\u05E2\u05E8\u05D1 \u05D5\u05D1\u05E9\u05E2\u05D5\u05EA \u05D4\u05D1\u05D5\u05E7\u05E8 \u05D4\u05DE\u05D5\u05E7\u05D3\u05DE\u05D5\u05EA."
    },
    category: "culture",
    stageId: "mae-hong-son-town",
    searchQuery: "Wat Jong Kham Wat Jong Klang Mae Hong Son Thailand",
    sourceUrl: TAT_ESCAPE,
    lastVerified: "2026-09-11",
    liveCheckRequired: false
  },
  {
    id: "su-tong-pae",
    name: { en: "Su Tong Pae Bridge", he: "\u05D2\u05E9\u05E8 \u05E1\u05D5 \u05D8\u05D5\u05E0\u05D2 \u05E4\u05D0\u05D4" },
    description: {
      en: "A bamboo bridge across rice fields and countryside north of town, best treated as a quiet cultural stop.",
      he: "\u05D2\u05E9\u05E8 \u05D1\u05DE\u05D1\u05D5\u05E7 \u05DE\u05E2\u05DC \u05E9\u05D3\u05D5\u05EA \u05D0\u05D5\u05E8\u05D6 \u05D5\u05DB\u05E4\u05E8\u05D9\u05DD \u05DE\u05E6\u05E4\u05D5\u05DF \u05DC\u05E2\u05D9\u05E8, \u05E9\u05DE\u05EA\u05D0\u05D9\u05DD \u05DB\u05E2\u05E6\u05D9\u05E8\u05D4 \u05EA\u05E8\u05D1\u05D5\u05EA\u05D9\u05EA \u05E9\u05E7\u05D8\u05D4."
    },
    category: "culture",
    stageId: "northern-detours",
    searchQuery: "Su Tong Pae Bridge Mae Hong Son Thailand",
    sourceUrl: TAT_NATURAL_ATTRACTIONS,
    lastVerified: "2026-09-11",
    liveCheckRequired: false
  },
  {
    id: "ban-rak-thai",
    name: { en: "Ban Rak Thai", he: "\u05D1\u05D0\u05DF \u05E8\u05D0\u05E7 \u05EA\u05D0\u05D9" },
    description: {
      en: "A lakeside tea village near the Myanmar border and a worthwhile detour when the itinerary has breathing room.",
      he: "\u05DB\u05E4\u05E8 \u05EA\u05D4 \u05E2\u05DC \u05E9\u05E4\u05EA \u05D0\u05D2\u05DD \u05E1\u05DE\u05D5\u05DA \u05DC\u05D2\u05D1\u05D5\u05DC \u05DE\u05D9\u05D0\u05E0\u05DE\u05E8, \u05E1\u05D8\u05D9\u05D9\u05D4 \u05DB\u05D3\u05D0\u05D9\u05EA \u05DB\u05E9\u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05DE\u05D0\u05E4\u05E9\u05E8 \u05D6\u05DE\u05DF \u05E8\u05D2\u05D5\u05E2."
    },
    category: "detours",
    stageId: "northern-detours",
    searchQuery: "Ban Rak Thai Mae Hong Son Thailand",
    sourceUrl: TAT_MUST_DO,
    lastVerified: "2026-09-11",
    liveCheckRequired: true
  },
  {
    id: "pang-ung",
    name: { en: "Pang Ung", he: "\u05E4\u05D0\u05E0\u05D2 \u05D0\u05D5\u05E0\u05D2" },
    description: {
      en: "A reservoir and pine-forest setting that needs a live access check before it is added to the day.",
      he: "\u05DE\u05D0\u05D2\u05E8 \u05DE\u05D9\u05DD \u05D1\u05E0\u05D5\u05E3 \u05E9\u05DC \u05D9\u05E2\u05E8 \u05D0\u05D5\u05E8\u05E0\u05D9\u05DD \u05E9\u05D3\u05D5\u05E8\u05E9 \u05D1\u05D3\u05D9\u05E7\u05EA \u05D2\u05D9\u05E9\u05D4 \u05E2\u05D3\u05DB\u05E0\u05D9\u05EA \u05DC\u05E4\u05E0\u05D9 \u05E9\u05DE\u05D5\u05E1\u05D9\u05E4\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05DC\u05D9\u05D5\u05DD."
    },
    category: "detours",
    stageId: "northern-detours",
    searchQuery: "Pang Ung Mae Hong Son Thailand",
    sourceUrl: TAT_TEN_STOPS,
    lastVerified: "2026-09-11",
    liveCheckRequired: true
  },
  {
    id: "tham-lod",
    name: { en: "Tham Lod Cave", he: "\u05DE\u05E2\u05E8\u05EA \u05EA\u05D0\u05DD \u05DC\u05D5\u05D3" },
    description: {
      en: "A major cave system near Pang Mapha. Guide, raft and operating conditions should be checked before arrival.",
      he: "\u05DE\u05E2\u05E8\u05DB\u05EA \u05DE\u05E2\u05E8\u05D5\u05EA \u05DE\u05E8\u05DB\u05D6\u05D9\u05EA \u05DC\u05D9\u05D3 \u05E4\u05D0\u05E0\u05D2 \u05DE\u05D0\u05E4\u05D4. \u05D9\u05E9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DE\u05E8\u05D0\u05E9 \u05DE\u05D3\u05E8\u05D9\u05DA, \u05E8\u05E4\u05E1\u05D5\u05D3\u05D4 \u05D5\u05EA\u05E0\u05D0\u05D9 \u05E4\u05E2\u05D9\u05DC\u05D5\u05EA."
    },
    category: "nature",
    stageId: "pang-mapha-pai",
    searchQuery: "Tham Lod Cave Pang Mapha Mae Hong Son Thailand",
    sourceUrl: TAT_NATURAL_ATTRACTIONS,
    lastVerified: "2026-09-11",
    liveCheckRequired: true
  },
  {
    id: "ban-jabo",
    name: { en: "Ban Jabo viewpoint", he: "\u05EA\u05E6\u05E4\u05D9\u05EA \u05D1\u05D0\u05DF \u05D2\u05F3\u05D0\u05D1\u05D5" },
    description: {
      en: "A mountain-village viewpoint above layered valleys on the Pang Mapha side of the loop.",
      he: "\u05EA\u05E6\u05E4\u05D9\u05EA \u05DE\u05DB\u05E4\u05E8 \u05D4\u05E8\u05E8\u05D9 \u05DE\u05E2\u05DC \u05E2\u05DE\u05E7\u05D9\u05DD \u05DE\u05D3\u05D5\u05E8\u05D2\u05D9\u05DD \u05D1\u05E6\u05D3 \u05E9\u05DC \u05E4\u05D0\u05E0\u05D2 \u05DE\u05D0\u05E4\u05D4."
    },
    category: "viewpoints",
    stageId: "pang-mapha-pai",
    searchQuery: "Ban Jabo viewpoint Pang Mapha Thailand",
    sourceUrl: "https://www.tourismthailand.org/Articles/5-viewpoints-en",
    lastVerified: "2026-09-11",
    liveCheckRequired: true
  },
  {
    id: "pai-canyon",
    name: { en: "Pai Canyon", he: "\u05E7\u05E0\u05D9\u05D5\u05DF \u05E4\u05D0\u05D9" },
    description: {
      en: "An exposed ridge landscape near Pai; enjoy the viewpoint and treat narrow trails with care.",
      he: "\u05E0\u05D5\u05E3 \u05E8\u05DB\u05E1\u05D9\u05DD \u05D7\u05E9\u05D5\u05E3 \u05DC\u05D9\u05D3 \u05E4\u05D0\u05D9; \u05E0\u05D4\u05E0\u05D9\u05DD \u05DE\u05D4\u05EA\u05E6\u05E4\u05D9\u05EA \u05D5\u05E0\u05D6\u05D4\u05E8\u05D9\u05DD \u05D1\u05E9\u05D1\u05D9\u05DC\u05D9 \u05D4\u05D4\u05DC\u05D9\u05DB\u05D4 \u05D4\u05E6\u05E8\u05D9\u05DD."
    },
    category: "viewpoints",
    stageId: "pang-mapha-pai",
    searchQuery: "Pai Canyon Mae Hong Son Thailand",
    sourceUrl: TAT_NATURAL_ATTRACTIONS,
    lastVerified: "2026-09-11",
    liveCheckRequired: false
  },
  {
    id: "pai-town",
    name: { en: "Pai town", he: "\u05D4\u05E2\u05D9\u05D9\u05E8\u05D4 \u05E4\u05D0\u05D9" },
    description: {
      en: "A lively final overnight stop with food, cafes and an easy base for a slower morning before Chiang Mai.",
      he: "\u05EA\u05D7\u05E0\u05EA \u05DC\u05D9\u05DC\u05D4 \u05EA\u05D5\u05E1\u05E1\u05EA \u05D0\u05D7\u05E8\u05D5\u05E0\u05D4 \u05E2\u05DD \u05D0\u05D5\u05DB\u05DC \u05D5\u05D1\u05EA\u05D9 \u05E7\u05E4\u05D4, \u05D5\u05D1\u05E1\u05D9\u05E1 \u05E0\u05D5\u05D7 \u05DC\u05D1\u05D5\u05E7\u05E8 \u05E8\u05D2\u05D5\u05E2 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D7\u05D6\u05E8\u05D4 \u05DC\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9."
    },
    category: "town-food",
    stageId: "pang-mapha-pai",
    searchQuery: "Pai Walking Street Mae Hong Son Thailand",
    sourceUrl: TAT_ESCAPE,
    lastVerified: "2026-09-11",
    liveCheckRequired: false
  }
];
var MAE_HONG_SON_VEHICLE_NOTES = {
  motorcycle: [
    {
      en: "Best for experienced riders comfortable with repeated mountain bends and changing surfaces.",
      he: "\u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05E8\u05D5\u05DB\u05D1\u05D9\u05DD \u05DE\u05E0\u05D5\u05E1\u05D9\u05DD \u05E9\u05E0\u05D5\u05D7 \u05DC\u05D4\u05DD \u05E2\u05DD \u05E8\u05E6\u05E3 \u05E4\u05D9\u05EA\u05D5\u05DC\u05D9 \u05D4\u05E8\u05D9\u05DD \u05D5\u05DE\u05E9\u05D8\u05D7\u05D9\u05DD \u05DE\u05E9\u05EA\u05E0\u05D9\u05DD."
    },
    {
      en: "Keep luggage compact and protect time for fuel, weather and fatigue checks.",
      he: "\u05E9\u05DE\u05E8\u05D5 \u05E2\u05DC \u05E6\u05D9\u05D5\u05D3 \u05E7\u05D5\u05DE\u05E4\u05E7\u05D8\u05D9 \u05D5\u05D4\u05E9\u05D0\u05D9\u05E8\u05D5 \u05D6\u05DE\u05DF \u05DC\u05D1\u05D3\u05D9\u05E7\u05D5\u05EA \u05D3\u05DC\u05E7, \u05DE\u05D6\u05D2 \u05D0\u05D5\u05D5\u05D9\u05E8 \u05D5\u05E2\u05D9\u05D9\u05E4\u05D5\u05EA."
    }
  ],
  "4x4": [
    {
      en: "A private 4x4 gives families and mixed-pace groups more shelter and room for luggage.",
      he: "\u05E8\u05DB\u05D1 4x4 \u05E4\u05E8\u05D8\u05D9 \u05DE\u05E2\u05E0\u05D9\u05E7 \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05D5\u05DC\u05E7\u05D1\u05D5\u05E6\u05D5\u05EA \u05D1\u05E7\u05E6\u05D1 \u05DE\u05D2\u05D5\u05D5\u05DF \u05D9\u05D5\u05EA\u05E8 \u05D4\u05D2\u05E0\u05D4 \u05D5\u05DE\u05E7\u05D5\u05DD \u05DC\u05E6\u05D9\u05D5\u05D3."
    },
    {
      en: "Long mountain days still require realistic stop choices and an alert driver.",
      he: "\u05D2\u05DD \u05D1\u05E8\u05DB\u05D1, \u05D9\u05DE\u05D9 \u05D4\u05E8\u05D9\u05DD \u05D0\u05E8\u05D5\u05DB\u05D9\u05DD \u05D3\u05D5\u05E8\u05E9\u05D9\u05DD \u05D1\u05D7\u05D9\u05E8\u05EA \u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05DE\u05E6\u05D9\u05D0\u05D5\u05EA\u05D9\u05EA \u05D5\u05E0\u05D4\u05D2 \u05E2\u05E8\u05E0\u05D9."
    }
  ]
};

// shared/motorcycleTours.ts
var MOTORCYCLE_TOUR_OPTIONS = [
  {
    id: "three",
    title: {
      en: "Northern Thailand Loop \xB7 3 Days",
      he: "\u05DC\u05D5\u05DC\u05D0\u05EA \u05E6\u05E4\u05D5\u05DF \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3 \xB7 3 \u05D9\u05DE\u05D9\u05DD"
    },
    summary: {
      en: "Chiang Mai \xB7 Pai \xB7 Mae Hong Son \xB7 Chiang Mai. A compact, scenic loop with caves, villages and mountain roads.",
      he: "\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \xB7 \u05E4\u05D0\u05D9 \xB7 \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \xB7 \u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9. \u05DC\u05D5\u05DC\u05D0\u05D4 \u05E7\u05E6\u05E8\u05D4 \u05E2\u05DD \u05DE\u05E2\u05E8\u05D5\u05EA, \u05DB\u05E4\u05E8\u05D9\u05DD \u05D5\u05DB\u05D1\u05D9\u05E9\u05D9 \u05D4\u05E8\u05D9\u05DD."
    },
    meta: {
      en: "3 days / 2 nights \xB7 about 550 km",
      he: "3 \u05D9\u05DE\u05D9\u05DD / 2 \u05DC\u05D9\u05DC\u05D5\u05EA \xB7 \u05DB-550 \u05E7\u05F4\u05DE"
    },
    details: [
      {
        en: "Day 1: Chiang Mai to Pai via Mok Fa Waterfall and Pai Canyon sunset.",
        he: "\u05D9\u05D5\u05DD 1: \u05DE\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05DC\u05E4\u05D0\u05D9 \u05D3\u05E8\u05DA \u05DE\u05E4\u05DC \u05DE\u05D5\u05E7 \u05E4\u05D0\u05D4 \u05D5\u05E9\u05E7\u05D9\u05E2\u05D4 \u05D1\u05E7\u05E0\u05D9\u05D5\u05DF \u05E4\u05D0\u05D9."
      },
      {
        en: "Day 2: Pai to Mae Hong Son via Tham Lod Cave, Ban Jabo and a Long Neck Karen village boat ride.",
        he: "\u05D9\u05D5\u05DD 2: \u05DE\u05E4\u05D0\u05D9 \u05DC\u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u05D3\u05E8\u05DA \u05DE\u05E2\u05E8\u05EA \u05EA\u05D0\u05DD \u05DC\u05D5\u05D3, \u05D1\u05D0\u05DF \u05D2\u05F3\u05D0\u05D1\u05D5 \u05D5\u05E9\u05D9\u05D8 \u05DC\u05DB\u05E4\u05E8 \u05E7\u05D0\u05E8\u05DF \u05D0\u05E8\u05D5\u05DA \u05D4\u05E6\u05D5\u05D5\u05D0\u05E8."
      },
      {
        en: "Day 3: Mae Hong Son to Chiang Mai through the Mae Hong Son Loop mountain roads.",
        he: "\u05D9\u05D5\u05DD 3: \u05DE\u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u05DC\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05D1\u05DB\u05D1\u05D9\u05E9\u05D9 \u05D4\u05D4\u05E8\u05D9\u05DD \u05E9\u05DC \u05DC\u05D5\u05DC\u05D0\u05EA \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF."
      }
    ]
  },
  {
    id: "five",
    title: {
      en: "Ride Beyond Borders \xB7 5 Days",
      he: "\u05E8\u05D5\u05DB\u05D1\u05D9\u05DD \u05DE\u05E2\u05D1\u05E8 \u05DC\u05D2\u05D1\u05D5\u05DC\u05D5\u05EA \xB7 5 \u05D9\u05DE\u05D9\u05DD"
    },
    summary: {
      en: "Chiang Mai \xB7 Mae Hong Son \xB7 Pai \xB7 Thaton \xB7 Chiang Rai. The complete Off Trail Thailand adventure.",
      he: "\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \xB7 \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \xB7 \u05E4\u05D0\u05D9 \xB7 \u05EA\u05D0\u05D8\u05DF \xB7 \u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05E8\u05D0\u05D9. \u05D4\u05E8\u05E4\u05EA\u05E7\u05EA Off Trail Thailand \u05D4\u05DE\u05DC\u05D0\u05D4."
    },
    meta: {
      en: "5 days / 4 nights \xB7 approximately 1,115 km \xB7 100% paved",
      he: "5 \u05D9\u05DE\u05D9\u05DD / 4 \u05DC\u05D9\u05DC\u05D5\u05EA \xB7 \u05DB-1,115 \u05E7\u05F4\u05DE \xB7 \u05DB\u05D1\u05D9\u05E9\u05D9\u05DD \u05E1\u05DC\u05D5\u05DC\u05D9\u05DD"
    },
    details: [
      {
        en: "Day 1 \xB7 Chiang Mai \u2192 Doi Inthanon \u2192 Mae Hong Son: Thailand\u2019s highest peak (2,565 m), Wachirathan Waterfall and Mae Chaem. 240 km \xB7 6\u20136.5 hours. Overnight: Fern Resort Mae Hong Son.",
        he: "\u05D9\u05D5\u05DD 1 \xB7 \u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u2192 \u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF \u2192 \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF: \u05D4\u05E4\u05E1\u05D2\u05D4 \u05D4\u05D2\u05D1\u05D5\u05D4\u05D4 \u05D1\u05EA\u05D0\u05D9\u05DC\u05E0\u05D3 (2,565 \u05DE\u05F3), \u05DE\u05E4\u05DC \u05D5\u05E6\u05F3\u05D9\u05E8\u05D0\u05D8\u05D0\u05DF \u05D5\u05DE\u05D0\u05D4 \u05E6\u05F3\u05D0\u05DD. 240 \u05E7\u05F4\u05DE \xB7 6\u20136.5 \u05E9\u05E2\u05D5\u05EA. \u05DC\u05D9\u05E0\u05D4: Fern Resort Mae Hong Son."
      },
      {
        en: "Day 2 \xB7 Mae Hong Son \u2192 Pai: optional Long Neck Karen Village boat excursion, Tham Lod Cave bamboo raft and the mountain curves into Pai. 210 km \xB7 4.5\u20135 hours. Overnight: The Quarter Pai.",
        he: "\u05D9\u05D5\u05DD 2 \xB7 \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u2192 \u05E4\u05D0\u05D9: \u05E9\u05D9\u05D8 \u05D0\u05D5\u05E4\u05E6\u05D9\u05D5\u05E0\u05DC\u05D9 \u05DC\u05DB\u05E4\u05E8 \u05E7\u05D0\u05E8\u05DF \u05D0\u05E8\u05D5\u05DA \u05D4\u05E6\u05D5\u05D5\u05D0\u05E8, \u05E8\u05E4\u05E1\u05D5\u05D3\u05EA \u05D1\u05DE\u05D1\u05D5\u05E7 \u05D1\u05DE\u05E2\u05E8\u05EA \u05EA\u05D0\u05DD \u05DC\u05D5\u05D3 \u05D5\u05DB\u05D1\u05D9\u05E9\u05D9 \u05D4\u05E8\u05D9\u05DD \u05DC\u05E4\u05D0\u05D9. 210 \u05E7\u05F4\u05DE \xB7 4.5\u20135 \u05E9\u05E2\u05D5\u05EA. \u05DC\u05D9\u05E0\u05D4: The Quarter Pai."
      },
      {
        en: "Day 3 \xB7 Pai \u2192 Mae Taeng \u2192 Thaton: viewpoints, coffee, an ethical elephant sanctuary and Wat Thaton before sunset. 270 km \xB7 6\u20136.5 hours. Overnight: Maekok River Village Resort.",
        he: "\u05D9\u05D5\u05DD 3 \xB7 \u05E4\u05D0\u05D9 \u2192 \u05DE\u05D0\u05D4 \u05D8\u05D0\u05E0\u05D2 \u2192 \u05EA\u05D0\u05D8\u05DF: \u05EA\u05E6\u05E4\u05D9\u05D5\u05EA, \u05E7\u05E4\u05D4, \u05DE\u05E7\u05DC\u05D8 \u05E4\u05D9\u05DC\u05D9\u05DD \u05D0\u05EA\u05D9 \u05D5\u05DE\u05E7\u05D3\u05E9 \u05D5\u05D0\u05D8 \u05EA\u05D0\u05D8\u05DF \u05DC\u05E4\u05E0\u05D9 \u05D4\u05E9\u05E7\u05D9\u05E2\u05D4. 270 \u05E7\u05F4\u05DE \xB7 6\u20136.5 \u05E9\u05E2\u05D5\u05EA. \u05DC\u05D9\u05E0\u05D4: Maekok River Village Resort."
      },
      {
        en: "Day 4 \xB7 Thaton \u2192 Doi Mae Salong \u2192 Golden Triangle \u2192 Chiang Rai: tea plantations, Chinese heritage, Mekong River boat excursion and borderland history. 200 km \xB7 4\u20135 hours. Overnight: Diamond Park Inn Chiang Rai Resort.",
        he: "\u05D9\u05D5\u05DD 4 \xB7 \u05EA\u05D0\u05D8\u05DF \u2192 \u05D3\u05D5\u05D9 \u05DE\u05D0\u05D4 \u05E1\u05D0\u05DC\u05D5\u05E0\u05D2 \u2192 \u05DE\u05E9\u05D5\u05DC\u05E9 \u05D4\u05D6\u05D4\u05D1 \u2192 \u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05E8\u05D0\u05D9: \u05DE\u05D8\u05E2\u05D9 \u05EA\u05D4, \u05DE\u05D5\u05E8\u05E9\u05EA \u05E1\u05D9\u05E0\u05D9\u05EA, \u05E9\u05D9\u05D8 \u05D1\u05DE\u05E7\u05D5\u05E0\u05D2 \u05D5\u05D4\u05D9\u05E1\u05D8\u05D5\u05E8\u05D9\u05D9\u05EA \u05D0\u05D6\u05D5\u05E8 \u05D4\u05D2\u05D1\u05D5\u05DC. 200 \u05E7\u05F4\u05DE \xB7 4\u20135 \u05E9\u05E2\u05D5\u05EA. \u05DC\u05D9\u05E0\u05D4: Diamond Park Inn Chiang Rai Resort."
      },
      {
        en: "Day 5 \xB7 Chiang Rai \u2192 Wat Rong Khun \u2192 Chiang Mai: visit the White Temple, return the motorcycle and transfer to your hotel. 180\u2013190 km \xB7 3.5\u20134.5 hours. Expected arrival: around 15:00.",
        he: "\u05D9\u05D5\u05DD 5 \xB7 \u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05E8\u05D0\u05D9 \u2192 \u05D5\u05D0\u05D8 \u05E8\u05D5\u05E0\u05D2 \u05E7\u05D5\u05DF \u2192 \u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9: \u05D1\u05D9\u05E7\u05D5\u05E8 \u05D1\u05DE\u05E7\u05D3\u05E9 \u05D4\u05DC\u05D1\u05DF, \u05D4\u05D7\u05D6\u05E8\u05EA \u05D4\u05D0\u05D5\u05E4\u05E0\u05D5\u05E2 \u05D5\u05D4\u05E2\u05D1\u05E8\u05D4 \u05DC\u05DE\u05DC\u05D5\u05DF. 180\u2013190 \u05E7\u05F4\u05DE \xB7 3.5\u20134.5 \u05E9\u05E2\u05D5\u05EA. \u05D4\u05D2\u05E2\u05D4 \u05E6\u05E4\u05D5\u05D9\u05D4: \u05D1\u05E1\u05D1\u05D9\u05D1\u05D5\u05EA 15:00."
      }
    ]
  },
  {
    id: "custom",
    title: { en: "Build Your Own Tour", he: "\u05D1\u05E0\u05D5 \u05D0\u05EA \u05D4\u05D8\u05D9\u05D5\u05DC \u05E9\u05DC\u05DB\u05DD" },
    summary: {
      en: "Choose the days, roads, riding pace, stays and experiences that fit your group.",
      he: "\u05D1\u05D7\u05E8\u05D5 \u05D0\u05EA \u05DE\u05E1\u05E4\u05E8 \u05D4\u05D9\u05DE\u05D9\u05DD, \u05D4\u05DB\u05D1\u05D9\u05E9\u05D9\u05DD, \u05E7\u05E6\u05D1 \u05D4\u05E8\u05DB\u05D9\u05D1\u05D4, \u05D4\u05DC\u05D9\u05E0\u05D5\u05EA \u05D5\u05D4\u05D7\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05DE\u05EA\u05D0\u05D9\u05DE\u05D9\u05DD \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E9\u05DC\u05DB\u05DD."
    },
    meta: {
      en: "Flexible dates \xB7 route \xB7 pace \xB7 support",
      he: "\u05EA\u05D0\u05E8\u05D9\u05DB\u05D9\u05DD \xB7 \u05DE\u05E1\u05DC\u05D5\u05DC \xB7 \u05E7\u05E6\u05D1 \xB7 \u05EA\u05DE\u05D9\u05DB\u05D4 \u05D2\u05DE\u05D9\u05E9\u05D9\u05DD"
    },
    details: [
      {
        en: "Combine the Mae Hong Son Loop, Pai, Doi Inthanon, Doi Mae Salong, Chiang Rai or other northern roads.",
        he: "\u05E9\u05DC\u05D1\u05D5 \u05D0\u05EA \u05DC\u05D5\u05DC\u05D0\u05EA \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF, \u05E4\u05D0\u05D9, \u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF, \u05D3\u05D5\u05D9 \u05DE\u05D0\u05D4 \u05E1\u05D0\u05DC\u05D5\u05E0\u05D2, \u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05E8\u05D0\u05D9 \u05D0\u05D5 \u05DB\u05D1\u05D9\u05E9\u05D9\u05DD \u05E6\u05E4\u05D5\u05E0\u05D9\u05D9\u05DD \u05D0\u05D7\u05E8\u05D9\u05DD."
      },
      {
        en: "Tell us your riding level, preferred daily distance, hotel style, must-see places and support needs.",
        he: "\u05E1\u05E4\u05E8\u05D5 \u05DC\u05E0\u05D5 \u05E2\u05DC \u05E8\u05DE\u05EA \u05D4\u05E8\u05DB\u05D9\u05D1\u05D4, \u05D4\u05DE\u05E8\u05D7\u05E7 \u05D4\u05D9\u05D5\u05DE\u05D9, \u05E1\u05D2\u05E0\u05D5\u05DF \u05D4\u05DE\u05DC\u05D5\u05E0\u05D5\u05EA, \u05D4\u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05E9\u05D7\u05E9\u05D5\u05D1 \u05DC\u05DB\u05DD \u05DC\u05E8\u05D0\u05D5\u05EA \u05D5\u05E6\u05E8\u05DB\u05D9 \u05D4\u05EA\u05DE\u05D9\u05DB\u05D4."
      },
      {
        en: "We will shape a personal route and confirm availability, inclusions and the final quotation with you.",
        he: "\u05E0\u05D1\u05E0\u05D4 \u05E2\u05D1\u05D5\u05E8\u05DB\u05DD \u05DE\u05E1\u05DC\u05D5\u05DC \u05D0\u05D9\u05E9\u05D9 \u05D5\u05E0\u05D0\u05E9\u05E8 \u05D0\u05D9\u05EA\u05DB\u05DD \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA, \u05DE\u05D4 \u05DB\u05DC\u05D5\u05DC \u05D5\u05D4\u05E6\u05E2\u05EA \u05DE\u05D7\u05D9\u05E8 \u05E1\u05D5\u05E4\u05D9\u05EA."
      }
    ]
  }
];
var MOTORCYCLE_HIGHLIGHTS = [
  { en: "More than 2,500 mountain curves", he: "\u05D9\u05D5\u05EA\u05E8 \u05DE-2,500 \u05E4\u05E0\u05D9\u05D5\u05EA \u05D4\u05E8\u05E8\u05D9\u05D5\u05EA" },
  { en: "Doi Inthanon National Park", he: "\u05D4\u05E4\u05D0\u05E8\u05E7 \u05D4\u05DC\u05D0\u05D5\u05DE\u05D9 \u05D3\u05D5\u05D9 \u05D0\u05D9\u05E0\u05EA\u05E0\u05D5\u05DF" },
  { en: "Tham Lod Cave bamboo rafting", he: "\u05E8\u05E4\u05E1\u05D5\u05D3\u05EA \u05D1\u05DE\u05D1\u05D5\u05E7 \u05D1\u05DE\u05E2\u05E8\u05EA \u05EA\u05D0\u05DD \u05DC\u05D5\u05D3" },
  { en: "Long Neck Karen Village", he: "\u05DB\u05E4\u05E8 \u05E7\u05D0\u05E8\u05DF \u05D0\u05E8\u05D5\u05DA \u05D4\u05E6\u05D5\u05D5\u05D0\u05E8" },
  { en: "Ethical elephant sanctuary", he: "\u05DE\u05E7\u05DC\u05D8 \u05E4\u05D9\u05DC\u05D9\u05DD \u05D0\u05EA\u05D9" },
  { en: "Doi Mae Salong tea plantations", he: "\u05DE\u05D8\u05E2\u05D9 \u05D4\u05EA\u05D4 \u05E9\u05DC \u05D3\u05D5\u05D9 \u05DE\u05D0\u05D4 \u05E1\u05D0\u05DC\u05D5\u05E0\u05D2" },
  { en: "Golden Triangle and Mekong boat trip", he: "\u05DE\u05E9\u05D5\u05DC\u05E9 \u05D4\u05D6\u05D4\u05D1 \u05D5\u05E9\u05D9\u05D8 \u05D1\u05DE\u05E7\u05D5\u05E0\u05D2" },
  { en: "White Temple (Wat Rong Khun)", he: "\u05D4\u05DE\u05E7\u05D3\u05E9 \u05D4\u05DC\u05D1\u05DF (\u05D5\u05D0\u05D8 \u05E8\u05D5\u05E0\u05D2 \u05E7\u05D5\u05DF)" }
];

// shared/samoengLoop.ts
var SAMOENG_CATEGORIES = [
  { id: "all", label: { en: "All highlights", he: "\u05DB\u05DC \u05D4\u05DE\u05E7\u05D5\u05DE\u05D5\u05EA" } },
  { id: "nature", label: { en: "Waterfalls & nature", he: "\u05DE\u05E4\u05DC\u05D9\u05DD \u05D5\u05D8\u05D1\u05E2" } },
  { id: "views", label: { en: "Views & gardens", he: "\u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05D5\u05D2\u05E0\u05D9\u05DD" } },
  { id: "culture", label: { en: "Temples & culture", he: "\u05DE\u05E7\u05D3\u05E9\u05D9\u05DD \u05D5\u05EA\u05E8\u05D1\u05D5\u05EA" } },
  { id: "adventure", label: { en: "Adventure", he: "\u05D0\u05D8\u05E8\u05E7\u05E6\u05D9\u05D5\u05EA \u05D0\u05E7\u05E1\u05D8\u05E8\u05D9\u05DD" } },
  { id: "family", label: { en: "Family & animals", he: "\u05DE\u05E9\u05E4\u05D7\u05D4 \u05D5\u05D1\u05E2\u05DC\u05D9 \u05D7\u05D9\u05D9\u05DD" } },
  { id: "food", label: { en: "Cafes & food", he: "\u05D1\u05EA\u05D9 \u05E7\u05E4\u05D4 \u05D5\u05D0\u05D5\u05DB\u05DC" } }
];
var SAMOENG_ROUTE_STAGES = [
  {
    name: { en: "Chiang Mai to Mae Rim", he: "\u05DE\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9 \u05DC\u05DE\u05D0\u05D4 \u05E8\u05D9\u05DD" },
    description: {
      en: "Leave the city and settle into the ride before the mountain road begins.",
      he: "\u05D9\u05D5\u05E6\u05D0\u05D9\u05DD \u05DE\u05D4\u05E2\u05D9\u05E8 \u05D5\u05E0\u05DB\u05E0\u05E1\u05D9\u05DD \u05DC\u05E7\u05E6\u05D1 \u05DC\u05E4\u05E0\u05D9 \u05EA\u05D7\u05D9\u05DC\u05EA \u05DB\u05D1\u05D9\u05E9 \u05D4\u05D4\u05E8\u05D9\u05DD."
    }
  },
  {
    name: { en: "Mae Sa and Pong Yaeng", he: "\u05DE\u05D0\u05D4 \u05E1\u05D4 \u05D5\u05E4\u05D5\u05E0\u05D2 \u05D9\u05D0\u05E0\u05D2" },
    description: {
      en: "Waterfalls, gardens and activity stops along Route 1096.",
      he: "\u05DE\u05E4\u05DC\u05D9\u05DD, \u05D2\u05E0\u05D9\u05DD \u05D5\u05D0\u05D8\u05E8\u05E7\u05E6\u05D9\u05D5\u05EA \u05DC\u05D0\u05D5\u05E8\u05DA \u05DB\u05D1\u05D9\u05E9 1096."
    }
  },
  {
    name: { en: "Samoeng mountains", he: "\u05D4\u05E8\u05D9 \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2" },
    description: {
      en: "The quiet, winding western section through forest and valley scenery.",
      he: "\u05D4\u05E7\u05D8\u05E2 \u05D4\u05DE\u05E2\u05E8\u05D1\u05D9 \u05D4\u05E9\u05E7\u05D8 \u05D5\u05D4\u05DE\u05E4\u05D5\u05EA\u05DC, \u05D1\u05D9\u05DF \u05D9\u05E2\u05E8\u05D5\u05EA \u05D5\u05E0\u05D5\u05E4\u05D9 \u05E2\u05DE\u05E7."
    }
  },
  {
    name: { en: "Doi Kham to Chiang Mai", he: "\u05DE\u05D3\u05D5\u05D9 \u05E7\u05D0\u05DD \u05DC\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9" },
    description: {
      en: "Return toward the city with optional temple and sunset stops.",
      he: "\u05D7\u05D5\u05D6\u05E8\u05D9\u05DD \u05DC\u05E2\u05D9\u05E8 \u05E2\u05DD \u05D0\u05E4\u05E9\u05E8\u05D5\u05EA \u05DC\u05E2\u05E6\u05D9\u05E8\u05D5\u05EA \u05D1\u05DE\u05E7\u05D3\u05E9\u05D9\u05DD \u05D5\u05D1\u05E9\u05E7\u05D9\u05E2\u05D4."
    }
  }
];
var SAMOENG_ATTRACTIONS = [
  {
    id: "mae-sa-waterfall",
    name: "Mae Sa Waterfall",
    category: "nature",
    searchQuery: "Mae Sa Waterfall Chiang Mai Thailand",
    description: {
      en: "A forest waterfall stop with several tiers to explore.",
      he: "\u05E2\u05E6\u05D9\u05E8\u05EA \u05DE\u05E4\u05DC \u05D1\u05D9\u05E2\u05E8 \u05E2\u05DD \u05DE\u05E1\u05E4\u05E8 \u05DE\u05E4\u05DC\u05E1\u05D9\u05DD \u05DC\u05D8\u05D9\u05D5\u05DC."
    }
  },
  {
    id: "tat-phanarom",
    name: "Cascade 7 Tat Phanarom",
    category: "nature",
    searchQuery: "Cascade 7 Tat Phanarom Chiang Mai Thailand",
    description: {
      en: "A quieter nature stop saved in WIRO\u2019s loop collection.",
      he: "\u05E2\u05E6\u05D9\u05E8\u05EA \u05D8\u05D1\u05E2 \u05E9\u05E7\u05D8\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05DE\u05EA\u05D5\u05DA \u05D0\u05D5\u05E1\u05E3 \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC \u05E9\u05DC WIRO."
    }
  },
  {
    id: "ob-khan-national-park",
    name: "Ob Khan National Park",
    category: "nature",
    searchQuery: "Ob Khan National Park Chiang Mai Thailand",
    description: {
      en: "River, rock formations and forest near the southern side of the loop.",
      he: "\u05E0\u05D4\u05E8, \u05EA\u05E6\u05D5\u05E8\u05D5\u05EA \u05E1\u05DC\u05E2 \u05D5\u05D9\u05E2\u05E8 \u05D1\u05E6\u05D3 \u05D4\u05D3\u05E8\u05D5\u05DE\u05D9 \u05E9\u05DC \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC."
    }
  },
  {
    id: "mae-sap-cave",
    name: "Mae Sap Cave",
    category: "nature",
    searchQuery: "Mae Sap Cave Samoeng Chiang Mai Thailand",
    description: {
      en: "An optional cave detour for riders with time to explore.",
      he: "\u05E1\u05D8\u05D9\u05D9\u05D4 \u05D0\u05D5\u05E4\u05E6\u05D9\u05D5\u05E0\u05DC\u05D9\u05EA \u05DC\u05DE\u05E2\u05E8\u05D4 \u05DC\u05DE\u05D9 \u05E9\u05D9\u05E9 \u05D6\u05DE\u05DF \u05DC\u05D7\u05E7\u05D5\u05E8."
    }
  },
  {
    id: "mon-jam",
    name: "Mon Jam",
    category: "views",
    searchQuery: "Mon Jam Chiang Mai Thailand",
    description: {
      en: "Mountain gardens and wide Mae Rim valley views.",
      he: "\u05D2\u05E0\u05D9\u05DD \u05D4\u05E8\u05E8\u05D9\u05D9\u05DD \u05D5\u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05E8\u05D7\u05D1\u05D5\u05EA \u05E2\u05DC \u05E2\u05DE\u05E7 \u05DE\u05D0\u05D4 \u05E8\u05D9\u05DD."
    }
  },
  {
    id: "queen-sirikit-botanic-garden",
    name: "Queen Sirikit Botanic Garden",
    category: "views",
    searchQuery: "Queen Sirikit Botanic Garden Chiang Mai Thailand",
    description: {
      en: "A spacious garden stop with forest walks and glasshouses.",
      he: "\u05D2\u05DF \u05E8\u05D7\u05D1 \u05D9\u05D3\u05D9\u05D9\u05DD \u05E2\u05DD \u05E9\u05D1\u05D9\u05DC\u05D9 \u05D9\u05E2\u05E8 \u05D5\u05D7\u05DE\u05DE\u05D5\u05EA."
    }
  },
  {
    id: "napa-phupa-strawberry-farm",
    name: "Napa Phupa Strawberry Farm",
    category: "views",
    searchQuery: "Napa Phupa Strawberry Farm Samoeng Chiang Mai Thailand",
    description: {
      en: "A seasonal farm stop in the Samoeng mountain landscape.",
      he: "\u05E2\u05E6\u05D9\u05E8\u05EA \u05D7\u05D5\u05D5\u05D4 \u05E2\u05D5\u05E0\u05EA\u05D9\u05EA \u05D1\u05E0\u05D5\u05E3 \u05D4\u05D4\u05E8\u05E8\u05D9 \u05E9\u05DC \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2."
    }
  },
  {
    id: "wat-phra-that-doi-kham",
    name: "Wat Phra That Doi Kham",
    category: "culture",
    searchQuery: "Wat Phra That Doi Kham Chiang Mai Thailand",
    description: {
      en: "A revered hilltop temple near the return into Chiang Mai.",
      he: "\u05DE\u05E7\u05D3\u05E9 \u05D7\u05E9\u05D5\u05D1 \u05E2\u05DC \u05D2\u05D1\u05E2\u05D4 \u05E1\u05DE\u05D5\u05DA \u05DC\u05D7\u05D6\u05E8\u05D4 \u05DC\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9."
    }
  },
  {
    id: "loha-prasat-sri-mueang-pong",
    name: "Loha Prasat Sri Mueang Pong",
    category: "culture",
    searchQuery: "Loha Prasat Sri Mueang Pong Chiang Mai Thailand",
    description: {
      en: "A distinctive Buddhist site on the mountain side of the loop.",
      he: "\u05D0\u05EA\u05E8 \u05D1\u05D5\u05D3\u05D4\u05D9\u05E1\u05D8\u05D9 \u05D9\u05D9\u05D7\u05D5\u05D3\u05D9 \u05D1\u05E6\u05D3 \u05D4\u05D4\u05E8\u05E8\u05D9 \u05E9\u05DC \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC."
    }
  },
  {
    id: "pong-yang-jungle-coaster",
    name: "Pong Yang Jungle Coaster & Zipline",
    category: "adventure",
    searchQuery: "Pong Yang Jungle Coaster Zipline Chiang Mai Thailand",
    description: {
      en: "A high-energy stop for coaster and zipline activities.",
      he: "\u05E2\u05E6\u05D9\u05E8\u05D4 \u05D0\u05E0\u05E8\u05D2\u05D8\u05D9\u05EA \u05DC\u05E4\u05E2\u05D9\u05DC\u05D5\u05D9\u05D5\u05EA \u05E8\u05DB\u05D1\u05EA \u05D4\u05E8\u05D9\u05DD \u05D5\u05D0\u05D5\u05DE\u05D2\u05D5\u05EA."
    }
  },
  {
    id: "x-centre",
    name: "X-Centre",
    category: "adventure",
    searchQuery: "X-Centre Chiang Mai Mae Rim Thailand",
    description: {
      en: "Adventure activities near Mae Rim at the start of the mountain section.",
      he: "\u05E4\u05E2\u05D9\u05DC\u05D5\u05D9\u05D5\u05EA \u05D0\u05E7\u05E1\u05D8\u05E8\u05D9\u05DD \u05DC\u05D9\u05D3 \u05DE\u05D0\u05D4 \u05E8\u05D9\u05DD \u05D1\u05EA\u05D7\u05D9\u05DC\u05EA \u05E7\u05D8\u05E2 \u05D4\u05D4\u05E8\u05D9\u05DD."
    }
  },
  {
    id: "siam-insect-zoo",
    name: "Siam Insect Zoo",
    category: "family",
    searchQuery: "Siam Insect Zoo Chiang Mai Thailand",
    description: {
      en: "A compact educational stop for families and curious riders.",
      he: "\u05E2\u05E6\u05D9\u05E8\u05D4 \u05D7\u05D9\u05E0\u05D5\u05DB\u05D9\u05EA \u05D5\u05E7\u05E6\u05E8\u05D4 \u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05D5\u05DC\u05E8\u05D5\u05DB\u05D1\u05D9\u05DD \u05E1\u05E7\u05E8\u05E0\u05D9\u05DD."
    }
  },
  {
    id: "elephant-poopoopaper-park",
    name: "Elephant POOPOOPAPER Park",
    category: "family",
    searchQuery: "Elephant POOPOOPAPER Park Chiang Mai Thailand",
    description: {
      en: "A hands-on recycling experience near Mae Rim.",
      he: "\u05D7\u05D5\u05D5\u05D9\u05D4 \u05DE\u05E2\u05E9\u05D9\u05EA \u05D1\u05E0\u05D5\u05E9\u05D0 \u05DE\u05D7\u05D6\u05D5\u05E8 \u05DC\u05D9\u05D3 \u05DE\u05D0\u05D4 \u05E8\u05D9\u05DD."
    }
  },
  {
    id: "ai-nara-cafe",
    name: "Ai Nara Cafe",
    category: "food",
    searchQuery: "Ai Nara Cafe Chiang Mai Thailand",
    description: {
      en: "A saved coffee stop for a slower start or finish.",
      he: "\u05E2\u05E6\u05D9\u05E8\u05EA \u05E7\u05E4\u05D4 \u05E9\u05DE\u05D5\u05E8\u05D4 \u05DC\u05E4\u05EA\u05D9\u05D7\u05D4 \u05D0\u05D5 \u05E1\u05D9\u05D5\u05DD \u05E8\u05D2\u05D5\u05E2\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8."
    }
  },
  {
    id: "river-rock-cafe-hill",
    name: "River Rock Cafe Hill",
    category: "food",
    searchQuery: "River Rock Cafe Hill Samoeng Chiang Mai Thailand",
    description: {
      en: "A mountain cafe option when the route calls for a longer break.",
      he: "\u05D0\u05E4\u05E9\u05E8\u05D5\u05EA \u05DC\u05D1\u05D9\u05EA \u05E7\u05E4\u05D4 \u05D4\u05E8\u05E8\u05D9 \u05DC\u05D4\u05E4\u05E1\u05E7\u05D4 \u05D0\u05E8\u05D5\u05DB\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05D1\u05DE\u05E1\u05DC\u05D5\u05DC."
    }
  }
];

// server/seoPageBody.ts
var pick = (lang, pair) => lang === "he" ? pair[1] : pair[0];
function inline(text2) {
  const format = (value) => value.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/[*_`]/g, "");
  return escapeHtml(text2).split(/(\[[^\]]+\]\((?:https?:\/\/|\/)[^\s)]*\))/g).map((segment) => {
    const link = segment.match(
      /^\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]*)\)$/
    );
    return link ? `<a href="${link[2]}">${format(link[1])}</a>` : format(segment);
  }).join("");
}
function markdownToHtml(markdown, title) {
  const out = [];
  let list = null;
  let para = [];
  const flushPara = () => {
    if (para.length) out.push(`<p>${inline(para.join(" "))}</p>`);
    para = [];
  };
  const flushList = () => {
    if (list)
      out.push(
        `<${list.tag}>${list.items.map((i) => `<li>${inline(i)}</li>`).join("")}</${list.tag}>`
      );
    list = null;
  };
  const norm = (s) => s.toLowerCase().replace(/[\s!-/:-@[-`{-~\u2013\u2014\u2019]+/g, "");
  for (const raw of markdown.split("\n")) {
    const line = raw.trim();
    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    const bullet = line.match(/^[-*+]\s+(.*)$/);
    const numbered = line.match(/^\d+[.)]\s+(.*)$/);
    if (!line || /^(-{3,}|\*{3,})$/.test(line)) {
      flushPara();
      flushList();
    } else if (heading) {
      flushPara();
      flushList();
      const text2 = heading[2];
      if (!out.length && title && norm(text2) && norm(text2) === norm(title))
        continue;
      const tag = heading[1].length <= 2 ? "h2" : "h3";
      out.push(`<${tag}>${inline(text2)}</${tag}>`);
    } else if (bullet || numbered) {
      flushPara();
      const tag = bullet ? "ul" : "ol";
      if (list && list.tag !== tag) flushList();
      list ??= { tag, items: [] };
      list.items.push((bullet ?? numbered)[1]);
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();
  return out.join("");
}
function blogBody(slug, dbContent, title, lang) {
  const reviewed = getReviewedBlogPost(slug);
  const content = (lang === "he" ? reviewed?.contentHe : reviewed?.content) || dbContent?.trim() || getHardcodedPosts((en, he) => lang === "he" ? he : en)[slug]?.content;
  return content ? `<article>${markdownToHtml(content, title)}</article>` : "";
}
function tourBody(slug, facts, lang) {
  const story = WIRO_TOUR_STORIES.find((s) => s.slug === slug);
  const catalog = WIRO_TOUR_CATALOG.find((t2) => t2.slug === slug);
  if (!story && !catalog) return "";
  const he = lang === "he";
  const planning = TOUR_PLANNING[slug];
  const duration = facts.duration || catalog?.duration;
  const difficulty = facts.difficulty || catalog?.difficulty;
  const rows = [
    duration && [
      he ? "\u05DE\u05E9\u05DA" : "Duration",
      he ? DURATION_HE[duration] ?? duration : duration
    ],
    DIFFICULTY_LABEL[difficulty] && [
      he ? "\u05E8\u05DE\u05EA \u05E7\u05D5\u05E9\u05D9" : "Difficulty",
      pick(lang, DIFFICULTY_LABEL[difficulty])
    ],
    // Public prices are hidden on the site, so crawlers get the same answer.
    [
      he ? "\u05DE\u05D7\u05D9\u05E8" : "Price",
      he ? "\u05DC\u05E4\u05D9 \u05D1\u05E7\u05E9\u05D4, \u05DC\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E4\u05E8\u05D8\u05D9\u05EA \u05D1\u05E8\u05DB\u05D1 \u05DE\u05E9\u05DC\u05DB\u05DD" : "On request, private group in your own vehicle"
    ],
    ...planning ? [
      [he ? "\u05D0\u05D5\u05E4\u05D9 \u05D4\u05D8\u05D9\u05D5\u05DC" : "Experience", pick(lang, planning.suitability)],
      [he ? "\u05D4\u05DC\u05D9\u05DB\u05D4" : "Walking", pick(lang, planning.walking)],
      [he ? "\u05D0\u05D9\u05E1\u05D5\u05E3" : "Pickup", pick(lang, TOUR_PICKUP)],
      [
        he ? "\u05D4\u05E6\u05E2\u05EA \u05D4\u05DE\u05D7\u05D9\u05E8 \u05E9\u05DC\u05DB\u05DD" : "Your quote",
        pick(lang, TOUR_QUOTE_INPUTS)
      ]
    ] : []
  ].filter(Boolean);
  const parts = [];
  if (story) parts.push(`<p>${escapeHtml(pick(lang, story.desc))}</p>`);
  parts.push(
    `<dl>${rows.map(([k, v]) => `<dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd>`).join("")}</dl>`
  );
  const longDescription = planning ? pick(lang, planning.description) : facts.description?.trim();
  if (longDescription) parts.push(markdownToHtml(longDescription));
  if (planning)
    parts.push(
      `<p>${escapeHtml(pick(lang, TOUR_ACCESS_NOTE))}</p><h2>${he ? "\u05DE\u05D4 \u05D7\u05E9\u05D5\u05D1 \u05DC\u05D0\u05E9\u05E8 \u05D1\u05D4\u05E6\u05E2\u05EA \u05D4\u05DE\u05D7\u05D9\u05E8" : "Confirm in your quote"}</h2><ul>${TOUR_QUOTE_CHECKLIST.map((item) => `<li>${escapeHtml(pick(lang, item))}</li>`).join("")}</ul><p>${he ? "\u05D0\u05E9\u05E8\u05D5 \u05DE\u05D4 \u05DB\u05DC\u05D5\u05DC \u05D5\u05D0\u05EA \u05D4\u05DE\u05D7\u05D9\u05E8 \u05D4\u05DB\u05D5\u05DC\u05DC \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4." : "Confirm the final inclusions and total price before booking."}</p>`
    );
  if (story?.itinerary.length) {
    parts.push(
      `<h2>${he ? "\u05D9\u05D5\u05DD \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4, \u05DC\u05EA\u05D9\u05D0\u05D5\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4" : "Example day, confirmed before booking"}</h2><ol>${story.itinerary.map(
        ([time, en, heText]) => `<li>${escapeHtml(time)}: ${escapeHtml(he ? heText : en)}</li>`
      ).join("")}</ol>`
    );
  }
  if (story) parts.push(`<p>${escapeHtml(pick(lang, story.meal))}</p>`);
  parts.push(
    `<p><a href="/book?tour=${escapeHtml(slug)}">${he ? "\u05D4\u05D6\u05DE\u05D9\u05E0\u05D5 \u05D0\u05EA \u05D4\u05D9\u05D5\u05DD \u05D4\u05D6\u05D4" : "Book this day"}</a></p>`
  );
  return `<section>${parts.join("")}</section>`;
}
function homeBody(lang) {
  const copy = HOME_HERO[lang];
  return `<section><p>${escapeHtml(copy.intro)}</p><h2>${lang === "he" ? "\u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05D9\u05D5\u05DD \u05D4\u05E4\u05E8\u05D8\u05D9 \u05E9\u05DC\u05DB\u05DD" : "Plan your private day"}</h2><p>${escapeHtml(copy.planning)}</p><p><a href="/contact">${lang === "he" ? "\u05D1\u05D3\u05E7\u05D5 \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05D5\u05EA\u05DB\u05E0\u05E0\u05D5 \u05D0\u05EA \u05D4\u05D8\u05D9\u05D5\u05DC" : "Check availability and plan your trip"}</a></p></section>${toursListBody(lang)}`;
}
function toursListBody(lang) {
  const he = lang === "he";
  const items = WIRO_TOUR_CATALOG.map((tour) => {
    const story = WIRO_TOUR_STORIES.find((s) => s.slug === tour.slug);
    const name = he ? tour.nameHe : tour.name;
    const duration = he ? DURATION_HE[tour.duration] ?? tour.duration : tour.duration;
    const text2 = story ? pick(lang, story.desc) : tour.highlights.join(", ");
    return `<li><h3><a href="/tours/${escapeHtml(tour.slug)}">${escapeHtml(name)}</a></h3><p>${escapeHtml(text2)}</p><p>${escapeHtml(duration)} \xB7 ${escapeHtml(pick(lang, DIFFICULTY_LABEL[tour.difficulty]))}</p></li>`;
  }).join("");
  return `<section><h2>${he ? "\u05D8\u05D9\u05D5\u05DC\u05D9 \u05D9\u05D5\u05DD \u05E4\u05E8\u05D8\u05D9\u05D9\u05DD \u05DE\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9" : "Private day tour routes from Chiang Mai"}</h2><ul>${items}</ul></section>`;
}
function faqBody(lang) {
  const he = lang === "he";
  return `<section>${FAQ_ITEMS.map(
    (item) => `<h2>${escapeHtml(he ? item.questionHe : item.questionEn)}</h2><p>${escapeHtml(he ? item.answerHe : item.answerEn)}</p>`
  ).join("")}</section>`;
}
function commercialBody(path2, lang) {
  const page = Object.values(COMMERCIAL_LANDING_CONTENT).find(
    (c2) => c2.paths.en === path2 || c2.paths.he === path2
  );
  if (!page) return "";
  const he = lang === "he";
  const c = (copy) => escapeHtml(he ? copy.he : copy.en);
  const list = (items) => `<ul>${items.map((i) => `<li>${c(i)}</li>`).join("")}</ul>`;
  const facts = [
    [he ? "\u05DE\u05E9\u05DA" : "Duration", page.duration],
    [he ? "\u05D0\u05D9\u05E1\u05D5\u05E3" : "Pickup", page.pickup],
    [he ? "\u05D2\u05D5\u05D3\u05DC \u05E7\u05D1\u05D5\u05E6\u05D4" : "Group size", page.groupSize],
    [he ? "\u05DC\u05DE\u05E9\u05E4\u05D7\u05D5\u05EA" : "Families", page.familySuitability]
  ];
  const planning = page.planningSection;
  return `<section><p>${c(page.intro)}</p><p>${c(page.audience)}</p><dl>${facts.map(([k, v]) => `<dt>${escapeHtml(k)}</dt><dd>${c(v)}</dd>`).join("")}</dl><p>${c(page.planningBoundary)}</p><h2>${he ? "\u05D0\u05D9\u05DA \u05E0\u05E8\u05D0\u05D4 \u05D4\u05D9\u05D5\u05DD" : "How the day runs"}</h2><ol>${page.itinerary.map((step) => `<li><strong>${c(step.title)}</strong> ${c(step.detail)}</li>`).join(
    ""
  )}</ol><h2>${he ? "\u05DB\u05DC\u05D5\u05DC" : "Included"}</h2>${list(page.included)}<h2>${he ? "\u05DC\u05D0 \u05DB\u05DC\u05D5\u05DC" : "Not included"}</h2>${list(page.excluded)}${planning ? `<h2>${c(planning.title)}</h2><p>${c(planning.body)}</p>` : ""}<h2>${he ? "\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05E7\u05E9\u05D5\u05E8\u05D9\u05DD" : "Related tours"}</h2><ul>${page.relatedTours.map((r) => `<li><a href="${escapeHtml(r.href)}">${c(r.label)}</a></li>`).join("")}</ul></section>`;
}
var tx = (lang, copy) => escapeHtml(lang === "he" ? copy.he : copy.en);
function motorcycleToursBody(lang) {
  const he = lang === "he";
  return `<section>${MOTORCYCLE_TOUR_OPTIONS.map(
    (o) => `<h2>${tx(lang, o.title)}</h2><p>${tx(lang, o.summary)}</p><p>${tx(lang, o.meta)}</p><ul>${o.details.map((d) => `<li>${tx(lang, d)}</li>`).join("")}</ul>`
  ).join(
    ""
  )}<h2>${he ? "\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E2\u05D9\u05E7\u05E8\u05D9\u05D5\u05EA \u05D1\u05D3\u05E8\u05DA" : "Highlights on the way"}</h2><ul>${MOTORCYCLE_HIGHLIGHTS.map(
    (h) => `<li>${tx(lang, h)}</li>`
  ).join(
    ""
  )}</ul><p><a href="/motorcycle-tours/samoeng-loop">${he ? "\u05DE\u05D3\u05E8\u05D9\u05DA \u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2" : "Samoeng Loop route guide"}</a> \xB7 <a href="/motorcycle-tours/mae-hong-son-loop">${he ? "\u05DE\u05D3\u05E8\u05D9\u05DA \u05DC\u05D5\u05DC\u05D0\u05EA \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF" : "Mae Hong Son Loop guide"}</a></p></section>`;
}
function samoengBody(lang) {
  const he = lang === "he";
  const categories = new Map(
    SAMOENG_CATEGORIES.map((c) => [c.id, c.label])
  );
  return `<section><h2>${he ? "\u05D4\u05DE\u05E1\u05DC\u05D5\u05DC, \u05E9\u05DC\u05D1 \u05D0\u05D7\u05E8 \u05E9\u05DC\u05D1" : "The route, stage by stage"}</h2><ol>${SAMOENG_ROUTE_STAGES.map(
    (s) => `<li><strong>${tx(lang, s.name)}</strong> ${tx(lang, s.description)}</li>`
  ).join(
    ""
  )}</ol><h2>${he ? "\u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05DC\u05E2\u05E6\u05D5\u05E8 \u05D1\u05D4\u05DD" : "Places to stop"}</h2><ul>${SAMOENG_ATTRACTIONS.map(
    (a) => {
      const cat = categories.get(a.category);
      return `<li><strong>${escapeHtml(a.name)}</strong>${cat ? ` (${tx(lang, cat)})` : ""}: ${tx(lang, a.description)}</li>`;
    }
  ).join("")}</ul></section>`;
}
function maeHongSonBody(lang) {
  const he = lang === "he";
  const notes = Object.keys(MAE_HONG_SON_VEHICLE_NOTES).map(
    (v) => `<h3>${v === "4x4" ? "4x4" : he ? "\u05D0\u05D5\u05E4\u05E0\u05D5\u05E2" : "Motorcycle"}</h3><ul>${MAE_HONG_SON_VEHICLE_NOTES[v].map((n) => `<li>${tx(lang, n)}</li>`).join("")}</ul>`
  ).join("");
  return `<section><h2>${he ? "\u05E9\u05DC\u05D1\u05D9 \u05D4\u05DC\u05D5\u05DC\u05D0\u05D4" : "The loop, stage by stage"}</h2><ol>${MAE_HONG_SON_STAGES.map(
    (s) => `<li><strong>${tx(lang, s.name)}</strong> (${tx(lang, s.route)}): ${tx(lang, s.description)}</li>`
  ).join(
    ""
  )}</ol><h2>${he ? "4, 5 \u05D0\u05D5 6 \u05D9\u05DE\u05D9\u05DD" : "4, 5 or 6 days"}</h2>${MAE_HONG_SON_PACES.map(
    (p) => `<h3>${tx(lang, p.label)}: ${tx(lang, p.eyebrow)}</h3><p>${tx(lang, p.summary)}</p><ol>${p.days.map((d) => `<li>${tx(lang, d)}</li>`).join("")}</ol>`
  ).join(
    ""
  )}<h2>${he ? "\u05DE\u05D4 \u05DC\u05E8\u05D0\u05D5\u05EA \u05D1\u05D3\u05E8\u05DA" : "What to see on the way"}</h2><ul>${MAE_HONG_SON_HIGHLIGHTS.map(
    (h) => `<li><strong>${tx(lang, h.name)}</strong>: ${tx(lang, h.description)}</li>`
  ).join(
    ""
  )}</ul><h2>${he ? "\u05D0\u05D5\u05E4\u05E0\u05D5\u05E2 \u05D0\u05D5 4x4" : "Motorcycle or 4x4"}</h2>${notes}</section>`;
}
function contactBody(lang) {
  const he = lang === "he";
  return `<section><ul><li>${he ? "\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4 / \u05D8\u05DC\u05E4\u05D5\u05DF" : "WhatsApp / phone"}: <a href="tel:${escapeHtml(COMPANY_PHONE.replace(/\s/g, ""))}">${escapeHtml(COMPANY_PHONE)}</a></li><li>${he ? "\u05D0\u05D9\u05DE\u05D9\u05D9\u05DC" : "Email"}: <a href="mailto:${escapeHtml(COMPANY_EMAIL)}">${escapeHtml(COMPANY_EMAIL)}</a></li><li>${he ? "\u05DE\u05D9\u05E7\u05D5\u05DD: \u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9, \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3" : "Location: Chiang Mai, Thailand"}</li></ul></section>`;
}
function reviewsBody(lang) {
  const he = lang === "he";
  const { rating, reviewCount, checkedOn } = TRIPADVISOR_REVIEW_SNAPSHOT;
  const intro = he ? `\u05D3\u05D9\u05E8\u05D5\u05D2 ${rating} \u05D1-Tripadvisor \u05DE\u05EA\u05D5\u05DA ${reviewCount} \u05D1\u05D9\u05E7\u05D5\u05E8\u05D5\u05EA \u05E6\u05D9\u05D1\u05D5\u05E8\u05D9\u05D5\u05EA (\u05E0\u05D1\u05D3\u05E7 ${checkedOn}).` : `Rated ${rating} on Tripadvisor from ${reviewCount} public reviews (checked ${checkedOn}).`;
  const items = TRIPADVISOR_REVIEWS.map(
    (r) => `<li><blockquote cite="${escapeHtml(r.url)}"><p>${escapeHtml(r.excerpt)}</p></blockquote><p><a href="${escapeHtml(r.url)}">${escapeHtml(r.title)}</a>, ${escapeHtml(r.author)}, ${escapeHtml(r.visited)}</p></li>`
  ).join("");
  return `<section><p>${escapeHtml(intro)} <a href="${escapeHtml(COMPANY_TRIPADVISOR_URL)}">${he ? "\u05DC\u05DB\u05DC \u05D4\u05D1\u05D9\u05E7\u05D5\u05E8\u05D5\u05EA \u05D1-Tripadvisor" : "Read every review on Tripadvisor"}</a></p><ul>${items}</ul></section>`;
}
function aboutBody(lang) {
  const content = [
    ABOUT_CONTENT.bio,
    ABOUT_CONTENT.planning,
    ABOUT_CONTENT.tours
  ];
  return `<section><h2>${lang === "he" ? "\u05D4\u05DB\u05D9\u05E8\u05D5 \u05D0\u05EA \u05D5\u05D9\u05E8\u05D5" : "Meet Wiro"}</h2>${content.map((copy) => `<p>${escapeHtml(copy[lang])}</p>`).join("")}<p><a href="/tours">${lang === "he" ? "\u05DC\u05DB\u05DC \u05D4\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD" : "Compare the day tours"}</a></p><p><a href="/contact">${lang === "he" ? "\u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05D8\u05D9\u05D5\u05DC" : "Plan your trip"}</a></p></section>`;
}
function rentalBody(lang) {
  const index2 = lang === "he" ? 1 : 0;
  return `<section><p>${escapeHtml(RENTAL_CONTENT.intro[lang])}</p><p>${escapeHtml(RENTAL_CONTENT.confirmation[lang])}</p><h2>${lang === "he" ? "\u05DE\u05D4 \u05DC\u05D0\u05E9\u05E8 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05E9\u05DB\u05E8\u05EA \u05E8\u05DB\u05D1" : "What to Confirm Before Renting"}</h2><ul>${RENTAL_CONTENT.questions.map((question) => `<li><h3>${escapeHtml(question.title[index2])}</h3><p>${escapeHtml(question.desc[index2])}</p></li>`).join("")}</ul><p><a href="/car-rental#rental-inquiry">${lang === "he" ? "\u05E9\u05DC\u05D7\u05D5 \u05E4\u05E0\u05D9\u05D9\u05EA \u05D4\u05E9\u05DB\u05E8\u05D4" : "Send a rental inquiry"}</a></p></section>`;
}

// server/seoPageContent.ts
var STATIC_BODIES = {
  "/": homeBody,
  "/about": aboutBody,
  "/car-rental": rentalBody,
  "/tours": toursListBody,
  "/book": toursListBody,
  "/faq": faqBody,
  "/reviews": reviewsBody,
  "/contact": contactBody,
  "/motorcycle-tours": motorcycleToursBody,
  "/motorcycle-tours/samoeng-loop": samoengBody,
  "/motorcycle-tours/samoeng-loop/map": samoengBody,
  "/motorcycle-tours/mae-hong-son-loop": maeHongSonBody
};
function escapeHtml2(value) {
  return value.replace(
    /[&<>"']/g,
    (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]
  );
}
function injectPageContent(html, page) {
  const he = page.lang === "he";
  const home = HOME_HERO[he ? "he" : "en"];
  const heading = page.canonicalPath === "/" ? `${home.title} ${home.emphasis}` : page.title.replace(/\s*\|\s*WIRO 4x4.*$/, "");
  const links = [
    {
      path: "/tours",
      label: he ? "\u05D8\u05D9\u05D5\u05DC\u05D9 4x4 \u05D1\u05E6\u05F3\u05D9\u05D0\u05E0\u05D2 \u05DE\u05D0\u05D9" : "Chiang Mai 4x4 day tours"
    },
    {
      path: "/packages",
      label: he ? "\u05D7\u05D1\u05D9\u05DC\u05D5\u05EA \u05D8\u05D9\u05D5\u05DC \u05DC\u05DE\u05E1\u05E4\u05E8 \u05D9\u05DE\u05D9\u05DD" : "Multi-day tour packages"
    },
    {
      path: "/motorcycle-tours",
      label: he ? "\u05D8\u05D9\u05D5\u05DC\u05D9 \u05D0\u05D5\u05E4\u05E0\u05D5\u05E2\u05D9\u05DD \u05D1\u05E6\u05E4\u05D5\u05DF \u05EA\u05D0\u05D9\u05DC\u05E0\u05D3" : "Northern Thailand motorcycle tours"
    },
    {
      path: "/motorcycle-tours/samoeng-loop",
      label: he ? "\u05DE\u05D3\u05E8\u05D9\u05DA \u05D0\u05D5\u05E4\u05E0\u05D5\u05E2\u05D9\u05DD \u05DC\u05DC\u05D5\u05DC\u05D0\u05EA \u05E1\u05DE\u05D5\u05D0\u05E0\u05D2" : "Samoeng Loop motorcycle route guide"
    },
    {
      path: "/motorcycle-tours/mae-hong-son-loop",
      label: he ? "\u05DE\u05D3\u05E8\u05D9\u05DA \u05DC\u05DC\u05D5\u05DC\u05D0\u05EA \u05DE\u05D0\u05D4 \u05D4\u05D5\u05E0\u05D2 \u05E1\u05D5\u05DF \u05D1\u05D0\u05D5\u05E4\u05E0\u05D5\u05E2 \u05D0\u05D5 4x4" : "Mae Hong Son Loop motorcycle and 4x4 guide"
    },
    ...COMMERCIAL_SEO_ROUTE_PAIRS.map((pair) => ({
      path: pair.paths[he ? "he" : "en"],
      label: pair.metadata[he ? "he" : "en"].title
    })),
    {
      path: "/about",
      label: he ? "\u05D4\u05DB\u05D9\u05E8\u05D5 \u05D0\u05EA Wiro" : "Meet Wiro, your local guide"
    },
    {
      path: "/contact",
      label: he ? "\u05E6\u05E8\u05D5 \u05E7\u05E9\u05E8 \u05DC\u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05D8\u05D9\u05D5\u05DC" : "Contact WIRO to plan your trip"
    }
  ];
  const linkList = links.filter((link) => link.path !== page.canonicalPath).map(
    (link) => `<li><a href="${escapeHtml2(link.path)}">${escapeHtml2(link.label)}</a></li>`
  ).join("");
  const lang = he ? "he" : "en";
  const body = page.bodyHtml ?? STATIC_BODIES[page.canonicalPath]?.(lang) ?? commercialBody(page.canonicalPath, lang);
  const content = `<main id="main-content" lang="${he ? "he" : "en"}" dir="${he ? "rtl" : "ltr"}" class="container py-16"><a href="/">WIRO 4x4</a><h1>${escapeHtml2(heading)}</h1><p>${escapeHtml2(page.description)}</p>${body}<nav aria-label="${he ? "\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD \u05D5\u05EA\u05DB\u05E0\u05D5\u05DF" : "Tours and planning"}"><ul>${linkList}</ul></nav></main>`;
  return html.replace(
    /(<div\s+id="root"\s*>)[\s\S]*?<\/div>/,
    (_match, open) => `${open}${content}</div>`
  );
}

// shared/pageTitle.ts
var BRAND_SUFFIX = " | WIRO 4x4";
var MAX_TITLE_LENGTH = 60;
function withBrandSuffix(title) {
  if (title.includes("WIRO 4x4")) return title;
  const branded = title + BRAND_SUFFIX;
  return branded.length <= MAX_TITLE_LENGTH ? branded : title;
}

// server/seoMiddleware.ts
init_const();
function catalogPrice(slug) {
  const tour = getFallbackTourBySlug(slug);
  if (!tour) throw new Error(`Missing WIRO catalog entry: ${slug}`);
  return tour.price;
}
var SITE_URL3 = "https://www.wiro4x4indochina.com";
var DEFAULT_OG_IMAGE = `${SITE_URL3}/images/optimized/single_cascade_waterfall-lg.jpg`;
var BRAND_LOGO = `${SITE_URL3}/images/icon-512.png`;
var BUSINESS_NAME = "WIRO 4x4 - Kosher Off-Road Adventures";
var BUSINESS_PHONE = COMPANY_PHONE;
var BUSINESS_EMAIL = COMPANY_EMAIL;
var BUSINESS_WHATSAPP = COMPANY_WHATSAPP_URL;
var BUSINESS_MAP_URL = "https://www.google.com/maps/search/?api=1&query=Wiro%204x4%20Indochina%20Adventure%20Tours%20Chiang%20Mai";
var BUSINESS_IMAGES = [
  `${SITE_URL3}/images/optimized/banner-lg.webp`,
  `${SITE_URL3}/images/optimized/wiro_with_vehicle-lg.jpg`,
  `${SITE_URL3}/images/optimized/wiro_with_colleague-sm.jpg`
];
function breadcrumbJsonLd(items, homeName = "Home") {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: homeName,
        item: SITE_URL3
      },
      ...items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 2,
        name: item.name,
        item: `${SITE_URL3}${item.path}`
      }))
    ]
  };
}
function pageJsonLd(meta) {
  const url = `${SITE_URL3}${meta.path}`;
  return {
    "@context": "https://schema.org",
    "@type": meta.pageType || "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: meta.name,
    description: meta.description,
    isPartOf: { "@id": `${SITE_URL3}/#website` },
    about: { "@id": `${SITE_URL3}/#organization` },
    inLanguage: meta.inLanguage || "en"
  };
}
function serviceJsonLd(meta) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL3}${meta.path}#service`,
    name: meta.name,
    description: meta.description,
    serviceType: "Private 4x4 tour operator",
    areaServed: { "@type": "City", name: "Chiang Mai" },
    audience: {
      "@type": "Audience",
      audienceType: meta.audienceType
    },
    provider: { "@id": `${SITE_URL3}/#organization` },
    url: `${SITE_URL3}${meta.path}`,
    inLanguage: meta.inLanguage || ["en", "he"]
  };
}
var COMMERCIAL_STATIC_ROUTES = Object.fromEntries(
  COMMERCIAL_SEO_ROUTE_PAIRS.flatMap(
    (pair) => ["en", "he"].map((language) => {
      const path2 = pair.paths[language];
      const metadata = pair.metadata[language];
      return [
        path2,
        {
          title: metadata.title,
          description: metadata.description,
          canonicalPath: path2,
          lang: language,
          dir: language === "he" ? "rtl" : "ltr",
          ogImage: `${SITE_URL3}/images/optimized/${pair.heroImage}.webp`,
          alternateLanguages: {
            en: `${SITE_URL3}${pair.paths.en}`,
            he: `${SITE_URL3}${pair.paths.he}`,
            "x-default": `${SITE_URL3}${pair.paths.en}`
          },
          jsonLd: serviceJsonLd({
            name: metadata.title,
            description: metadata.description,
            path: path2,
            audienceType: "Jewish and Israeli families seeking private Chiang Mai 4x4 tours",
            inLanguage: [language]
          })
        }
      ];
    })
  )
);
function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    "@id": `${SITE_URL3}/#organization`,
    name: BUSINESS_NAME,
    alternateName: ["WIRO 4x4", "Wiro 4x4 Indochina Adventure Tours"],
    description: "Private kosher-friendly 4x4 tour operator in Chiang Mai and Northern Thailand with Hebrew and English support, kosher-aware meal planning, and WhatsApp-first reservations.",
    url: SITE_URL3,
    logo: BRAND_LOGO,
    image: BUSINESS_IMAGES,
    telephone: BUSINESS_PHONE,
    email: BUSINESS_EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "183/15 Chang Klan Rd",
      addressLocality: "Mueang Chiang Mai District",
      addressRegion: "Chiang Mai",
      postalCode: "50100",
      addressCountry: "TH"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 18.7883,
      longitude: 98.9853
    },
    hasMap: BUSINESS_MAP_URL,
    areaServed: [
      "Chiang Mai",
      "Northern Thailand",
      "Chiang Rai",
      "Mae Hong Son",
      "Indochina"
    ],
    availableLanguage: ["English", "Hebrew", "Thai"],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "08:00:00",
      closes: "18:00:00"
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS_PHONE,
      contactType: "reservations",
      availableLanguage: ["English", "Hebrew", "Thai"],
      url: BUSINESS_WHATSAPP
    },
    sameAs: [BUSINESS_WHATSAPP, COMPANY_TRIPADVISOR_URL],
    potentialAction: [
      {
        "@type": "ReserveAction",
        target: `${SITE_URL3}/book`,
        name: "Book a private 4x4 tour"
      },
      {
        "@type": "CommunicateAction",
        target: BUSINESS_WHATSAPP,
        name: "Ask WIRO 4x4 on WhatsApp"
      }
    ]
  };
}
var STATIC_ROUTES = {
  "/": {
    ...HOME_META,
    canonicalPath: "/"
  },
  "/tours": {
    title: "Chiang Mai 4x4 Tours",
    description: "6 private off-road day trips in Chiang Mai and Northern Thailand, with kosher-friendly meal planning and Hebrew-speaking guide support available.",
    canonicalPath: "/tours",
    jsonLd: pageJsonLd({
      name: "Chiang Mai 4x4 Tours",
      description: "Private 4x4 day tours from Chiang Mai to mountain, jungle, waterfall, and village destinations across Northern Thailand.",
      path: "/tours",
      pageType: "CollectionPage",
      inLanguage: ["en", "he"]
    })
  },
  "/motorcycle-tours": {
    title: "Motorcycle Tours in Northern Thailand | WIRO 4x4",
    description: "Plan a motorcycle tour in Northern Thailand for five or more riders, with a route tailored to your group.",
    canonicalPath: "/motorcycle-tours",
    ogImage: "/images/optimized/motorcycle-touring-illustration.webp",
    jsonLd: pageJsonLd({
      name: "Motorcycle Tours in Northern Thailand",
      description: "Organized motorcycle tours for groups of five or more riders, with routes and support planned personally by WIRO.",
      path: "/motorcycle-tours"
    })
  },
  "/motorcycle-tours/samoeng-loop": {
    title: "Samoeng Loop Motorcycle Route Guide | WIRO 4x4",
    description: "Open the complete Samoeng Loop motorcycle route from Chiang Mai and explore WIRO\u2019s curated waterfalls, viewpoints, temples, activities and cafe stops.",
    canonicalPath: "/motorcycle-tours/samoeng-loop",
    ogImage: "/images/optimized/samoeng_valley.webp",
    jsonLd: [
      pageJsonLd({
        name: "Samoeng Loop Motorcycle Route Guide",
        description: "A practical motorcycle route guide to the Samoeng Loop from Chiang Mai, with a complete Google Maps route and curated places to stop.",
        path: "/motorcycle-tours/samoeng-loop",
        inLanguage: ["en", "he"]
      }),
      breadcrumbJsonLd([
        { name: "Motorcycle Tours", path: "/motorcycle-tours" },
        {
          name: "Samoeng Loop Motorcycle Route Guide",
          path: "/motorcycle-tours/samoeng-loop"
        }
      ])
    ]
  },
  "/motorcycle-tours/samoeng-loop/map": {
    title: "Samoeng Loop Map & Saved Places | WIRO 4x4",
    description: "WIRO's interactive Google map of the Samoeng Loop from Chiang Mai, with every saved waterfall, viewpoint, temple, activity and cafe stop.",
    canonicalPath: "/motorcycle-tours/samoeng-loop/map",
    ogImage: "/images/optimized/samoeng_valley.webp",
    jsonLd: [
      pageJsonLd({
        name: "Samoeng Loop Map & Saved Places",
        description: "An interactive map of the Samoeng Loop motorcycle route with WIRO's saved places to stop.",
        path: "/motorcycle-tours/samoeng-loop/map",
        inLanguage: ["en", "he"]
      }),
      breadcrumbJsonLd([
        { name: "Motorcycle Tours", path: "/motorcycle-tours" },
        {
          name: "Samoeng Loop Motorcycle Route Guide",
          path: "/motorcycle-tours/samoeng-loop"
        },
        {
          name: "Samoeng Loop Map",
          path: "/motorcycle-tours/samoeng-loop/map"
        }
      ])
    ]
  },
  "/motorcycle-tours/mae-hong-son-loop": {
    title: "Mae Hong Son Loop Motorcycle & 4x4 Guide | WIRO 4x4",
    description: "Plan the Mae Hong Son Loop from Chiang Mai with 4, 5 or 6-day route ideas, stage maps, local highlights and live road and weather checks.",
    canonicalPath: "/motorcycle-tours/mae-hong-son-loop",
    ogImage: "/images/optimized/motorcycle-touring-illustration.webp",
    jsonLd: [
      pageJsonLd({
        name: "Mae Hong Son Loop Motorcycle & 4x4 Guide",
        description: "A practical local guide to the Mae Hong Son Loop from Chiang Mai, with staged Google Maps links, itinerary ideas and curated places to stop.",
        path: "/motorcycle-tours/mae-hong-son-loop",
        inLanguage: ["en", "he"]
      }),
      breadcrumbJsonLd([
        { name: "Motorcycle Tours", path: "/motorcycle-tours" },
        {
          name: "Mae Hong Son Loop Guide",
          path: "/motorcycle-tours/mae-hong-son-loop"
        }
      ])
    ]
  },
  "/blog": {
    title: "Chiang Mai Travel Blog & Kosher Travel Tips",
    description: "Guides, insider tips, and stories for Israeli travelers in Northern Thailand. Kosher dining, Shabbat travel, off-road adventures, and Chiang Mai destination guides.",
    canonicalPath: "/blog",
    jsonLd: pageJsonLd({
      name: "Chiang Mai Travel Blog & Kosher Travel Tips",
      description: "Guides, insider tips, and stories for Israeli travelers in Northern Thailand. Kosher dining, Shabbat travel, off-road adventures, and Chiang Mai destination guides.",
      path: "/blog",
      pageType: "CollectionPage",
      inLanguage: ["en", "he"]
    })
  },
  "/gallery": {
    title: "Chiang Mai Off-Road Tour Photos \u2014 WIRO 4x4",
    description: "Photos from WIRO 4x4 adventures: waterfalls, jungle trails, mountain views, hill tribe villages, and happy travelers in Northern Thailand.",
    canonicalPath: "/gallery"
  },
  "/reviews": {
    title: "Customer Reviews \u2014 Chiang Mai 4x4 Tours",
    description: "Verified reviews from Israeli travelers and international visitors. See what guests say about kosher off-road tours with WIRO 4x4 in Chiang Mai.",
    canonicalPath: "/reviews"
  },
  "/book": {
    title: "Book a Chiang Mai 4x4 Tour",
    description: "Reserve your WIRO 4x4 off-road adventure in Chiang Mai. Easy online booking with WhatsApp confirmation.",
    canonicalPath: "/book"
  },
  "/accessible-tours": {
    title: "Family-Friendly & Accessible Tours Chiang Mai",
    description: "Family-friendly and accessible 4x4 tours in Chiang Mai. Safe adventures for children, seniors, and travelers with mobility needs.",
    canonicalPath: "/accessible-tours",
    jsonLd: serviceJsonLd({
      name: "Family-Friendly & Accessible 4x4 Tours Chiang Mai",
      description: "Private 4x4 tours in Chiang Mai adapted for children, seniors, and travelers with mobility needs.",
      path: "/accessible-tours",
      audienceType: "Families, seniors, wheelchair users, travelers with mobility needs"
    })
  },
  "/car-rental": {
    ...RENTAL_META,
    canonicalPath: "/car-rental",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Car Rental in Chiang Mai",
      description: RENTAL_META.description,
      serviceType: "Car rental inquiry",
      areaServed: { "@type": "City", name: "Chiang Mai" },
      provider: { "@id": `${SITE_URL3}/#organization` },
      url: `${SITE_URL3}/car-rental`
    }
  },
  "/faq": {
    title: "FAQ \u2014 Kosher Tours & Off-Road Adventures Chiang Mai",
    description: "Frequently asked questions about WIRO 4x4 tours, kosher meals, booking, cancellation, Shabbat support, and traveling in Northern Thailand.",
    canonicalPath: "/faq"
  },
  "/contact": {
    title: "Contact WIRO 4x4 \u2014 Chiang Mai Tour Guide",
    description: "Get in touch with WIRO 4x4. WhatsApp, email, or booking form. We respond within 24 hours.",
    canonicalPath: "/contact",
    jsonLd: localBusinessJsonLd()
  },
  "/about": {
    title: "About Wiro \u2014 Local Chiang Mai 4x4 Guide",
    description: "Meet Wiro, founder and primary guide of WIRO 4x4. A fluent Hebrew speaker with extensive experience guiding Israeli travelers on private Chiang Mai 4x4 tours.",
    canonicalPath: "/about",
    ogImage: `${SITE_URL3}/images/optimized/guide_wiro.webp`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": `${SITE_URL3}/about#webpage`,
      url: `${SITE_URL3}/about`,
      name: "About Wiro \u2014 Local Chiang Mai 4x4 Guide",
      description: "Meet Wiro, founder and primary guide of WIRO 4x4. A fluent Hebrew speaker with extensive experience guiding Israeli travelers on private Chiang Mai 4x4 tours.",
      isPartOf: { "@id": `${SITE_URL3}/#website` },
      about: { "@id": `${SITE_URL3}/about#wiro` },
      inLanguage: ["en", "he"],
      mainEntity: {
        "@type": "Person",
        "@id": `${SITE_URL3}/about#wiro`,
        name: "Wiro",
        jobTitle: "Founder & Primary Guide",
        knowsLanguage: ["he"],
        worksFor: { "@id": `${SITE_URL3}/#organization` }
      }
    }
  },
  "/packages": {
    title: "Multi-Day Tour Packages \u2014 Northern Thailand",
    description: "Plan a private multi-day journey in Northern Thailand and Indochina. Choose your route, pace, hotels and meal needs for a personalized proposal.",
    canonicalPath: "/packages"
  },
  "/terms": {
    title: "Terms of Service",
    description: "Terms and conditions for WIRO 4x4 tour bookings and services.",
    canonicalPath: "/terms"
  },
  "/privacy": {
    title: "Privacy Policy",
    description: "How WIRO 4x4 collects, uses, and protects your personal data.",
    canonicalPath: "/privacy"
  },
  ...COMMERCIAL_STATIC_ROUTES
};
var TOUR_META = {
  "doi-inthanon-roof-of-thailand": {
    name: "Doi Inthanon \u2014 Roof of Thailand",
    description: "Thailand's highest peak, cloud forest trails, and a hidden Karen village coffee farm. Private 4x4 day trip from Chiang Mai with kosher and Shabbat-friendly options.",
    coverImage: "/images/optimized/mountain_sunset-lg.jpg",
    price: catalogPrice("doi-inthanon-roof-of-thailand")
  },
  "mae-kampong-hidden-village": {
    name: "Mae Kampong \u2014 Hidden Mountain Village",
    description: "A 700-year-old eco-village, wild gibbon spotting, ancient tea ceremony, and panoramic viewpoint hike. Private 4x4 day trip from Chiang Mai.",
    coverImage: "/images/optimized/mountain_village_view-lg.jpg",
    price: catalogPrice("mae-kampong-hidden-village")
  },
  "maerim-sticky-waterfalls": {
    name: "Maerim & Sticky Waterfalls",
    description: "Climb UP a waterfall barefoot, walk a sky-high canopy walkway, and explore upper waterfall tiers no one reaches. Private 4x4 day trip from Chiang Mai.",
    coverImage: "/images/optimized/sticky_waterfalls-lg.jpg",
    price: catalogPrice("maerim-sticky-waterfalls")
  },
  "doi-suthep-pui-beyond-temple": {
    name: "Doi Suthep-Pui \u2014 Beyond the Temple",
    description: "Hike the ancient Monk's Trail, then keep going where tourists turn back \u2014 Hmong village, hidden coffee farm, secluded waterfall. Private 4x4 day trip.",
    coverImage: "/images/optimized/doi_suthep_golden_chedi-lg.jpg",
    price: catalogPrice("doi-suthep-pui-beyond-temple")
  },
  "mae-wang-jungle-wilderness": {
    name: "Mae Wang \u2014 Jungle & River Wilderness",
    description: "Real 4x4 off-road through jungle, Pha Chor canyon, ethical elephants, bamboo rafting, and hidden waterfalls. Private day trip from Chiang Mai.",
    coverImage: "/images/optimized/elephant_encounter-lg.jpg",
    price: catalogPrice("mae-wang-jungle-wilderness")
  },
  "samoeng-loop-mountain-circuit": {
    name: "Samoeng Loop \u2014 The Mountain Circuit",
    description: "100km mountain loop \u2014 rare wooden Lanna temple, hilltop farm above the clouds, Hmong village, and lakeside sunset. Private 4x4 day trip from Chiang Mai.",
    coverImage: "/images/optimized/chiang_mai_valley-lg.jpg",
    price: catalogPrice("samoeng-loop-mountain-circuit")
  }
};
var PACKAGE_META = {
  "northern-thailand-3d2n": {
    name: "3 Days / 2 Nights \u2014 Northern Thailand Mountain Loop",
    description: "A private 3-day 4x4 adventure through Chiang Dao, Doi Ang Khang, Mae Salong, and Chiang Rai with kosher support and Hebrew-speaking guide service.",
    coverImage: "/images/optimized/nong_khiaw_river.jpg",
    price: 12900
  },
  "grand-tour-laos-14d": {
    name: "14-Day Grand Tour: Thailand to Laos by 4x4",
    description: "A private 14-day overland 4x4 expedition from Chiang Mai through Northern Thailand and Laos with kosher support and Hebrew-speaking guide service.",
    coverImage: "/images/optimized/vang_vieng_mountains.jpg",
    price: 59900
  }
};
function escapeHtml3(str) {
  return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
var PAGE_JSON_LD_ID = "page-json-ld";
var PAGE_JSON_LD_PATTERN = /<script\b(?=[^>]*\bid=["']page-json-ld["'])[^>]*>[\s\S]*?<\/script>\s*/gi;
function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}
function absoluteUrl(url) {
  if (/^https?:\/\//.test(url)) return url;
  return `${SITE_URL3}${url.startsWith("/") ? "" : "/"}${url}`;
}
function truncateDescription(text2, maxLength = 155) {
  const normalized = text2.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  const ellipsis = "\u2026";
  const available = Math.max(1, maxLength - ellipsis.length);
  const candidate = normalized.slice(0, available).trimEnd();
  const boundary = candidate.lastIndexOf(" ");
  const wholeWord = boundary > 0 ? candidate.slice(0, boundary) : candidate;
  return `${wholeWord}${ellipsis}`;
}
function defaultAlternateLanguages(meta, canonicalUrl) {
  if (meta.alternateLanguages) return meta.alternateLanguages;
  if (meta.lang === "he") {
    return {
      he: canonicalUrl,
      "x-default": canonicalUrl
    };
  }
  return {
    en: canonicalUrl,
    "x-default": canonicalUrl
  };
}
function buildAlternateTags(meta, canonicalUrl) {
  return Object.entries(defaultAlternateLanguages(meta, canonicalUrl)).filter((entry) => Boolean(entry[1])).map(
    ([hreflang, href]) => `<link rel="alternate" hreflang="${hreflang}" href="${escapeHtml3(
      href
    )}" />`
  ).join("\n");
}
function injectMeta(html, meta) {
  const fullTitle = meta.appendBrandSuffix === false ? meta.title : withBrandSuffix(meta.title);
  const safeTitle = escapeHtml3(fullTitle);
  const safeDesc = escapeHtml3(truncateDescription(meta.description));
  const ogImage = absoluteUrl(meta.ogImage || DEFAULT_OG_IMAGE);
  const canonicalUrl = `${SITE_URL3}${meta.canonicalPath}`;
  const ogType = meta.ogType || "website";
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  const localeTag = `<meta property="og:locale" content="${meta.lang === "he" ? "he_IL" : "en_US"}" />`;
  const localePattern = /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>/;
  html = localePattern.test(html) ? html.replace(localePattern, localeTag) : html.replace("</head>", `${localeTag}
</head>`);
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeHtml3(ogImage)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtml3(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeHtml3(ogImage)}" />`
  );
  const alternateTags = buildAlternateTags(meta, canonicalUrl);
  html = html.replace(
    /\s*<link\s+rel="alternate"\s+hreflang="[^"]+"\s+href="[^"]*"\s*\/?>/g,
    ""
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeHtml3(canonicalUrl)}" />
${alternateTags}`
  );
  if (meta.lang) {
    html = html.replace(
      /(<html\b[^>]*)\s+lang="[^"]*"/,
      `$1 lang="${meta.lang}"`
    );
  }
  if (meta.dir) {
    if (/<html\b[^>]*\sdir="[^"]*"/.test(html)) {
      html = html.replace(
        /(<html\b[^>]*)\s+dir="[^"]*"/,
        `$1 dir="${meta.dir}"`
      );
    } else {
      html = html.replace(/<html\b([^>]*)>/, `<html$1 dir="${meta.dir}">`);
    }
  }
  html = html.replace(PAGE_JSON_LD_PATTERN, "");
  if (meta.jsonLd) {
    const jsonLdScript = `<script id="${PAGE_JSON_LD_ID}" type="application/ld+json">${serializeJsonLd(meta.jsonLd)}</script>`;
    html = html.replace("</head>", `${jsonLdScript}
</head>`);
  }
  const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  if (googleSiteVerification && !html.includes('name="google-site-verification"')) {
    html = html.replace(
      "</head>",
      `<meta name="google-site-verification" content="${escapeHtml3(
        googleSiteVerification
      )}" />
</head>`
    );
  }
  return injectPageContent(html, meta);
}
function renderStaticRouteHtml(html, urlPath, bodyHtml) {
  const meta = STATIC_ROUTES[urlPath];
  if (!meta) return null;
  return injectMeta(html, bodyHtml ? { ...meta, bodyHtml } : meta);
}
function blogListBody(posts) {
  const items = posts.map(
    (p) => `<li><h3><a href="/blog/${escapeHtml3(p.slug)}">${escapeHtml3(p.title)}</a></h3>${p.excerpt ? `<p>${escapeHtml3(p.excerpt)}</p>` : ""}</li>`
  ).join("");
  return `<section><h2>Guides for planning Northern Thailand</h2><ul>${items}</ul></section>`;
}
function packagesListBody() {
  const items = Object.entries(PACKAGE_META).map(
    ([slug, p]) => `<li><h3><a href="/packages/${escapeHtml3(slug)}">${escapeHtml3(p.name)}</a></h3><p>${escapeHtml3(p.description)}</p></li>`
  ).join("");
  return `<section><h2>Multi-day journeys</h2><ul>${items}</ul></section>`;
}
async function loadBlogListItems(loadPosts = getAllPublishedBlogPosts) {
  const en = (english) => english;
  const builtIn = {
    ...getHardcodedPosts(en),
    ...getAdditionalHardcodedPosts(en)
  };
  let dbPosts = [];
  try {
    dbPosts = (await loadPosts()).map((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt
    }));
  } catch {
  }
  const seen = new Set(dbPosts.map((p) => p.slug));
  return [
    ...dbPosts,
    ...Object.entries(builtIn).filter(([slug]) => !seen.has(slug)).map(([slug, p]) => ({ slug, title: p.title }))
  ];
}
async function resolveDynamicMeta(urlPath, options) {
  const tourMatch = urlPath.match(/^(\/he)?\/tours\/([^/]+)$/);
  if (tourMatch && isCanonicalTourOrPackageSlug(tourMatch[2])) {
    const he = Boolean(tourMatch[1]);
    const slug = tourMatch[2];
    let tour;
    try {
      tour = await (options?.loadTourBySlug || getTourBySlug)(slug);
    } catch {
      tour = void 0;
    }
    const fallback = TOUR_META[slug];
    const catalog = getFallbackTourBySlug(slug);
    const englishName = tour?.name || fallback?.name;
    const name = he ? tour?.nameHe || catalog?.nameHe || englishName : englishName;
    const englishDescription = TOUR_PLANNING[slug]?.description[0] || tour?.description || fallback?.description;
    const coverImage = tour?.imageUrl || fallback?.coverImage;
    const hebrewMeta = he ? hebrewTourSeoMeta(slug) : null;
    if (name && (!he || hebrewMeta)) {
      const seoMeta = hebrewMeta ? hebrewMeta : resolveTourSeoMeta(slug, {
        title: `${name} \u2014 Chiang Mai 4x4 Tour`,
        description: truncateDescription(englishDescription || "") || `${name} \u2014 private off-road 4x4 tour in Chiang Mai with WIRO 4x4.`
      });
      const description = he ? seoMeta.description : englishDescription;
      const path2 = tourPath(slug, he ? "he" : "en");
      const alternates = tourAlternates(slug);
      const price = tour?.price ?? catalog?.price;
      return {
        title: seoMeta.title,
        description: seoMeta.description,
        ogImage: coverImage ? absoluteUrl(coverImage) : void 0,
        ogType: "product",
        canonicalPath: path2,
        ...he ? { lang: "he", dir: "rtl" } : {},
        alternateLanguages: {
          en: `${SITE_URL3}${alternates.en}`,
          he: `${SITE_URL3}${alternates.he}`,
          "x-default": `${SITE_URL3}${alternates["x-default"]}`
        },
        bodyHtml: tourBody(
          slug,
          {
            price,
            duration: tour?.duration,
            difficulty: tour?.difficulty,
            // The long DB description is English-only.
            description: he ? void 0 : tour?.description
          },
          he ? "he" : "en"
        ),
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "TouristTrip",
            name,
            description,
            inLanguage: he ? "he" : "en",
            image: coverImage ? absoluteUrl(coverImage) : DEFAULT_OG_IMAGE,
            // No Offer: public prices are hidden ("price on request").
            provider: {
              "@type": "TravelAgency",
              name: "WIRO 4x4",
              url: SITE_URL3
            }
          },
          breadcrumbJsonLd(
            [
              { name: he ? "\u05D8\u05D9\u05D5\u05DC\u05D9\u05DD" : "Tours", path: "/tours" },
              { name, path: path2 }
            ],
            he ? "\u05D3\u05E3 \u05D4\u05D1\u05D9\u05EA" : "Home"
          )
        ]
      };
    }
  }
  const packageMatch = urlPath.match(/^\/packages\/([^/]+)$/);
  if (packageMatch && isCanonicalTourOrPackageSlug(packageMatch[1])) {
    const slug = packageMatch[1];
    let dbPkg;
    try {
      dbPkg = await (options?.loadPackageBySlug || getTourPackageBySlug)(slug);
    } catch {
      dbPkg = void 0;
    }
    const pkg = dbPkg?.isPublished === 1 ? dbPkg : void 0;
    const fallback = PACKAGE_META[slug];
    const name = pkg?.name || fallback?.name;
    const description = pkg?.description || fallback?.description;
    const coverImage = pkg?.coverImage || fallback?.coverImage;
    if (name && (pkg || fallback)) {
      return {
        // Keep titles inside Google's ~60 characters.
        title: `${name} \u2014 Private 4x4 Package`.length <= 60 ? `${name} \u2014 Private 4x4 Package` : name,
        description: truncateDescription(description || "") || `${name} \u2014 private multi-day 4x4 tour package with WIRO 4x4.`,
        ogImage: coverImage ? absoluteUrl(coverImage) : void 0,
        canonicalPath: `/packages/${slug}`,
        bodyHtml: description ? `<section>${markdownToHtml(description)}</section>` : void 0,
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "TouristTrip",
            name,
            description,
            image: coverImage ? absoluteUrl(coverImage) : DEFAULT_OG_IMAGE,
            provider: {
              "@type": "TravelAgency",
              name: "WIRO 4x4",
              url: SITE_URL3
            }
          },
          breadcrumbJsonLd([
            { name: "Packages", path: "/packages" },
            { name, path: `/packages/${slug}` }
          ])
        ]
      };
    }
  }
  const blogMatch = urlPath.match(/^\/blog\/([^/]+)$/);
  if (blogMatch && isCanonicalBlogSlug(blogMatch[1])) {
    const slug = blogMatch[1];
    let dbPost;
    try {
      dbPost = await (options?.loadBlogPostBySlug || getPublishedBlogPostBySlug)(slug);
    } catch {
      dbPost = void 0;
    }
    const fallback = getFallbackBlogPost(slug);
    const reviewed = getReviewedBlogPost(slug);
    const title = reviewed?.title || dbPost?.title || fallback?.title;
    const excerpt = reviewed?.excerpt || dbPost?.excerpt || fallback?.excerpt;
    const content = reviewed?.content || dbPost?.content || "";
    const coverImage = dbPost?.coverImage || fallback?.coverImage;
    const publishedAt = dbPost?.publishedAt || fallback?.publishedAt;
    if (title && (dbPost || fallback)) {
      const publishedIso = publishedAt ? new Date(publishedAt).toISOString() : void 0;
      return {
        title,
        description: truncateDescription(excerpt || content) || `${title} \u2014 WIRO 4x4 blog.`,
        ogImage: coverImage ? absoluteUrl(coverImage) : void 0,
        ogType: "article",
        canonicalPath: `/blog/${slug}`,
        bodyHtml: blogBody(slug, content, title, "en") || void 0,
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: title,
            description: truncateDescription(excerpt || content),
            image: coverImage ? absoluteUrl(coverImage) : DEFAULT_OG_IMAGE,
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `${SITE_URL3}/blog/${slug}`
            },
            author: {
              "@type": "Person",
              name: "Wiro",
              worksFor: { "@type": "Organization", name: "WIRO 4x4" }
            },
            publisher: {
              "@type": "Organization",
              name: "WIRO 4x4",
              logo: {
                "@type": "ImageObject",
                url: BRAND_LOGO
              }
            },
            datePublished: publishedIso,
            dateModified: reviewed?.reviewedAt || publishedIso,
            url: `${SITE_URL3}/blog/${slug}`
          },
          breadcrumbJsonLd([
            { name: "Blog", path: "/blog" },
            { name: title, path: `/blog/${slug}` }
          ])
        ]
      };
    }
  }
  return null;
}
var CLIENT_ONLY_ROUTES = /* @__PURE__ */ new Set([
  "/login",
  "/register",
  "/forgot-password",
  "/booking/success",
  "/booking/cancel",
  // Full multi-day trip planner; /book (the day-tour stepper) is canonical.
  "/plan-trip",
  "/404"
]);
var CLIENT_ONLY_PREFIXES = [/^\/admin(\/|$)/, /^\/album\/[^/]+$/];
function isClientOnlyRoute(urlPath) {
  return CLIENT_ONLY_ROUTES.has(urlPath) || CLIENT_ONLY_PREFIXES.some((p) => p.test(urlPath));
}
function isContentSlugPath(urlPath) {
  const match = urlPath.match(/^\/(tours|packages|blog)\/([^/]+)$/);
  if (!match) return false;
  return match[1] === "blog" ? isCanonicalBlogSlug(match[2]) : isCanonicalTourOrPackageSlug(match[2]);
}
var PAGE_CACHE_CONTROL = "public, s-maxage=3600, stale-while-revalidate=86400";
var NOT_FOUND_CACHE_CONTROL = "public, s-maxage=300";
function injectNoindex(html) {
  return html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="noindex, nofollow" />`
  );
}
var cachedHtml = null;
function getIndexHtml() {
  if (cachedHtml) return cachedHtml;
  const candidatePaths = process.env.NODE_ENV === "production" ? [
    // Vercel serverless bundle: copied by build:frontend for API rewrites.
    path.resolve(import.meta.dirname, "public", "index.html"),
    // Local production fallbacks when running from repository/build output.
    path.resolve(
      import.meta.dirname,
      "..",
      "dist",
      "public",
      "index.html"
    ),
    path.resolve(import.meta.dirname, "dist", "public", "index.html")
  ] : [
    path.resolve(
      import.meta.dirname,
      "..",
      "dist",
      "public",
      "index.html"
    )
  ];
  for (const distPath of candidatePaths) {
    try {
      cachedHtml = fs3.readFileSync(distPath, "utf-8");
      return cachedHtml;
    } catch {
    }
  }
  return null;
}
function seoMiddleware(options) {
  return async (req, res, next) => {
    const urlPath = req.path;
    if (req.method !== "GET" && req.method !== "HEAD" || urlPath.startsWith("/api/") || urlPath.startsWith("/assets/") || urlPath.startsWith("/images/") || urlPath.match(/\.\w{2,5}$/)) {
      next();
      return;
    }
    const html = options?.html || getIndexHtml();
    if (!html) {
      next();
      return;
    }
    const listingBody = urlPath === "/blog" ? blogListBody(await loadBlogListItems()) : urlPath === "/packages" ? packagesListBody() : void 0;
    const staticHtml = renderStaticRouteHtml(html, urlPath, listingBody);
    if (staticHtml) {
      res.status(200).set("Content-Type", "text/html; charset=utf-8").set("Cache-Control", PAGE_CACHE_CONTROL).send(staticHtml);
      return;
    }
    let meta = null;
    try {
      meta = await resolveDynamicMeta(urlPath);
    } catch {
    }
    if (meta) {
      res.status(200).set("Content-Type", "text/html; charset=utf-8").set("Cache-Control", PAGE_CACHE_CONTROL).send(injectMeta(html, meta));
      return;
    }
    if (isClientOnlyRoute(urlPath)) {
      res.status(200).set("Content-Type", "text/html; charset=utf-8").set("Cache-Control", "no-store").set("X-Robots-Tag", "noindex, nofollow").send(injectNoindex(html));
      return;
    }
    const isContentSlug = isContentSlugPath(urlPath);
    res.status(404).set("Content-Type", "text/html; charset=utf-8").set(
      "Cache-Control",
      isContentSlug ? NOT_FOUND_CACHE_CONTROL : "no-store"
    ).set("X-Robots-Tag", "noindex, nofollow").send(injectNoindex(html));
  };
}

// server/_core/context.ts
init_const();
import { parse as parseCookieHeader } from "cookie";
init_db();
async function createContext(opts) {
  let user = null;
  try {
    const cookies = opts.req.headers.cookie ? parseCookieHeader(opts.req.headers.cookie) : {};
    const sessionCookie = cookies[COOKIE_NAME];
    if (sessionCookie) {
      const payload = await verifySession(sessionCookie);
      if (payload) {
        const dbUser = await getUserById(payload.userId);
        if (dbUser) {
          user = dbUser;
        }
      }
    }
  } catch (error) {
    console.error("[Context] Auth error:", error);
    user = null;
  }
  return {
    req: opts.req,
    res: opts.res,
    user
  };
}

// server/_core/app.ts
function createApp(options) {
  const app2 = express();
  const isProductionEntry = options?.production || options?.seoHtml !== void 0;
  if (isProductionEntry) {
    app2.use(productionSecurityMiddleware());
    app2.use((req, res, next) => {
      if ((req.method === "GET" || req.method === "HEAD") && req.path === "/" && req.hostname.toLowerCase() === "wiro4x4indochina.com") {
        res.redirect(308, `https://www.wiro4x4indochina.com${req.originalUrl}`);
        return;
      }
      next();
    });
  }
  app2.use(
    cors({
      origin: [
        "https://wiro4x4indochina.com",
        "https://www.wiro4x4indochina.com",
        ...process.env.NODE_ENV === "development" ? ["http://localhost:3000", "http://localhost:5173"] : []
      ],
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
    })
  );
  app2.use(express.json({ limit: "50mb" }));
  app2.use(express.urlencoded({ limit: "50mb", extended: true }));
  if (isProductionEntry) {
    app2.use(seoMiddleware({ html: options?.seoHtml }));
  }
  registerAuthRoutes(app2);
  registerRssRoute(app2);
  registerSitemapRoute(app2);
  registerWhatsAppWebhookRoute(app2);
  registerPostTourReviewClickRoute(app2);
  registerAgentApiRoutes(app2);
  registerN8nRoutes(app2);
  app2.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext
    })
  );
  return app2;
}

// dist/public/index.html
var public_default = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>
      Private Chiang Mai 4x4 Tours | WIRO 4x4
    </title>
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0, maximum-scale=5"
    />
    <link
      rel="preload"
      as="image"
      href="/media/hero/wiro-seedance-poster.webp"
      imagesrcset="/media/hero/wiro-seedance-poster-sm.webp 828w, /media/hero/wiro-seedance-poster.webp 1536w"
      imagesizes="100vw"
      type="image/webp"
      fetchpriority="high"
    />

    <!-- Security & Best Practices -->
    <meta name="referrer" content="strict-origin-when-cross-origin" />

    <!-- SEO Meta Tags -->
    <meta
      name="description"
      content="Plan a private 4x4 tour from Chiang Mai with WIRO. Explore Northern Thailand with Hebrew or English planning and kosher-friendly meal options to confirm."
    />
    <meta name="author" content="WIRO 4x4" />
    <meta
      name="google-site-verification"
      content="VSUkmu0NUt54dfmFAiUZ_AuUdNhx89jpiLX6kHWvk2E"
    />

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website" />
    <meta
      property="og:title"
      content="Private Chiang Mai 4x4 Tours | WIRO 4x4"
    />
    <meta
      property="og:description"
      content="Plan a private 4x4 tour from Chiang Mai with WIRO. Explore Northern Thailand with Hebrew or English planning and kosher-friendly meal options to confirm."
    />
    <meta
      property="og:image"
      content="https://www.wiro4x4indochina.com/images/optimized/single_cascade_waterfall-lg.jpg"
    />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:url" content="https://www.wiro4x4indochina.com/" />
    <meta property="og:site_name" content="WIRO 4x4" />

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta
      name="twitter:title"
      content="Private Chiang Mai 4x4 Tours | WIRO 4x4"
    />
    <meta
      name="twitter:description"
      content="Plan a private 4x4 tour from Chiang Mai with WIRO. Explore Northern Thailand with Hebrew or English planning and kosher-friendly meal options to confirm."
    />
    <meta
      name="twitter:image"
      content="https://www.wiro4x4indochina.com/images/optimized/single_cascade_waterfall-lg.jpg"
    />

    <!-- Hebrew Language Support -->
    <meta name="language" content="English, Hebrew" />

    <!-- Canonical & Hreflang -->
    <link rel="canonical" href="https://www.wiro4x4indochina.com/" />
    <link
      rel="alternate"
      hreflang="en"
      href="https://www.wiro4x4indochina.com/"
    />
    <link
      rel="alternate"
      hreflang="x-default"
      href="https://www.wiro4x4indochina.com/"
    />
    <meta name="robots" content="index, follow" />

    <!-- RSS Feed -->
    <link
      rel="alternate"
      type="application/rss+xml"
      title="WIRO 4x4 Blog"
      href="/api/rss"
    />

    <!-- Geo Meta Tags -->
    <meta name="geo.region" content="TH-50" />
    <meta name="geo.position" content="18.7883;98.9853" />
    <meta name="ICBM" content="18.7883, 98.9853" />

    <!-- JSON-LD Structured Data -->
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": ["TravelAgency", "LocalBusiness"],
            "@id": "https://www.wiro4x4indochina.com/#organization",
            "name": "WIRO 4x4 - Kosher Off-Road Adventures",
            "alternateName": ["WIRO 4x4", "Wiro 4x4 Indochina Adventure Tours"],
            "description": "Private kosher-friendly 4x4 tour operator in Chiang Mai and Northern Thailand with Hebrew and English support, kosher-aware meal planning, and WhatsApp-first reservations.",
            "url": "https://www.wiro4x4indochina.com",
            "logo": "https://www.wiro4x4indochina.com/images/icon-512.png",
            "image": [
              "https://www.wiro4x4indochina.com/images/optimized/banner-lg.webp",
              "https://www.wiro4x4indochina.com/images/optimized/wiro_with_vehicle-lg.jpg",
              "https://www.wiro4x4indochina.com/images/optimized/wiro_with_colleague-sm.jpg"
            ],
            "founder": {
              "@type": "Person",
              "name": "Wiro",
              "url": "https://www.wiro4x4indochina.com"
            },
            "email": "wiro.adventures@gmail.com",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+66 81 640 1397",
              "contactType": "reservations",
              "availableLanguage": ["English", "Hebrew", "Thai"]
            },
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "183/15 Chang Klan Rd",
              "addressLocality": "Mueang Chiang Mai District",
              "addressRegion": "Chiang Mai",
              "postalCode": "50100",
              "addressCountry": "TH"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 18.7883,
              "longitude": 98.9853
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Sunday",
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday"
              ],
              "opens": "08:00:00",
              "closes": "18:00:00"
            },
            "hasMap": "https://www.google.com/maps/search/?api=1&query=Wiro%204x4%20Indochina%20Adventure%20Tours%20Chiang%20Mai",
            "areaServed": [
              "Chiang Mai",
              "Northern Thailand",
              "Chiang Rai",
              "Mae Hong Son",
              "Indochina"
            ],
            "availableLanguage": ["English", "Hebrew", "Thai"],
            "potentialAction": [
              {
                "@type": "ReserveAction",
                "target": "https://www.wiro4x4indochina.com/book",
                "name": "Book a private 4x4 tour"
              },
              {
                "@type": "CommunicateAction",
                "target": "https://wa.me/66816401397",
                "name": "Ask WIRO 4x4 on WhatsApp"
              }
            ],
            "sameAs": ["https://wa.me/66816401397", "https://www.tripadvisor.com/Attraction_Review-g293917-d8610288-Reviews-Wiro_4x4_Indochina_Adventure_Day_Tours-Chiang_Mai.html"]
          },
          {
            "@type": "Service",
            "name": "Kosher Off-Road Tours in Chiang Mai",
            "description": "Premium kosher-friendly 4x4 off-road tours in Northern Thailand with Hebrew-speaking guides",
            "serviceType": "TourOperator",
            "audience": {
              "@type": "Audience",
              "audienceType": "Jewish travelers, Israeli travelers, Kosher travelers"
            },
            "provider": {
              "@id": "https://www.wiro4x4indochina.com/#organization"
            }
          },
          {
            "@type": "WebSite",
            "@id": "https://www.wiro4x4indochina.com/#website",
            "url": "https://www.wiro4x4indochina.com",
            "name": "WIRO 4x4",
            "inLanguage": ["en", "he"],
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://www.wiro4x4indochina.com/blog?search={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          }
        ]
      }
    </script>

    <link rel="icon" type="image/png" href="/images/icon-192.png" />
    <link rel="apple-touch-icon" href="/images/icon-192.png" />
    <link rel="manifest" href="/manifest.json" />
    <meta name="theme-color" content="#1C1C1C" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />
    <meta name="apple-mobile-web-app-title" content="WIRO 4x4" />

    <!-- Prevent flash of wrong theme by applying dark class before paint.
         External file (not inline) so the strict CSP (script-src 'self')
         served by the SEO function doesn't block it. -->
    <script src="/theme-init.js"></script>


    <!-- Critical English fonts are local to avoid a render-blocking third-party request. -->
    <link
      rel="preload"
      href="/fonts/dm-serif-display-regular.woff2"
      as="font"
      type="font/woff2"
      crossorigin
    />
    <link
      rel="preload"
      href="/fonts/source-sans-3-latin.woff2"
      as="font"
      type="font/woff2"
      crossorigin
    />
    <!-- Hebrew fonts (Rubik + Heebo) loaded conditionally by LanguageContext when lang=he -->

    <!-- Existing cookieless provider; queue early events until its script loads. -->
    <script>
      window.plausible =
        window.plausible ||
        function () {
          (window.plausible.q = window.plausible.q || []).push(arguments);
        };
    </script>
    <!-- Analytics (Plausible - privacy-friendly, no cookies) -->
    <script
      defer
      data-domain="www.wiro4x4indochina.com"
      src="https://plausible.io/js/script.js"
    ></script>
    <style>
      /* Server-rendered first paint (server/seoPageContent.ts), replaced when
         React mounts. Keep it readable rather than a raw text dump. */
      #root > main#main-content {
        max-width: 760px;
        margin: 0 auto;
        padding: 96px 20px 48px;
        font: 17px/1.6 "Source Sans 3", system-ui, sans-serif;
        color: #2c2c2c;
      }
      #root > main#main-content h1 {
        font: 400 clamp(34px, 6vw, 56px) / 1.05 "DM Serif Display", Georgia, serif;
      }
      #root > main#main-content a {
        color: #7a6208;
      }
      #root > main#main-content dt {
        font-weight: 600;
      }
    </style>
    <script type="module" crossorigin src="/assets/js/index-MEn88AGp.js"></script>
    <link rel="modulepreload" crossorigin href="/assets/js/react-vendor-5wom38gs.js">
    <link rel="modulepreload" crossorigin href="/assets/js/router-BPRbBu-F.js">
    <link rel="modulepreload" crossorigin href="/assets/js/ui-vendor-RQhyK8y2.js">
    <link rel="modulepreload" crossorigin href="/assets/js/utils-BNe0Xlio.js">
    <link rel="stylesheet" crossorigin href="/assets/css/index-CYmsd1kv.css">
  </head>

  <body>
    <!-- Crawlable fallback is replaced when the React app mounts. -->
    <div id="root">
      <h1 class="sr-only">
        Private Chiang Mai 4x4 Tours into Northern Thailand
      </h1>
    </div>
    <!-- Analytics: loaded from React app when env vars are configured -->
  </body>
</html>
`;

// server/vercel-entry.ts
var app = createApp({ production: true, seoHtml: public_default });
var vercel_entry_default = app;
export {
  vercel_entry_default as default
};
