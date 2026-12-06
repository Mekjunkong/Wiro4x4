import { describe, expect, it, vi } from "vitest";
import type { Express } from "express";
import { COMPANY_WHATSAPP_URL } from "../../shared/const";
import { registerEliRelayRoute } from "./eliRelay";

describe("retired relay", () => {
  it("returns a WhatsApp handoff with no forwarding or polling", () => {
    const all = vi.fn();
    registerEliRelayRoute({ all } as unknown as Express);
    const [paths, handler] = all.mock.calls[0];
    expect(paths).toEqual([
      "/api/eli/relay",
      "/api/eli/relay/poll",
      "/api/eli/relay/webhook",
      "/api/eli/gateway-health",
    ]);
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };
    handler({}, res);
    expect(res.status).toHaveBeenCalledWith(410);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ ok: false, whatsappUrl: COMPANY_WHATSAPP_URL })
    );
  });
});
