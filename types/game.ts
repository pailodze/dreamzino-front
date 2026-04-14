export interface IGame {
    freespinValidUntilFullDay: number;
    hasFreespins: number;
    hasLobby: number;
    hasTables: number;
    hidden: boolean;
    gameCategorySlug: string;
    countrySupported: boolean;
    id: number;
    image: string;
    isMobile: number;
    name: string;
    oldImage: string;
    platformSupport: IPlatformSupport;
    provider: string;
    technology: string;
    type: string;
    uuid: string;
    slug: string;
    isFavorite?: boolean;
}

export interface IPlatformSupport {
    id: number;
    name: string;
}
