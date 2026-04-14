'use client';

import Image from "next/image";
import { FC } from "react";
import { useTranslations } from "next-intl";
import { Input as HeroInput } from "@heroui/input";
import { Button } from "@heroui/button";

const PromoCodeCard: FC = () => {
	const t = useTranslations();
	return (
		<div className="relative overflow-hidden rounded-[16px]">
			<div className="absolute inset-0">
				<Image
					src="/images/background-promocode.png"
					alt="Promo code background"
					fill
					sizes="(max-width: 768px) 100vw, 75vw"
					className="object-cover"
					priority
				/>
			</div>

			<div className="relative z-10 flex flex-col gap-1 p-5 text-white">
				<div className="flex flex-col ">
					<div className="flex items-center justify-center gap-3">
						<Image
							src="/images/Promocode.png"
							alt="Promo code tag"
							width={175}
							height={110}
							priority
						/>
					</div>
					<div className="flex flex-col text-left">
						<span className="font-gilroy font-semibold text-[16px] leading-[22px]">
							{t('profile.enterPromoCode')}
						</span>
					</div>
				</div>

				<HeroInput
					type="text"
					variant="flat"
					placeholder={t('profile.enterPromoCodePlaceholder')}
					classNames={{
						base: "w-full",
						mainWrapper: "w-full",
						inputWrapper:
							"rounded-[8px] bg-[#00051459] px-3 py-[10px] min-h-[44px] transition-colors duration-200 data-[hover=true]:bg-[#00051459] data-[focus=true]:bg-white/10 !outline-none !ring-0 !shadow-none",
						input: "font-gilroy text-[12px] leading-[20px] text-white placeholder:text-white/80 !outline-none !ring-0",
						innerWrapper: "bg-transparent",
					}}
					endContent={
						<Button
							isIconOnly
							variant="light"
							className="h-[24px] w-[24px] rounded-[8px]  text-white"
							aria-label="Copy promo code"
						>
							<Image
								src="/images/copy.png"
								alt=""
								width={20}
								height={20}
								className="object-contain"
							/>
						</Button>
					}
				/>
			</div>
		</div>
	);
};

export default PromoCodeCard;
