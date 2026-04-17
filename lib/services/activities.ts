import type { IStoreItem } from "@/types/store-item";
import type { IMission } from "@/types/mission";
import type { IInfoCard } from "@/types/info-card";
import type { IFaqItem } from "@/types/faq-item";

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
];

const MOCK_MISSIONS: IMission[] = [
  {
    id: "1",
    title: "Grunt Gold - Bronze",
    reward: 150,
    bgImage: "/images/activities/mission-bg-1-5d49fe.png",
    objectImage: "/images/activities/mission-obj-1-34e038.png",
    objectPosition: { x: 254, y: 25, width: 186, height: 156 },
  },
  {
    id: "2",
    title: "Customize your profile",
    reward: 300,
    bgImage: "/images/activities/mission-bg-2-31b911.png",
    objectImage: "/images/activities/mission-obj-2.png",
    objectPosition: { x: 266, y: 0, width: 153, height: 191 },
  },
  {
    id: "3",
    title: "Verify your account",
    reward: 500,
    bgImage: "/images/activities/mission-bg-3-1b6384.png",
    objectImage: "/images/activities/mission-obj-3-6c9b03.png",
    objectPosition: { x: 249, y: 22, width: 194, height: 158 },
    progress: 25,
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

  public async getBalance(): Promise<number> {
    return 800;
  }
}

export const activitiesService = new ActivitiesService();
