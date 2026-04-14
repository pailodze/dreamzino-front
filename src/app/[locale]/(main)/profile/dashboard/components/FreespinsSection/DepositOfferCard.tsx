'use client'
import Image from "next/image";
import {FC} from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button/Button";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {Link} from "@/i18n/navigation";
import {Progress} from "@heroui/progress";

interface Props {
	gameName: string;
	gameImageUrl: string;
	gameSlug: string;
	wagerMultiplier: number;
	depositAmountInUsd: number;
	currentWageredInUsd: number;
	targetWagerInUsd: number;
	wageringLeftInUsd: number;
	wagerPercentage: number;
}

const formatUsd = (value: number) =>
	`$${value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

const DepositOfferCard: FC<Props> = ({ gameImageUrl, gameName, gameSlug, wagerMultiplier, depositAmountInUsd, currentWageredInUsd, targetWagerInUsd, wageringLeftInUsd, wagerPercentage }) => {
	const t = useTranslations();

	return (
		<div className='p-4 bg-elevation-dark rounded-[12px] flex flex-col gap-3'>
			<div className='flex gap-2 justify-between flex-1'>
				<div className="relative w-[70px] h-[70px] rounded-[8px]  overflow-hidden flex-shrink-0">
					<Image
						src={gameImageUrl}
						alt={gameName}
						fill
						className="object-cover"
					/>
				</div>
				<div className='flex flex-col gap-1 w-full'>
					<div className='flex items-start justify-between gap-2'>
						<h4 className='font-gilroy font-semibold text-[14px] leading-[18px] text-white'>
							{gameName}
						</h4>
						<Button
							variant={ButtonVariantEnum.Primary}
							size={ButtonSizeEnum.Small}
							as={Link}
							href={`/game/${gameSlug}`}
							isDisabled
						>
							{t('profile.playNow')}
						</Button>
					</div>
					<div className='flex items-center gap-[5px] font-gilroy font-medium text-[10px] leading-[14px]'>
						<span className='text-[#FFFFFF99]'>
							{t('profile.wagerRequirement')}
						</span>
						<span className='text-white'>{wagerMultiplier}x</span>
					</div>
					<div className='flex items-center gap-[5px] font-gilroy font-medium text-[10px] leading-[14px]'>
						<span className='text-[#FFFFFF99]'>
							{t('profile.todaysDeposit')}
						</span>
						<span className='text-white'>{formatUsd(targetWagerInUsd)}</span>
					</div>
				</div>
			</div>
			<div className='flex flex-col gap-1'>
				<div className='flex items-center justify-between font-gilroy font-medium text-[14px] leading-[18px]'>
					<span className='text-white'>
						{t('profile.progress')} <span className={currentWageredInUsd > 0 ? 'text-[#F5C518]' : 'text-white'}>{formatUsd(currentWageredInUsd)}</span>
					</span>
					<span className='text-white'>
						{t('profile.goal')} <span className='text-[#F5C518]'>{formatUsd(targetWagerInUsd)}</span>
					</span>
				</div>
				<Progress
					value={Math.min(wagerPercentage, 100)}
					classNames={{
						base: "h-[8px]",
						track: "bg-[#FFFFFF1A] rounded-[12px]",
						indicator: "rounded-[12px] bg-[#F5C518]"
					}}
				/>
				<div className='font-gilroy font-semibold text-[12px] leading-[15px] text-[#FFFFFF99]'>
					{t.rich('profile.wagerToReceiveFreespins', {
						amount: formatUsd(wageringLeftInUsd),
						highlight: (chunks) => <span className='text-primary'>{chunks}</span>
					})}
				</div>
			</div>
		</div>
	);
};

export default DepositOfferCard;
