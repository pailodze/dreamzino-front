import { FC } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { IGamificationItem } from "../../types";

interface Props {
  item: IGamificationItem;
}

const GamificationCard: FC<Props> = ({ item }) => (
  <Link
    href={item.href}
    className="gamification-card group relative flex flex-col items-center justify-center aspect-square md:aspect-auto md:flex-[1_0_0] md:min-w-[1px] md:flex-row md:items-center md:justify-between overflow-hidden rounded-[12px] md:rounded-[16px] backdrop-blur-[2.5px] bg-[rgba(21,24,34,0.5)] p-[12px] md:p-[18px] transition-colors hover:bg-[rgba(21,24,34,0.7)]"
  >
    {/* Mobile: icon centered on top, Desktop: hidden (icon on right instead) */}
    <div className="flex flex-col items-center gap-1 md:hidden">
      <div className="relative w-[80px] h-[80px]">
        <Image
          src={item.icon}
          alt={item.title}
          fill
          sizes="80px"
          className="object-contain drop-shadow-[0_2px_12px_rgba(9,227,223,0.25)]"
        />
      </div>
      <span className="font-montserrat font-semibold text-[14px] leading-[21px] text-white text-center text-shadow-sm">
        {item.title}
      </span>
    </div>

    {/* Desktop: title + button on left, icon on right */}
    <div className="hidden md:flex md:flex-col md:justify-between md:h-full md:flex-1 md:min-w-0 md:overflow-hidden">
      <p className="font-alexandria font-semibold text-[18px] leading-[27px] text-white text-shadow-sm line-clamp-2">
        {item.title}
      </p>
      <span className="inline-flex items-center justify-center w-fit shrink-0 whitespace-nowrap px-4 py-2 rounded-full backdrop-blur-[4.7px] bg-[rgba(255,255,255,0.36)] border border-[rgba(198,208,255,0.1)] shadow-sm font-montserrat font-semibold text-[14px] leading-[21px] text-white text-shadow-sm">
        {item.buttonText}
      </span>
    </div>
    <div className="hidden md:block relative w-[100px] h-[100px] shrink-0">
      <Image
        src={item.icon}
        alt=""
        fill
        sizes="100px"
        className="object-contain drop-shadow-[0_2px_12px_rgba(9,227,223,0.25)]"
      />
    </div>
  </Link>
);

export default GamificationCard;
