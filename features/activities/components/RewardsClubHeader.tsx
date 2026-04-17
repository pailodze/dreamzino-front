"use client";

import { FC } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import CrownIcon from "@/components/ui/icons/CrownIcon";


interface Props {
  balance: number;
}

const RewardsClubHeader: FC<Props> = ({ balance }) => {
  const router = useRouter();
  const t = useTranslations("activities");

  return (
  <div className="flex w-full items-center justify-between px-3 md:px-0">
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => router.back()}
        className="flex-shrink-0"
        aria-label="Go back"
      >
        <span className="flex items-center md:hidden">
          <svg width="8" height="16" viewBox="0 0 5 9" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.5 0.5L0.5 4.5L4.5 8.5" stroke="#C6D0FF" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
        <span className="hidden md:block">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="24" height="24" rx="12" fill="#1F2432"/>
            <path d="M9 12.0045C9 11.909 9.016 11.8194 9.04799 11.7358C9.07948 11.6521 9.13331 11.5745 9.20949 11.5028L12.7328 8.18819C12.8724 8.0568 13.0471 7.99421 13.2569 8.00042C13.4661 8.00615 13.6406 8.07472 13.7802 8.20611C13.9199 8.3375 13.9897 8.50472 13.9897 8.70778C13.9897 8.91084 13.9199 9.07807 13.7802 9.20946L10.8092 12.0045L13.7993 14.8175C13.9389 14.9489 14.0057 15.1132 13.9996 15.3106C13.993 15.5074 13.9199 15.6715 13.7802 15.8029C13.6406 15.9343 13.4628 16 13.247 16C13.0311 16 12.8534 15.9343 12.7137 15.8029L9.20949 12.5062C9.13331 12.4345 9.07948 12.3569 9.04799 12.2733C9.016 12.1897 9 12.1001 9 12.0045Z" fill="#C6D0FF" fillOpacity="0.5"/>
          </svg>
        </span>
      </button>
      <h1 className="font-alexandria text-[18px] font-semibold leading-[1.5em] text-white md:text-[22px] md:font-bold md:leading-[1.36em]">
        {t("rewardsClub")}
      </h1>
    </div>

    {/* Desktop balance pill */}
    <div className="hidden items-center gap-7 rounded-full border border-secondary-stroke bg-card px-3 py-2 md:flex">
      <div className="flex items-center gap-1">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 0C3.13895 0 0 3.13895 0 7C0 10.8611 3.13895 14 7 14C10.8611 14 14 10.8611 14 7C14 3.13895 10.8611 0 7 0ZM8.28211 9.81474C8.13474 10.1832 7.79579 10.8168 7.11789 11.1853C6.70526 11.4063 6.41053 11.3916 6.33684 11.3916C6.24842 11.3916 5.65895 11.3621 5.40842 10.8905C5.27579 10.64 5.30526 10.4042 5.33474 10.2863L6.44 6.21895H5.88C5.80632 6.21895 5.74737 6.16 5.73263 6.10105L5.70316 5.86526C5.68842 5.79158 5.74737 5.71789 5.82105 5.70316L8.10526 5.32C8.20842 5.30526 8.29684 5.39368 8.26737 5.49684L7.05895 9.99158C7 10.1979 7.25053 10.3453 7.41263 10.1979C7.63368 9.99158 7.78105 9.77053 7.86947 9.59368C7.91368 9.52 8.0021 9.49053 8.07579 9.53474C8.13474 9.56421 8.17895 9.60842 8.2379 9.63789C8.28211 9.68211 8.29684 9.75579 8.28211 9.81474ZM7.70737 4.55368C7.16211 4.55368 6.72 4.11158 6.72 3.56632C6.72 3.02105 7.16211 2.57895 7.70737 2.57895C8.25263 2.57895 8.69474 3.02105 8.69474 3.56632C8.69474 4.11158 8.25263 4.55368 7.70737 4.55368Z" fill="#C6D0FF" fillOpacity="0.5"/>
        </svg>
        <span className="font-montserrat font-semibold text-[12.8px] leading-[1.4em] text-secondary">
          {t("balance")}
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <CrownIcon size={14} />
        <span className="font-montserrat font-semibold text-[14px] leading-[1.5em] text-white">
          {balance}
        </span>
      </div>
    </div>

    {/* Mobile balance pill */}
    <div className="flex h-[30px] items-center gap-3 rounded-full bg-card-mid px-2 py-1.5 md:hidden">
      <div className="flex items-center gap-1">
        <CrownIcon size={14} />
        <span className="font-montserrat text-[12.8px] font-semibold leading-[1.4em] text-white">
          {balance}
        </span>
      </div>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 0C3.13895 0 0 3.13895 0 7C0 10.8611 3.13895 14 7 14C10.8611 14 14 10.8611 14 7C14 3.13895 10.8611 0 7 0ZM8.28211 9.81474C8.13474 10.1832 7.79579 10.8168 7.11789 11.1853C6.70526 11.4063 6.41053 11.3916 6.33684 11.3916C6.24842 11.3916 5.65895 11.3621 5.40842 10.8905C5.27579 10.64 5.30526 10.4042 5.33474 10.2863L6.44 6.21895H5.88C5.80632 6.21895 5.74737 6.16 5.73263 6.10105L5.70316 5.86526C5.68842 5.79158 5.74737 5.71789 5.82105 5.70316L8.10526 5.32C8.20842 5.30526 8.29684 5.39368 8.26737 5.49684L7.05895 9.99158C7 10.1979 7.25053 10.3453 7.41263 10.1979C7.63368 9.99158 7.78105 9.77053 7.86947 9.59368C7.91368 9.52 8.0021 9.49053 8.07579 9.53474C8.13474 9.56421 8.17895 9.60842 8.2379 9.63789C8.28211 9.68211 8.29684 9.75579 8.28211 9.81474ZM7.70737 4.55368C7.16211 4.55368 6.72 4.11158 6.72 3.56632C6.72 3.02105 7.16211 2.57895 7.70737 2.57895C8.25263 2.57895 8.69474 3.02105 8.69474 3.56632C8.69474 4.11158 8.25263 4.55368 7.70737 4.55368Z" fill="#C6D0FF" fillOpacity="0.5"/>
      </svg>
    </div>
  </div>
  );
};

export default RewardsClubHeader;
