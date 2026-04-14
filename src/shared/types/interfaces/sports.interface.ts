export interface ISports {
    url: string,
    token: string,
    brandId: string,
    sessionId: string,
    themeName: string,
    inActiveBonus: boolean
}


export interface ISportsbook {
    id: string;
    name: string;
    provider?: string;
    isActive?: boolean;
}