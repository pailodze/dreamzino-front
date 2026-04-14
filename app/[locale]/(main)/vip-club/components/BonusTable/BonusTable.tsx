import { FC } from "react";
import { IVipLevel } from "@/shared/types/interfaces/vip-level.interface";
import { getTranslations } from "next-intl/server";
import { BONUS_TYPES, RANKS, BONUS_AVAILABILITY } from "@/shared/constants/vip-bonuses";
import BonusTableClient from "./BonusTableClient";

interface Props {
  userLevel: IVipLevel;
  isLoggedIn: boolean;
}

const BonusTable: FC<Props> = async (props) => {
  const t = await getTranslations('vipClub');

  // Map rank name to rank index
  const rankMap: Record<string, number> = {
    "BRONZE": 0,
    "SILVER": 1,
    "GOLD": 2,
    "PLATINUM": 3,
    "DIAMOND": 4,
  };
  // Extract rank name from level name, handling variants like "Silver 2" or "VIP Diamond 3"
  const levelName = props?.userLevel?.level?.name || "";
  const levelTokens = levelName.toUpperCase().split(" ").filter(Boolean);
  const matchedRankKey = levelTokens.find((token) => token in rankMap) || "BRONZE";

  return (
    <div className="w-full pl-4 pr-0 md:px-0">
      <h2
        className="text-white font-gilroy font-bold mb-4 text-[24px] leading-[36px] lg:text-[52px] lg:leading-[60px]"
      >
        {t('exclusiveVipBonus')} <span className="text-primary"> {t('vipBonusHighlight')}</span>
      </h2>

      <BonusTableClient
        bonusTypes={BONUS_TYPES}
        ranks={RANKS}
        availabilityMatrix={BONUS_AVAILABILITY}
        activeRankIndex={props?.userLevel?.level?.number ? props?.userLevel?.level?.number - 1 : 0}
        isLoggedIn={props.isLoggedIn}
      />
    </div>
  );
};

export default BonusTable;
