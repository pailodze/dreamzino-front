import { baseFetch } from "@/shared/api/base/base-fetch";

export interface IJackpotConfig {
  brandId: string;
  applicationKey: string;
  cdnUrl: string;
  eventId: string;
  enabled: boolean;
  host: string;
}

class JackpotService {
  public async getConfig() {
    return await baseFetch<IJackpotConfig>("jackpot/config", {
      method: "GET",
    });
  }
}

export const jackpotService = new JackpotService();
