import {baseFetch} from "@/shared/api/base/base-fetch";
import {ISports, ISportsbook} from "@/shared/types/interfaces/sports.interface";


class SportsService {
    public async initSportsIframe(language?: string) {
        const params = language ? `?language=${language}` : '';
        return await baseFetch<ISports>(`betby/init${params}`, {
            method: 'POST',
        })
    }

    public async refreshToken(sessionId: string) {
        return await baseFetch<{ token: string }>(`betby/refresh-token/${sessionId}`, {
            method: 'GET',
        })
    }

    public async getSportsbooks() {
        return await baseFetch<ISportsbook[]>('sports/sportsbooks', {
            method: 'GET',
        })
    }

    public async runSelfValidate() {
        return await baseFetch<{ task_id: string }>('betby/self-validate/run', {
            method: 'POST',
        })
    }

    public async getSelfValidateResult(taskId: string) {
        return await baseFetch<Record<string, unknown>>(`betby/self-validate/result/${taskId}`, {
            method: 'GET',
        })
    }
}

export const sportService = new SportsService();