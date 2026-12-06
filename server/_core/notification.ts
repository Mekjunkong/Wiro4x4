import { TRPCError } from "@trpc/server";
import { OWNER_WHATSAPP_RECIPIENTS } from "./ownerContacts";
import { isWhatsAppConfigured, sendWhatsAppMessage } from "../whatsappService";

export type NotificationPayload = {
  title: string;
  content: string;
};

/**
 * Owner alerts use the two owner-approved WhatsApp recipients only.
 * A message ID means API acceptance, not confirmed handset delivery. Missing
 * configuration or rejected sends return false; there is no alternate channel.
 */
export async function notifyOwner(
  payload: NotificationPayload
): Promise<boolean> {
  const { title, content } = payload;

  if (!title?.trim() || !content?.trim()) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification title and content are required.",
    });
  }

  if (!isWhatsAppConfigured()) {
    console.warn(
      "[Notification] WhatsApp owner alerts unavailable: configure WHATSAPP_API_TOKEN and WHATSAPP_PHONE_NUMBER_ID. Inquiries remain in the admin inbox."
    );
    return false;
  }

  try {
    const text = [`WIRO 4x4: ${title.trim()}`, "", content.trim()].join("\n");
    // Split long notifications rather than dropping inquiry details. Code points
    // avoid breaking Hebrew or emoji at a message boundary.
    const characters = Array.from(text);
    const chunks: string[] = [];
    for (let offset = 0; offset < characters.length; offset += 4000) {
      chunks.push(characters.slice(offset, offset + 4000).join(""));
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
