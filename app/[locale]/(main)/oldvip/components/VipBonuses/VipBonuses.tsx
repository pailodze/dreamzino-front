"use client";
import { FC } from "react";
import VipBonusCard from "@/app/[locale]/(main)/oldvip/components/VipBonusCard";
import { BONUS_DETAILS } from "./bonusDetailsData";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
// import { getTranslations } from "next-intl/server";

// Temporary bonus data - will be replaced with real data from API
const BONUS_DATA = [
  {
    id: "deposit-bonus",
    title: "Deposit Bonus",
    description: "Deposit And Get up to 20000$",
    imageSrc: "/images/vip/deposit.png",
  },
  {
    id: "wheel-spin",
    title: "Wheel Spin",
    description: "Spin and Win",
    imageSrc: "/images/vip/wheel.png",
  },
  {
    id: "weekly-rakeback",
    title: "Weekly Rakeback",
    description: "Get a weekly return on wagers",
    imageSrc: "/images/vip/rakeback.png",
    imageTopOffset: -90,
  },
  {
    id: "cashback",
    title: "Cashback",
    description: "Get monthly cashback bonus",
    imageSrc: "/images/vip/cashback.png",
  },
  {
    id: "increased-rakeback",
    title: "Increased Rakeback",
    description: "Higher rakeback percentage",
    imageSrc: "/images/vip/increased-rakeback.png",
  },
  {
    id: "vip-manager",
    title: "Dedicated VIP Manager",
    description: "Personal VIP support",
    imageSrc: "/images/vip/manager.png",
  },
  {
    id: "random-bonuses",
    title: "Random Bonuses",
    description: "Surprise bonus rewards",
    imageSrc: "/images/vip/random.png",
  },
  {
    id: "exclusive-promotions",
    title: "Exclusive Promotions",
    description: "VIP-only special offers",
    imageSrc: "/images/vip/promotions.png",
  },
];

const VipBonuses: FC = () => {
  const { open } = useDialog();

  const handleOpenModal = (bonusId: string) => {
    const details = BONUS_DETAILS[bonusId];
    const data = BONUS_DATA.find((b) => b.id === bonusId);

    if (!details || !data) return;

    open(DialogsEnum.VipBonusDialog, {
      title: data.title,
      imageSrc: data.imageSrc,
      sections: details.sections,
    });
  };

  return (
    <div className="w-full">
      {/* Grid container with responsive columns */}
      <div className="grid grid-cols-1 font-gilroy sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 gap-y-32 pt-[100px]">
        {BONUS_DATA.map((bonus) => (
          <div key={bonus.id} className="flex justify-center">
            <VipBonusCard
              title={bonus.title}
              description={bonus.description}
              imageSrc={bonus.imageSrc}
              imageAlt={bonus.title}
              onButtonClick={() => handleOpenModal(bonus.id)}
              imageTopOffset={bonus.imageTopOffset}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default VipBonuses;
