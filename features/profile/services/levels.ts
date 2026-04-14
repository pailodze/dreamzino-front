import {baseFetch} from "@/lib/base-fetch";
import {ILevel} from "@/types/level";

class LevelsService {
    public async getLevels() {
        return await baseFetch<ILevel[]>("levels");
    }
}

export const levelsService = new LevelsService();
