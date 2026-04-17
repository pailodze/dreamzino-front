import type { IGamificationItem } from "../types";

export const GAMIFICATION_ITEMS: IGamificationItem[] = [
  {
    id: "rewards-club",
    title: "Rewards Club",
    buttonText: "View All",
    icon: "/icons/categories/hot.png",
    href: "/rewards",
  },
  {
    id: "missions",
    title: "Missions",
    buttonText: "View All",
    icon: "/icons/categories/slots.png",
    href: "/missions",
  },
  {
    id: "store",
    title: "Gear Up in the Store",
    buttonText: "Shop Now",
    icon: "/icons/categories/mini-games.png",
    href: "/store",
  },
  {
    id: "vip",
    title: "VIP Section",
    buttonText: "View All",
    icon: "/icons/categories/live-casino.png",
    href: "/vip-club",
  },
];
