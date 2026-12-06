import { beforeEach, describe, expect, it, vi } from "vitest";
import { notifyOwner } from "./_core/notification";
import * as events from "./eliNotify";

vi.mock("./_core/notification", () => ({ notifyOwner: vi.fn() }));

beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(notifyOwner).mockResolvedValue(true);
});

const cases: [string, () => Promise<unknown>, string][] = [
  [
    "new lead",
    () =>
      events.notifyNewLead({
        name: "Guest",
        email: "guest@example.com",
        message: "Tour inquiry",
      }),
    "New Inquiry",
  ],
  [
    "booking",
    () => events.notifyBookingConfirmed({ name: "Guest", date: "2027-01-01" }),
    "Booking Confirmed",
  ],
  [
    "legacy chat intent",
    () => events.notifyChatMessage({ userMessage: "tour please" }),
    "Booking Intent",
  ],
  [
    "review",
    () => events.notifyNewReview({ author: "Guest", rating: 5 }),
    "New Review",
  ],
  [
    "low review",
    () =>
      events.notifyLowRatingReviewEscalation({
        reviewRequestId: 1,
        bookingId: 2,
        reviewerName: "Guest",
        rating: 1,
        text: "Feedback",
        followUpUrl: "https://www.wiro4x4indochina.com/admin",
      }),
    "Low Rating",
  ],
  [
    "reminder",
    () =>
      events.notifyBookingReminder({
        bookingId: 2,
        reminderTime: "2027-01-01T00:00:00Z",
      }),
    "Pre-Tour Reminder",
  ],
  [
    "upsell",
    () => events.notifyUpsellSent({ bookingId: 2, customerName: "Guest" }),
    "Upsell",
  ],
  ["competitor", () => events.notifyCompetitorReport("Report"), "Report"],
  [
    "WhatsApp inbox",
    () =>
      events.notifyWhatsAppMessage({
        phoneNumber: "test",
        language: "he",
        message: "Inquiry",
        draftReply: "Draft",
      }),
    "Inquiry",
  ],
  [
    "daily brief",
    () =>
      events.sendDailyBrief({
        pendingLeads: 1,
        bookingsThisMonth: 2,
        revenue: 0,
      }),
    "Pending inquiries",
  ],
];

describe("owner event routing", () => {
  it.each(cases)(
    "routes %s through the shared notification path",
    async (_label, run, text) => {
      expect(await run()).toBe(true);
      expect(notifyOwner).toHaveBeenCalledTimes(1);
      expect(notifyOwner).toHaveBeenCalledWith(
        expect.objectContaining({ content: expect.stringContaining(text) })
      );
    }
  );

  it("does not mark a reminder accepted when the transport fails", async () => {
    vi.mocked(notifyOwner).mockResolvedValue(false);
    expect(
      await events.notifyBookingReminder({
        bookingId: 2,
        reminderTime: "2027-01-01T00:00:00Z",
      })
    ).toBe(false);
  });

  it("keeps non-booking legacy chat quiet", async () => {
    await events.notifyChatMessage({ userMessage: "Hello" });
    expect(notifyOwner).not.toHaveBeenCalled();
  });
});
