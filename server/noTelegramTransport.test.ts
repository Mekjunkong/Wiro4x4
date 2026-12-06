import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

function serverSources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = resolve(dir, entry.name);
    if (entry.isDirectory()) return serverSources(file);
    return /\.tsx?$/.test(file) && !/\.(test|spec)\./.test(file) ? [file] : [];
  });
}

describe("retired Telegram integration", () => {
  it("has no Telegram transport or credential consumers in server sources", () => {
    for (const file of serverSources(resolve(import.meta.dirname))) {
      expect(readFileSync(file, "utf8"), file).not.toMatch(
        /api\.telegram\.org|TELEGRAM_BOT_TOKEN|TELEGRAM_CHAT_ID|ELI_CHAT_ID/
      );
    }
  });
});
