import { beforeEach, describe, expect, it, vi } from "vitest";
import fs from "node:fs/promises";
import { notifyBookingReminder } from "./eliNotify";
import { processReminders } from "./bookingReminder";

vi.mock("node:fs/promises", () => ({
  default: { readFile: vi.fn(), writeFile: vi.fn() },
}));
vi.mock("./eliNotify", () => ({ notifyBookingReminder: vi.fn() }));

beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(fs.readFile).mockResolvedValue(
    JSON.stringify([
      {
        bookingId: 2,
        reminderTime: "2000-01-01T00:00:00Z",
        sent: false,
        createdAt: "2000-01-01T00:00:00Z",
      },
    ])
  );
  vi.mocked(fs.writeFile).mockResolvedValue(undefined);
});

describe("reminder delivery state", () => {
  it.each([true, false])(
    "marks sent only when all WhatsApp alerts are accepted (%s)",
    async accepted => {
      vi.mocked(notifyBookingReminder).mockResolvedValue(accepted);
      expect(await processReminders()).toBe(accepted ? 1 : 0);
      const saved = JSON.parse(
        vi.mocked(fs.writeFile).mock.calls[0][1] as string
      );
      expect(saved[0].sent).toBe(accepted);
    }
  );
});
