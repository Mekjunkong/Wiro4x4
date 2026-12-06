import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { COMPANY_WHATSAPP } from "../../shared/const";
import { notifyOwner } from "./notification";

const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("WHATSAPP_API_TOKEN", "test-whatsapp-token");
  vi.stubEnv("WHATSAPP_PHONE_NUMBER_ID", "test-sender-id");
  // Legacy configuration must never override or become a fallback.
  vi.stubEnv("TELEGRAM_BOT_TOKEN", "test-legacy-token");
  vi.stubEnv("TELEGRAM_CHAT_ID", "test-legacy-chat");
  vi.stubEnv("RESEND_API_KEY", "test-legacy-email");
  vi.stubEnv("OWNER_EMAIL", "test@example.com");
  fetchMock.mockImplementation(
    async () => new Response(JSON.stringify({ messages: [{ id: "test-id" }] }))
  );
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

const payload = {
  title: " Lead waiting ",
  content: " Lead #12 is still new. ",
};

describe("WhatsApp-only owner notifications", () => {
  it("sends to the verified company number even when legacy channels are configured", async () => {
    expect(await notifyOwner(payload)).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(
      fetchMock.mock.calls.map(([, request]) => JSON.parse(request.body).to)
    ).toEqual([`+${COMPANY_WHATSAPP}`, "+66929894495"]);
    const [url, request] = fetchMock.mock.calls[0];
    expect(url).toMatch(
      /^https:\/\/graph\.facebook\.com\/v27\.0\/test-sender-id\/messages$/
    );
    expect(JSON.parse(request.body)).toEqual({
      messaging_product: "whatsapp",
      to: `+${COMPANY_WHATSAPP}`,
      type: "text",
      text: { body: "WIRO 4x4: Lead waiting\n\nLead #12 is still new." },
    });
  });

  it.each(["WHATSAPP_API_TOKEN", "WHATSAPP_PHONE_NUMBER_ID"])(
    "makes no requests without %s",
    async key => {
      vi.stubEnv(key, "");
      expect(await notifyOwner(payload)).toBe(false);
      expect(fetchMock).not.toHaveBeenCalled();
    }
  );

  it("returns false on rejection without falling back to another channel", async () => {
    fetchMock.mockImplementation(
      async () => new Response("rejected", { status: 400 })
    );
    expect(await notifyOwner(payload)).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("returns false on network failure without falling back", async () => {
    fetchMock.mockRejectedValue(new Error("offline"));
    expect(await notifyOwner(payload)).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("does not claim acceptance without a message ID", async () => {
    fetchMock.mockImplementation(async () => new Response("{}"));
    expect(await notifyOwner(payload)).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("preserves long inquiry text across bounded messages for both recipients", async () => {
    const content = "שלום 👋 ".repeat(900);
    await notifyOwner({ title: "Long inquiry", content });
    const bodies = fetchMock.mock.calls.map(([, request]) =>
      JSON.parse(request.body)
    );
    for (const recipient of [`+${COMPANY_WHATSAPP}`, "+66929894495"]) {
      const parts = bodies
        .filter(body => body.to === recipient)
        .map(body => body.text.body);
      expect(parts.length).toBeGreaterThan(1);
      expect(parts.every(part => Array.from(part).length <= 4000)).toBe(true);
      expect(parts.join("")).toBe(
        `WIRO 4x4: Long inquiry\n\n${content.trim()}`
      );
    }
  });

  it("reports partial acceptance as false and still attempts the second contact", async () => {
    fetchMock
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ messages: [{ id: "primary-accepted" }] }))
      )
      .mockResolvedValueOnce(new Response("rejected", { status: 400 }));
    expect(await notifyOwner(payload)).toBe(false);
    expect(
      fetchMock.mock.calls.map(([, request]) => JSON.parse(request.body).to)
    ).toEqual([`+${COMPANY_WHATSAPP}`, "+66929894495"]);
  });

  it.each([
    { title: " ", content: "Valid" },
    { title: "Valid", content: " " },
  ])("rejects blank payloads before sending", async invalid => {
    await expect(notifyOwner(invalid)).rejects.toMatchObject({
      code: "BAD_REQUEST",
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
