"use client";

import VipCard from "./VipCard/VipCard";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import { BONUS_DETAILS } from "./bonusDetailsData";
import { useTranslations } from "next-intl";

const vipCardsData = [
  {
    id: "deposit-bonus",
    titleKey: "depositBonus",
    descriptionKey: "depositBonusDesc",
    image: "/images/vip/cards/deposit-bonus.png",
    imagePosition: {
      left: "calc(50% + 6px)",
      top: "-65px",
      width: "210px",
      height: "148px",
    },
    imageStyles: {
      objectFit: "contain" as const,
      objectPosition: "50% 50%",
    },
  },
  {
    id: "cashback",
    titleKey: "cashback",
    descriptionKey: "cashbackDesc",
    image: "/images/vip/cards/cashback.png",
    imagePosition: {
      left: "calc(50% + 0.5px)",
      top: "-64.5px",
      width: "210px",
      height: "148px",
    },
    imageStyles: {
      objectFit: "contain" as const,
      objectPosition: "50% 50%",
    },
  },
  {
    id: "increased-rakeback",
    titleKey: "increasedRakeback",
    descriptionKey: "increasedRakebackDesc",
    image: "/images/vip/cards/increased-rakeback.png",
    imagePosition: {
      left: "calc(50% + 0.5px)",
      top: "-64.5px",
      width: "210px",
      height: "148px",
    },
    imageStyles: {
      objectFit: "contain" as const,
      objectPosition: "50% 50%",
    },
  },
  {
    id: "vip-manager",
    titleKey: "dedicatedVipManager",
    descriptionKey: "dedicatedVipManagerDesc",
    image: "/images/vip/cards/dedicated-vip-manager.png",
    imagePosition: {
      left: "calc(50% + 0.5px)",
      top: "-64.5px",
      width: "210px",
      height: "148px",
    },
    imageStyles: {
      objectFit: "cover" as const,
      objectPosition: "50% 50%",
    },
  },
  {
    id: "wheel-spin",
    titleKey: "wheelSpin",
    descriptionKey: "wheelSpinDesc",
    image: "/images/vip/cards/wheel-spin.png",
    imagePosition: {
      left: "50%",
      top: "-64px",
      width: "210px",
      height: "148px",
    },
    imageStyles: {
      objectFit: "contain" as const,
      objectPosition: "50% 50%",
    },
  },
  {
    id: "random-bonuses",
    titleKey: "randomBonuses",
    descriptionKey: "randomBonusesDesc",
    image: "/images/vip/cards/random-bonuses.png",
    imagePosition: {
      left: "calc(50% + 0.5px)",
      top: "-64.5px",
      width: "210px",
      height: "148px",
    },
    imageStyles: {
      objectFit: "contain" as const,
      objectPosition: "50% 50%",
    },
  },
  {
    id: "weekly-rakeback",
    titleKey: "weeklyRakeback",
    descriptionKey: "weeklyRakebackDesc",
    image: "/images/vip/cards/weekly-rakeback.png",
    imagePosition: {
      left: "calc(50% + 0.5px)",
      top: "-64.5px",
      width: "210px",
      height: "148px",
    },
    imageStyles: {
      objectFit: "contain" as const,
      objectPosition: "50% 50%",
    },
  },
  {
    id: "exclusive-promotions",
    titleKey: "exclusivePromotions",
    descriptionKey: "exclusivePromotionsDesc",
    image: "/images/vip/cards/exclusive-promotions.png",
    imagePosition: {
      left: "calc(50% + 0.5px)",
      top: "-64.5px",
      width: "210px",
      height: "148px",
    },
    imageStyles: {
      objectFit: "contain" as const,
      objectPosition: "50% 50%",
    },
  },
];

export default function VipCards() {
  const { open } = useDialog();
  const t = useTranslations('vipClub');

  const handleOpenModal = (bonusId: string) => {
    const details = BONUS_DETAILS[bonusId];
    const data = vipCardsData.find((card) => card.id === bonusId);

    if (!details || !data) return;

    open(DialogsEnum.VipBonusDialog, {
      title: t(data.titleKey as any),
      imageSrc: data.image,
      sections: details.sections,
    });
  };

  return (
    <div className="flex flex-col gap-24 items-start pb-0 pt-[88px] px-4 md:px-0 relative w-full">
      <div className="flex flex-col md:flex-row gap-[24px] md:gap-x-4 items-center relative shrink-0 w-full flex-wrap">
        {vipCardsData.map((card) => (
          <VipCard
            key={card.id}
            title={t(card.titleKey as any)}
            description={t(card.descriptionKey as any)}
            image={card.image}
            bonusId={card.id}
            onCardClick={handleOpenModal}
            imagePosition={card.imagePosition}
            imageStyles={card.imageStyles}
          />
        ))}
      </div>
    </div>
  );
}
