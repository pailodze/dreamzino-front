import type { IGamificationItem } from "../types";
import { GAMIFICATION_ITEMS } from "../constants/mock-data";

// import { baseFetch } from "@/lib/base-fetch";

class GamificationService {
  public async getItems() {
    // TODO: Replace with real API call when endpoint is ready
    // return await baseFetch<IGamificationItem[]>("gamification/widgets");
    return {
      ok: true as const,
      data: GAMIFICATION_ITEMS as IGamificationItem[],
    };
  }
}

export const gamificationService = new GamificationService();
