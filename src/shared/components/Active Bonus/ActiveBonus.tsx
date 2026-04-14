"use client";

import { FC } from "react";
import { useTranslations } from "next-intl";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { IActiveBonus } from "@/shared/types/interfaces/active-bonus.interface";

interface ActiveBonusProps {
	bonus: IActiveBonus | null;
}

const ActiveBonus: FC<ActiveBonusProps> = ({ bonus }) => {
	const t = useTranslations();
	if (!bonus) {
		return (
			<Card className="rounded-[24px] bg-[#111111] text-white  border-0 p-6 text-center text-sm text-white/70">
				{t('profile.noActiveBonus')}
			</Card>
		);
	}

	const progress = 50;
	const step = 2;

	return (
		<Card className="relative rounded-[24px] bg-[#ffffff14] text-white backdrop-blur-[16px]  border-0">
			<CardHeader className="flex items-center justify-between pb-1">
				<h2 className="text-base font-semibold">{bonus.title}</h2>
			</CardHeader>
			<span className="absolute top-0 right-0 bg-[#FDD835] px-3 py-1 text-xs font-semibold text-black rounded-bl-[12px]">
				{t('profile.activeBonus')}
			</span>
			<CardBody className="flex flex-col gap-4 pt-1">
				<p className="text-2xl font-extrabold mt-[-8px] text-[#FDD835] leading-snug">
					{bonus.amountInUsd.toFixed(2)} USD
				</p>
				<p className="text-xs mt-[-17px] text-white/70">
					{t('profile.wageringOn', { multiplier: bonus.wagerMultiplier, currency: bonus.cryptoCurrencyName })}
				</p>

				<div className="mt-0 flex justify-between gap-1 text-xs">
					<div className="flex flex-col gap-1">
						<div className="flex items-center gap-1 text-white/70">
							<span className="h-2 w-2 rounded-full bg-[#FDD835]" />
							<span>{t('profile.minDeposit')}</span>
						</div>
						<p className="text-sm font-semibold">10USD</p>
					</div>
					<div className="flex flex-col gap-1">
						<div className="flex items-center gap-1 text-white/70">
							<span className="h-2 w-2 rounded-full bg-[#FDD835]" />
							<span>{t('profile.wagering')}</span>
						</div>
						<p className="text-sm font-semibold">10X</p>
					</div>
					<div className="flex flex-col gap-1">
						<div className="flex items-center gap-2 text-white/70">
							<span className="h-2 w-2 rounded-full bg-[#FDD835]" />
							<span>{t('profile.upTo')}</span>
						</div>
						<p className="text-sm font-semibold">$1,500</p>
					</div>
					<div className="flex flex-col gap-1">
						<div className="flex items-center gap-2 text-white/70">
							<span className="h-2 w-2 rounded-full bg-[#FDD835]" />
							<span>{t('profile.maxWin')}</span>
						</div>
						<p className="text-sm font-semibold">200X</p>
					</div>
				</div>

				<div className="mt-3 pl-[8px] pr-[8px] flex flex-col gap-3">
					<div className="flex justify-between text-xs font-semibold">
						<span className={step >= 1 ? "text-white" : "text-white/60"}>{t('profile.activation')}</span>
						<span className={step >= 2 ? "text-white" : "text-white/60"}>{t('profile.deposit')}</span>
						<span className={step >= 3 ? "text-white" : "text-white/60"}>{t('profile.wager')}</span>
					</div>
					<div className="relative mt-1 h-2 w-full">
						<div className="absolute inset-0 rounded-full bg-[#222222]" />
						<div
							className="absolute inset-y-0 left-0 rounded-full bg-[#00C853]"
							style={{ width: `${progress}%` }}
						/>
						{[0, 50, 100].map((position, index) => {
							const circleStep = index + 1;
							const isCompleted = step > circleStep;
							const isActive = step === circleStep;
							const fillColor = isCompleted || isActive ? "#00C853" : "#2C2C2C";
							const borderColor = isCompleted || isActive ? "#FFFFFF" : "#ffffff66";

							return (
								<div
									key={position}
									className="absolute -top-[4px] h-[15px] w-[15px] rounded-full border-2"
									style={{
										left: `${position}%`,
										transform: "translateX(-50%)",
										backgroundColor: fillColor,
										borderColor,
									}}
								/>
							);
						})}
					</div>
				</div>
			</CardBody>
		</Card>
	);
};

export default ActiveBonus;
