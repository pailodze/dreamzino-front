import {baseFetch} from "@/shared/api/base/base-fetch";
import {ILevel} from "@/shared/types/interfaces/level.interface";

class LevelsService {
    public async getLevels() {
        return await baseFetch<ILevel[]>("levels");
    }
}

export const levelsService = new LevelsService();
