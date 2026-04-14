import type { IApiConfig } from "./types";

export const API_CONFIG: IApiConfig = {
  apiUrl: process.env.NEXT_PUBLIC_API_ROOT ?? "",
  isStaging: process.env.NEXT_PUBLIC_IS_STAGING === "true",
  websocketUrl: process.env.NEXT_PUBLIC_WEBSOCKET_URL ?? "",
  domain: process.env.NEXT_PUBLIC_DOMAIN ?? "",
};

export const MAINTENANCE_TTL = 30_000;

export const PUBLIC_PATTERNS: RegExp[] = [
  /^games(\?|$)/,
  /^games\/random$/,
  /^game-categories/,
  /^frequently-asked-question/,
  /^seo-metadata/,
  /^promotions/,
  /^static-pages/,
  /^tournaments/,
  /^tags(\?|$)/,
  /^dictionary\//,
  /^bonuses(\?|$)/,
  /^latest-bets/,
  /^levels(\?|$)/,
  /^randomizer/,
];
