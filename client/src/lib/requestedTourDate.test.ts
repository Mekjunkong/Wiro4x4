import { describe, expect, it } from "vitest";
import {
  isEligibleRequestedTourDate,
  minimumRequestedTourDate,
  parseRequestedTourDate,
  thailandDate,
} from "./requestedTourDate";

describe("requested tour dates", () => {
  it("uses Thailand's calendar day around midnight and across years", () => {
    const now = new Date("2026-12-31T18:00:00Z");
    expect(thailandDate(now)).toBe("2027-01-01");
    expect(minimumRequestedTourDate(now)).toBe("2027-01-03");
    expect(isEligibleRequestedTourDate("2027-01-02", now)).toBe(false);
    expect(isEligibleRequestedTourDate("2027-01-03", now)).toBe(true);
  });
  it("accepts later dates beyond the old 28-day horizon", () => {
    expect(
      isEligibleRequestedTourDate(
        "2027-08-20",
        new Date("2026-12-08T00:00:00Z")
      )
    ).toBe(true);
    expect(
      parseRequestedTourDate("2027-08-20")?.toISOString().slice(0, 10)
    ).toBe("2027-08-20");
  });
  it("rejects empty, malformed and nonexistent calendar dates", () => {
    for (const date of [
      "",
      "2027-02-29",
      "2026-02-30",
      "2027-13-01",
      "2027-2-01",
      "nonsense",
    ]) {
      expect(parseRequestedTourDate(date)).toBeNull();
      expect(isEligibleRequestedTourDate(date)).toBe(false);
    }
    expect(parseRequestedTourDate("2028-02-29")).not.toBeNull();
  });
  it("keeps Friday and Saturday requestable rather than blocking Shabbat", () => {
    const now = new Date("2026-12-08T00:00:00Z");
    expect(isEligibleRequestedTourDate("2026-12-11", now)).toBe(true);
    expect(isEligibleRequestedTourDate("2026-12-12", now)).toBe(true);
  });
});
