export interface CategoryTab {
    id: string;
    labelKey: string;
    href: string;
    iconKey: "providers" | "popular" | "favorite" | "bonusBuy" | "jackpot" | "liveRoulette" | "dropsAndWins" | "megaways" | "liveBlackjack";
}

export const CATEGORY_TABS: CategoryTab[] = [
    {id: "providers", labelKey: "tabs.providers", href: "/providers", iconKey: "providers"},
    {id: "popular", labelKey: "tabs.popular", href: "/slots/all/hot-games-1", iconKey: "popular"},
    {id: "favorite", labelKey: "tabs.favorite", href: "/favorites", iconKey: "favorite"},
    {id: "bonusBuy", labelKey: "tabs.bonusBuy", href: "/slots/all/bonus-buy", iconKey: "bonusBuy"},
    {id: "jackpot", labelKey: "tabs.jackpot", href: "/slots/all/jackpot", iconKey: "jackpot"},
    {id: "liveRoulette", labelKey: "tabs.liveRoulette", href: "/slots/all/live-roulette", iconKey: "liveRoulette"},
    {id: "dropsAndWins", labelKey: "tabs.dropsAndWins", href: "/slots/all/drops-and-wins", iconKey: "dropsAndWins"},
    {id: "megaways", labelKey: "tabs.megaways", href: "/slots/all/megaways", iconKey: "megaways"},
    {id: "liveBlackjack", labelKey: "tabs.liveBlackjack", href: "/slots/all/live-blackjack", iconKey: "liveBlackjack"},
];
