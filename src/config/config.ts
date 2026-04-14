import type {
  IApiConfig,
  IFingerprintConfig,
  IGoogleConfig,
  IHostConfig,
  ITelegramConfig,
} from "@/config/types/interfaces";

export const API_CONFIG: IApiConfig = {
  apiUrl: process.env.NEXT_PUBLIC_API_ROOT ?? "",
  isStaging: process.env.NEXT_PUBLIC_IS_STAGING === "true",
  websocketUrl: process.env.NEXT_PUBLIC_WEBSOCKET_URL ?? "",
  domain: process.env.NEXT_PUBLIC_DOMAIN ?? "",
};

export const HOST_CONFIG: IHostConfig = {
  websiteHostname: process.env.NEXT_PUBLIC_WEBSITE_HOSTNAME ?? "",
};

export const TELEGRAM_CONFIG: ITelegramConfig = {
  bot_id: Number(process.env.NEXT_PUBLIC_TELEGRAM_BOT_ID) ?? 0,
};

export const GOOGLE_CONFIG: IGoogleConfig = {
  clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "",
};

export const FINGERPRINT_CONFIG: IFingerprintConfig = {
  apiKey: process.env.NEXT_PUBLIC_FINGERPRINT_KEY ?? "",
  region: "eu",
};
