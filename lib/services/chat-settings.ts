import { ChatSettings } from "@/lib/models/ChatSettings";

/** Chat-sending mode for the admin Message Center. */
export type ChatMode = "two-sided" | "admin-only";

const CHAT_MODE_KEY = "chat-mode";

/** Returns the mode if valid, otherwise null. */
export function normalizeChatMode(value: unknown): ChatMode | null {
  return value === "two-sided" || value === "admin-only" ? value : null;
}

/** Current chat mode. Defaults to "admin-only" (safe default). */
export async function getChatMode(): Promise<ChatMode> {
  const doc = await ChatSettings.findOne({ key: CHAT_MODE_KEY }).lean();
  return normalizeChatMode(doc?.mode) ?? "admin-only";
}

/** Persist the chat mode and return it. */
export async function setChatMode(mode: ChatMode): Promise<ChatMode> {
  await ChatSettings.findOneAndUpdate(
    { key: CHAT_MODE_KEY },
    { $set: { mode } },
    { upsert: true }
  );
  return mode;
}