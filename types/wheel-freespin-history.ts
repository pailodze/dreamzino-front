export interface IWheelFreespinHistory {
    id: number;
    gameName: string;
    gameImage: string | null;
    gameSlug: string;
    quantity: number;
    usedCount: number;
    status: string;
    createdAt: string;
    expiresAt: string | null;
}