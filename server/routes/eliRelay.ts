/** Retired website chat relay. Customers initiate contact in WhatsApp. */
import type { Express } from "express";
import { COMPANY_WHATSAPP_URL } from "../../shared/const";

export function registerEliRelayRoute(app: Express) {
  app.all(
    [
      "/api/eli/relay",
      "/api/eli/relay/poll",
      "/api/eli/relay/webhook",
      "/api/eli/gateway-health",
    ],
    (_req, res) => {
      res.status(410).json({
        ok: false,
        message: "Website chat is retired. Contact WIRO on WhatsApp.",
        whatsappUrl: COMPANY_WHATSAPP_URL,
      });
    }
  );
}
