import type { IGamificationItem } from "../types";

export const GAMIFICATION_ITEMS: IGamificationItem[] = [
  {
    id: "rewards-club",
    title: "Rewards Club",
    buttonText: "View All",
    icon: "/images/gamification/rewards-club.png",
    href: "/rewards",
  },
  {
    id: "missions",
    title: "Missions",
    buttonText: "View All",
    icon: "/images/gamification/missions.png",
    href: "/missions",
  },
  {
    id: "store",
    title: "Gear Up in the Store",
    buttonText: "Shop Now",
    icon: "/images/gamification/store.png",
    href: "/store",
  },
  {
    id: "vip",
    title: "VIP Section",
    buttonText: "View All",
    icon: "/images/gamification/vip.png",
    href: "/vip-club",
  },
];
