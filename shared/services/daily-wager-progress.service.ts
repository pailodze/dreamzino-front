import {baseFetch} from "@/shared/api/base/base-fetch";
import {IDailySlotsWager} from "@/shared/types/interfaces/daily-slots-wager.interface";
import { IDailyWagerProgress } from "@/shared/types/interfaces/daily-wager-progress.interface";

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