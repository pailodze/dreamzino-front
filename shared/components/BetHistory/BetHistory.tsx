"use client";

import Image from "next/image";
import { FC } from "react";
import { IFilterItem } from "@/app/[locale]/(main)/profile/types/interfaces/filter-item.interface";
import { IBetHistory } from "@/shared/types/interfaces/bet-history.interface";
import { formatDate } from "@/shared/helpers/format-date";
import DataTable from "../DataTable/DataTable";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { formatCurrency } from "@/shared/helpers/format-currency";
import { useTranslations } from "next-intl";

dayjs.extend(relativeTime);

interface BetHistoryProps {
	betHistory: IBetHistory[];
	filterItems?: IFilterItem[];
}

const BetHistory: FC<BetHistoryProps> = ({ betHistory, filterItems = [] }) => {
	const t = useTranslations();

	const renderMobileCard = (item: IBetHistory) => {
		const isWin = item.winMultiplier && item.winMultiplier > 1;
		const typeLabel = isWin ? t('betHistory.win') : t('betHistory.bet');
		const amountLabel = `${item.betAmount} ${item.currencyName ?? ""}`;

		return (
			<div className="flex items-center justify-between rounded-[8px] bg-elevation-dark py-2.5 px-2   md:p-3 md:pr-4">
				<div className="flex items-center justify-between gap-3">
					<div className="w-10 h-10 rounded-[8px] flex items-center justify-center bg-[#f85f5d1a]">
						<Image
							src="/images/icons-v3/bet.svg"
							alt={typeLabel}
							width={40}
							height={40}
							className="w-5 h-5 object-contain"
						/>
					</div>
					<div className="flex flex-col gap-1">
						<span className="font-gilroy font-medium text-[14px] leading-[24px] text-white">
							{typeLabel}
						</span>
					</div>
				</div>
				<div className="text-sm font-medium text-[#FFFFFFB2]">{amountLabel}</div>
			</div>
		);
	};

	const renderDesktopRow = (item: IBetHistory) => {
		const isWin = item.winMultiplier && item.winMultiplier > 1;
		const typeLabel = isWin ? t('betHistory.win') : t('betHistory.bet');
		const timeLabel = formatDate(item.createdAt);
		const amountLabel = `${item.betAmount} ${item.currencyName ?? ""}`;

		return (
			<div className="grid grid-cols-3 items-center py-3.5 px-4 rounded-[12px] bg-elevation-dark">
				<div className="flex items-center gap-2.5">
					<div className="w-10 h-10 rounded-[8px] flex items-center justify-center bg-[#f85f5d1a]">
						<Image
							src="/images/icons-v3/bet.svg"
							alt={typeLabel}
							width={20}
							height={20}
							className="w-5 h-5 object-contain"
						/>
					</div>
					<span className="font-gilroy font-semibold text-[14px] leading-[24px] text-white">
						{typeLabel}
					</span>
				</div>

				<div className="font-gilroy font-semibold text-[16px] leading-[20px] text-white">
					{amountLabel}
				</div>

				<div className="font-gilroy font-medium text-[14px] leading-[24px] text-white">
					{dayjs(item.createdAt).fromNow()}
				</div>
			</div>
		);
	};

	return (
		<DataTable
			data={betHistory}
			filterItems={filterItems}
			title={t('betHistory.title')}
			columns={[t('betHistory.type'), t('betHistory.amount'), t('betHistory.date')]}
			gridColumns="grid-cols-3"
			renderDesktopRow={renderDesktopRow}
			renderMobileCard={renderMobileCard}
			getItemKey={(item) => item.createdAt + item.gameName + item.betAmount}
		/>
	);
};

export default BetHistory;

