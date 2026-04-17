import { FC } from "react";
import { getTranslations } from "next-intl/server";
import { gamificationService } from "@/features/gamification/services/gamification";
import SectionHeader from "@/features/home/components/section-header";
import { CrownIcon } from "@/features/home/components/category-tabs/icons";
import GamificationCard from "./GamificationCard";

const GamificationWidget: FC = async () => {
  const t = await getTranslations("home");
  const res = await gamificationService.getItems();
  const items = res.ok && res.data ? res.data.slice(0, 4) : [];

  if (items.length === 0) return null;

  return (
    <section>
      <SectionHeader
        title={t("gamification")}
        icon={<CrownIcon className="w-[18px] h-[18px]" />}
      />
      <div className="relative overflow-hidden rounded-[16px] md:rounded-[22px] border border-[rgba(247,176,71,0.15)] bg-[rgba(12,13,18,0.6)] p-[15px] md:p-[38px]">
        <div className="grid grid-cols-2 md:flex md:flex-row gap-3 md:gap-[18px]">
          {items.map((item) => (
            <GamificationCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GamificationWidget;
