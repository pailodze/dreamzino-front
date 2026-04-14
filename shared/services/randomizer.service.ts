import { baseFetch } from "@/shared/api/base/base-fetch";

export interface RandomizerItem {
    totalPlayers: number;
    name: string;
    games: number[]
}

class RandomizerService {
    public async getRandomAmounts() {
        return await baseFetch<{ [key: string]: RandomizerItem }>('randomizer');
    }
}

export const randomizerService = new RandomizerService();