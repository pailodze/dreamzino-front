import { FC } from "react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { gamificationService } from "@/features/gamification/services/gamification";
import SectionHeader from "@/features/home/components/section-header";
import GamificationCard from "./GamificationCard";

const CrownImage = () => (
  <Image
    src="/images/gamification/crown-icon.png"
    alt=""
    width={18}
    height={18}
    className="object-contain"
  />
);

const ViewAllPill: FC<{ label: string }> = ({ label }) => (
  <Link
    href="/rewards"
    className="md:hidden flex items-center justify-center h-[30px] px-[10px] rounded-[20px] bg-[#1f2432] font-montserrat font-semibold text-[10px] leading-[16px] text-[rgba(255,255,255,0.87)] whitespace-nowrap"
  >
    {label}
  </Link>
);

const GamificationWidget: FC = async () => {
  const t = await getTranslations("home");
  const res = await gamificationService.getItems();
  const items = res.ok && res.data ? res.data.slice(0, 4) : [];

  if (items.length === 0) return null;

  return (
    <section>
      <SectionHeader
        title={t("gamification")}
        icon={<CrownImage />}
        rightSlot={<ViewAllPill label={t("viewAll")} />}
      />
      <div className="relative overflow-hidden rounded-[16px] md:rounded-[22px] border border-[rgba(247,176,71,0.15)] p-[15px] md:p-[38px]">
        <Image
          src="/images/gamification/bg.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover pointer-events-none -z-10"
        />
        <div className="grid grid-cols-2 md:flex md:flex-row md:h-[138px] gap-[12px] md:gap-[18px] w-full">
          {items.map((item) => (
            <GamificationCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GamificationWidget;
