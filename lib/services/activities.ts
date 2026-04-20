import type { IStoreItem } from "@/types/store-item";
import { MissionStatusEnum, type IMission } from "@/types/mission";
import type { IInfoCard } from "@/types/info-card";
import type { IFaqItem } from "@/types/faq-item";
import type { IPromoCardData } from "@/types/promo-card";

const MOCK_STORE_ITEMS: IStoreItem[] = [
  {
    id: "1",
    type: "freespins",
    title: "Gates of Olympus",
    subtitle: "60 Free Spins",
    provider: "Pragmatic",
    imageUrl: "/images/activities/gates-of-olympus.png",
    imageBgColor: "#BD6868",
    cost: 250,
    spins: 60,
    bet: "$0.2",
    wager: "X35",
  },
  {
    id: "2",
    type: "bonus",
    title: "$100 Bonus Money",
    subtitle: "",
    imageBgColor: "#4666FF",
    cost: 250,
    wager: "X35",
  },
  {
    id: "3",
    type: "cashspins",
    title: "Sweet Bonanza",
    subtitle: "40 Cash Spins",
    provider: "Pragmatic",
    imageUrl: "/images/activities/sweet-bonanza.png",
    imageBgColor: "#8B5CF6",
    cost: 500,
    spins: 40,
    bet: "$0.5",
    wager: "X20",
  },
  {
    id: "4",
    type: "cash",
    title: "$50 Cash",
    subtitle: "",
    imageBgColor: "#10B981",
    cost: 1000,
    wager: "X1",
  },
  {
    id: "5",
    type: "freespins",
    title: "Big Bass Bonanza",
    subtitle: "30 Free Spins",
    provider: "Pragmatic",
    imageUrl: "/images/activities/gates-of-olympus.png",
    imageBgColor: "#2563EB",
    cost: 200,
    spins: 30,
    bet: "$0.1",
    wager: "X40",
  },
  {
    id: "6",
    type: "bonus",
    title: "$50 Bonus Money",
    subtitle: "",
    imageBgColor: "#7C3AED",
    cost: 150,
    wager: "X30",
  },
  {
    id: "7",
    type: "cashspins",
    title: "Book of Dead",
    subtitle: "20 Cash Spins",
    provider: "Play'n GO",
    imageUrl: "/images/activities/sweet-bonanza.png",
    imageBgColor: "#DC2626",
    cost: 300,
    spins: 20,
    bet: "$0.3",
    wager: "X25",
  },
  {
    id: "8",
    type: "cash",
    title: "$25 Cash",
    subtitle: "",
    imageBgColor: "#059669",
    cost: 500,
    wager: "X1",
  },
  {
    id: "9",
    type: "freespins",
    title: "Wolf Gold",
    subtitle: "50 Free Spins",
    provider: "Pragmatic",
    imageUrl: "/images/activities/gates-of-olympus.png",
    imageBgColor: "#B45309",
    cost: 350,
    spins: 50,
    bet: "$0.25",
    wager: "X30",
  },
  {
    id: "10",
    type: "cashspins",
    title: "Starburst",
    subtitle: "25 Cash Spins",
    provider: "NetEnt",
    imageUrl: "/images/activities/sweet-bonanza.png",
    imageBgColor: "#6D28D9",
    cost: 250,
    spins: 25,
    bet: "$0.2",
    wager: "X20",
  },
  {
    id: "11",
    type: "bonus",
    title: "$200 Bonus Money",
    subtitle: "",
    imageBgColor: "#1D4ED8",
    cost: 400,
    wager: "X40",
  },
  {
    id: "12",
    type: "freespins",
    title: "Sugar Rush",
    subtitle: "45 Free Spins",
    provider: "Pragmatic",
    imageUrl: "/images/activities/gates-of-olympus.png",
    imageBgColor: "#E11D48",
    cost: 300,
    spins: 45,
    bet: "$0.15",
    wager: "X35",
  },
];

