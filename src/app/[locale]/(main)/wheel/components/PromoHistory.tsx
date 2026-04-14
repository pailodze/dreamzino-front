"use client";

import { userService } from "@/shared/services/user.service";
import { DateFilterEnum } from "@/shared/types/enums/date-filter.enum";
import LoadingAnimation from "@/shared/components/LoadingAnimation";
import NothingHere from "@/shared/components/NothingHere/NothingHere";
import clsx from "clsx";
import dayjs from "dayjs";
import Image from "next/image";
import { useState } from "react";
import useSWR from "swr";
import Button from "@/shared/components/Button/Button";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import {Link} from "@/i18n/navigation";
import Select from "@/app/[locale]/(main)/profile/components/Select/Select";
import { useTranslations } from "next-intl";

type Props = {
	className?: string;
};

export const FREESPIN_HISTORY_SWR_KEY = "spinner/freespin-history";

export default function PromoHistory({ className }: Props) {
	const t = useTranslations('wheel');
	const [filters, setFilters] = useState<Record<string, string>>({
		dateFilter: DateFilterEnum.PAST_24_HOURS
	});
	const dateFilter = filters.dateFilter as DateFilterEnum;

	const DATE_FILTER_OPTIONS = [
		{ label: t('past24Hours'), value: DateFilterEnum.PAST_24_HOURS },
		{ label: t('past7Days'), value: DateFilterEnum.PAST_7_DAYS },
		{ label: t('past30Days'), value: DateFilterEnum.PAST_30_DAYS },
	];

	const { data: response, isLoading: loading } = useSWR(
		[FREESPIN_HISTORY_SWR_KEY, dateFilter],
		() => userService.getWheelFreespinHistory({ dateFilter }),
	);

	const data = response?.ok ? response.data : [];

	return (
		<div className={clsx("w-full h-full flex flex-col gap-[16px]", className)}>
			<div className="flex items-center justify-between gap-2">
				<div className="font-gilroy font-extrabold text-[14px] md:text-[16px] leading-[18px] md:leading-[20px]">
					{t('history')}
				</div>
				<div className="min-w-[120px] max-w-[180px]">
					<Select
						label=""
						queryParamName="dateFilter"
						selectItems={DATE_FILTER_OPTIONS}
						shouldReflectChangesInQueryParams={false}
						filters={filters}
						setFilters={setFilters}
						triggerClassName="md:bg-elevation"
					/>
				</div>
			</div>
			<div className="w-full bg-elevation-dark rounded-[8px] md:bg-elevation overflow-hidden">
				{loading ? (
					<div className="flex items-center justify-center h-full min-h-[300px]">
						<LoadingAnimation width={200} height={200} loop />
					</div>
				) : data.length === 0 ? (
					<div className="flex items-center justify-center h-full min-h-[300px]">
						<NothingHere />
					</div>
				) : (
					<div className="max-h-[300px] overflow-y-auto">
						<table className="min-w-full border-collapse text-left">
							<thead className=" text-white/70 uppercase tracking-wide">
								<tr className="text-[11px] md:text-[12px]">
									<th className="px-3 md:px-5 py-3 font-medium">{t('amount')}</th>
									<th className="px-3 md:px-5 py-3 text-center font-medium">{t('expires')}</th>
									<th className="px-3 md:px-5 py-3 text-right font-medium">{t('actions')}</th>
								</tr>
							</thead>
							<tbody className="text-[12px] md:text-[14px]">
								{data.map((item) => {
									const isExpired =
										!item.expiresAt || dayjs(item.expiresAt).isBefore(dayjs());
									const remainingCount = item.quantity - item.usedCount;
									const isUsed = remainingCount === 0;
									const isDisabled = isExpired || isUsed;

									const expiresLabel =
										item.expiresAt && !isExpired
											? dayjs(item.expiresAt).format("DD MMM YYYY")
											: t('expired');

									const renderStatus = () => {
										if (isUsed) {
											return <span className="text-[16px] font-medium text-text-secondary">{t('used')}</span>;
										}
										if (isExpired) {
											return <span className="text-[16px] font-medium text-error">{t('expired')}</span>;
										}
										return (
											<span className="text-[16px] font-medium text-[#0ECC68]">
												{remainingCount}
											</span>
										);
									};

									return (
										<tr key={item.id} className="border-t border-white/5">
											<td className="px-3 md:px-5 py-4 align-middle">
												<div className="flex items-center gap-3">
													<div className="relative h-12 w-12 rounded-[14px] overflow-hidden">
														<Image
															src={item.gameImage || "/images/promotions/freespin-badge.png"}
															alt={item.gameName || "Freespins reward"}
															fill
															sizes="48px"
															className="object-cover"
														/>
													</div>
													<div className="flex flex-col">
														{!isExpired && !isUsed && (
															<span className="text-[11px] text-[#FFFFFF99]">{t('quantity')}</span>
														)}
														{renderStatus()}
													</div>
												</div>
											</td>
											<td className="px-3 md:px-5 py-4 text-center align-middle font-semibold text-[13px] md:text-[14px]">
												{expiresLabel}
											</td>
											<td className="px-3 md:px-5 py-4 text-right align-middle">
												<Button
													type="button"
													variant={ButtonVariantEnum.Primary}
													size={ButtonSizeEnum.Small}
													isDisabled={isDisabled}
													as={Link}
													href={`/game/${item.gameSlug}`}
													className="min-w-[72px]"
												>
													{t('play')}
												</Button>
											</td>
										</tr>
									);
								})}
							</tbody>
						</table>
					</div>
				)}
			</div>
		</div>
	);
}