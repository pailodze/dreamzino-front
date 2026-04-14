import type { ITelegramConfig } from "./types";

export const TELEGRAM_CONFIG: ITelegramConfig = {
  bot_id: Number(process.env.NEXT_PUBLIC_TELEGRAM_BOT_ID) ?? 0,
};