const MOCK_MISSIONS: IMission[] = [
  {
    id: "1",
    title: "Grunt Gold - Bronze",
    reward: 150,
    bgImage: "/images/activities/mission-bg-1-5d49fe.png",
    objectImage: "/images/activities/mission-obj-1-34e038.png",

    status: MissionStatusEnum.Available,
  },
  {
    id: "2",
    title: "Customize your profile",
    reward: 300,
    bgImage: "/images/activities/mission-bg-2-31b911.png",
    objectImage: "/images/activities/mission-obj-2.png",

    status: MissionStatusEnum.Available,
  },
  {
    id: "3",
    title: "Verify your account",
    reward: 500,
    bgImage: "/images/activities/mission-bg-3-1b6384.png",
    objectImage: "/images/activities/mission-obj-3-6c9b03.png",

    status: MissionStatusEnum.Available,
    progress: 25,
  },
  {
    id: "4",
    title: "3 Missions & Victory!",
    reward: 1500,
    rewardLabel: "totalReward",
    bgImage: "/images/activities/mission-bg-1-5d49fe.png",
    objectImage: "/images/activities/mission-obj-1-34e038.png",

    status: MissionStatusEnum.Available,
    progressCurrent: 1,
    progressTotal: 3,
  },
  {
    id: "5",
    title: "Moon Princess Power Of Love - Bronze",
    reward: 10000,
    rewardLabel: "totalReward",
    bgImage: "/images/activities/mission-bg-2-31b911.png",
    objectImage: "/images/activities/mission-obj-2.png",

    status: MissionStatusEnum.Locked,
  },
  {
    id: "6",
    title: "Make your first deposit",
    reward: 500,
    bgImage: "/images/activities/mission-bg-3-1b6384.png",
    objectImage: "/images/activities/mission-obj-3-6c9b03.png",

    status: MissionStatusEnum.Completed,
    completedDate: "20.10.2026",
  },
];

const MOCK_INFO_CARDS: IInfoCard[] = [
  {
    id: "1",
    title: "Earn Reward Points",
    description:
      "Place bets on your favourite casino games and earn reward points with every wager. The more you play, the more points you collect.",
  },
  {
    id: "2",
    title: "Redeem in Store",
    description:
      "Use your accumulated points in our exclusive store. Choose from free spins, bonus money, cash spins and real cash rewards.",
  },
  {
    id: "3",
    title: "Complete Missions",
    description:
      "Take on exciting missions and challenges to earn bonus reward points. New missions are added regularly to keep things fresh.",
  },
  {
    id: "4",
    title: "Spin the Wheel",
    description:
      "Try your luck with our reward wheel for a chance to win instant prizes. Spin daily for free or use points for extra spins.",
  },
];

const MOCK_FAQ_ITEMS: IFaqItem[] = [
  {
    id: "1",
    question: "How do I earn reward points?",
    answer:
      "You earn reward points by placing bets on casino games. Points are automatically credited to your balance after each qualifying wager.",
  },
  {
    id: "2",
    question: "What can I redeem my points for?",
    answer:
      "Points can be redeemed for free spins, bonus money, cash spins, and real cash in our rewards store.",
  },
  {
    id: "3",
    question: "How do missions work?",
    answer:
      "Missions are challenges you can complete to earn bonus reward points. Each mission has specific requirements and a point reward upon completion.",
  },
  {
    id: "4",
    question: "Is there a limit to how many points I can earn?",
    answer:
      "There is no limit to the number of reward points you can earn. The more you play, the more points you accumulate.",
  },
];

const MOCK_PROMOS: IPromoCardData[] = [
  {
    id: "1",
    badge: "Deposit bonus",
    title: "$1500 Casino Reload Bonus",
    bgImage: "/images/activities/mission-bg-3-1b6384.png",
    objectImage: "/images/activities/mission-obj-3-6c9b03.png",

    buttonLabel: "Get Bonus",
  },
  {
    id: "2",
    badge: "Daily bonus",
    title: "$1500 Friday Bonus",
    bgImage: "/images/activities/mission-bg-1-5d49fe.png",
    objectImage: "/images/activities/mission-obj-1-34e038.png",

    buttonLabel: "Get Bonus",
  },
  {
    id: "3",
    badge: "Deposit bonus",
    title: "UP TO $1500",
    subtitle: "+250 FS",
    bgImage: "/images/activities/mission-bg-3-1b6384.png",
    objectImage: "/images/activities/mission-obj-3-6c9b03.png",

    buttonLabel: "Get Bonus",
  },
];

class ActivitiesService {
  public async getStoreItems(): Promise<IStoreItem[]> {
    return MOCK_STORE_ITEMS;
  }

  public async getMissions(): Promise<IMission[]> {
    return MOCK_MISSIONS;
  }

  public async getInfoCards(): Promise<IInfoCard[]> {
    return MOCK_INFO_CARDS;
  }

  public async getFaqItems(): Promise<IFaqItem[]> {
    return MOCK_FAQ_ITEMS;
  }

  public async getPromos(): Promise<IPromoCardData[]> {
    return MOCK_PROMOS;
  }

  public async getBalance(): Promise<number> {
    return 800;
  }
}

export const activitiesService = new ActivitiesService();
