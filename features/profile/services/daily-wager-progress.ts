import {baseFetch} from "@/lib/base-fetch";
import {IDailySlotsWager} from "@/types/daily-slots-wager";
import { IDailyWagerProgress } from "@/types/daily-wager-progress";

class DailyWagerProgressService {
    public async getDailyWagerProgress() {
        return await baseFetch<IDailyWagerProgress[]>("daily-wager-progress");
    }

    public async markRewardShown(dayNumber: number) {
        return await baseFetch(`daily-wager-progress/${dayNumber}/mark-shown`, {
            method: "POST",
        });
    }
}

export const dailyWagerProgressService = new DailyWagerProgressService();