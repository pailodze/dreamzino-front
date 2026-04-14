import type { IGoogleConfig } from "./types";

export const GOOGLE_CONFIG: IGoogleConfig = {
  clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "",
};
