import type { IFingerprintConfig } from "./types";

export const FINGERPRINT_CONFIG: IFingerprintConfig = {
  apiKey: process.env.NEXT_PUBLIC_FINGERPRINT_KEY ?? "",
  region: "eu",
};
