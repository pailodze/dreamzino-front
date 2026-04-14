'use client'
import Image from "next/image";
import {FC, useMemo} from "react";
import { useTranslations } from "next-intl";
import dayjs from "dayjs";
import clsx from "clsx";
import Button from "@/shared/components/Button/Button";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {Link} from "@/i18n/navigation";
import {Progress} from "@heroui/progress";

interface Props {
	gameName: string;
	freespinsCount: number;
	gameImageUrl: string;
	gameSlug: string;
	expiresAt?: string;
	remainingCount: number;
	usedFreespinsCount: number;
}

const FreespinsCard: FC<Props> = ({ gameImageUrl, gameName, freespinsCount, gameSlug, expiresAt, remainingCount, usedFreespinsCount }) => {
	const t = useTranslations();
	const isExpired = useMemo(() => {
		return expiresAt ? dayjs(expiresAt).isBefore(dayjs()) : false;
	}, [expiresAt]);

	const isUsed = remainingCount === 0;
	const effectiveIsExpired = isExpired && !isUsed;
	const isDisabled = effectiveIsExpired || isUsed;

	const daysLeft = expiresAt && !isExpired
		? dayjs(expiresAt).diff(dayjs(), 'day')
		: 0;

	const expiresLabel = isUsed
		? t('profile.used')
		: effectiveIsExpired
			? t('profile.expired')
			: `${daysLeft}d ${dayjs(expiresAt).diff(dayjs(), 'hour') % 24}h`;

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
							isDisabled={isDisabled}
						>
							{t('profile.playNow')}
						</Button>
					</div>
					<div className='flex items-center gap-[5px] font-gilroy font-medium text-[10px] leading-[14px]'>
						<span className='text-[#FFFFFF99]'>
							{t('profile.expirationTime')}
						</span>
						<span className={clsx({
							"text-greens": isUsed,
							"text-white": !isUsed && !effectiveIsExpired,
							"text-error": effectiveIsExpired
						})}>{expiresLabel}</span>
					</div>
					<div className='flex items-center gap-[5px] font-gilroy font-medium text-[10px] leading-[14px]'>
						<span className='text-[#FFFFFF99]'>
							{t('profile.remainingFreespins')}
						</span>
						<span className={clsx({
							"text-greens": !effectiveIsExpired,
							"text-error": effectiveIsExpired
						})}>{remainingCount}</span>
					</div>
				</div>
			</div>
			<div className='flex flex-col gap-1'>
				<div className='flex items-center justify-between font-gilroy font-medium text-[14px] leading-[18px]'>
					<span className={clsx({
						"text-greens": !effectiveIsExpired && !isUsed,
						"text-error": effectiveIsExpired,
						"text-white": isUsed
					})}>
						{remainingCount} {t('profile.available')}
					</span>
					<span className='text-white'>
						{usedFreespinsCount} {t('profile.used')}
					</span>
				</div>
				<Progress
					value={(usedFreespinsCount / freespinsCount) * 100}
					classNames={{
						base: "h-[8px]",
						track: "bg-[#FFFFFF1A] rounded-[12px]",
						indicator: clsx("rounded-[12px]", {
							"bg-[#FFFFFF1A]": isUsed || effectiveIsExpired,
							"bg-greens": !isUsed && !effectiveIsExpired
						})
					}}
				/>
			</div>
		</div>
	);
};

export default FreespinsCard;
