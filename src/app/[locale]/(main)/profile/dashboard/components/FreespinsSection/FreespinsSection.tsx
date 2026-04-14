'use client'
import { FC } from "react";
import { useTranslations } from "next-intl";
import FreespinsCard from "./FreespinsCard";
import DepositOfferCard from "./DepositOfferCard";
import { IUserFreespin } from "@/shared/types/interfaces/user-freespin.interface";
import { IUserDepositOffer } from "@/shared/types/interfaces/user-deposit-offer.interface";
import NothingHere from "@/shared/components/NothingHere/NothingHere";

interface Props {
	userFreespins: IUserFreespin[];
	depositOffers: IUserDepositOffer[];
}

const FreespinsSection: FC<Props> = ({ userFreespins, depositOffers }) => {
	const t = useTranslations();

	const activeDepositOffers = depositOffers.filter(
		(offer) => offer.wagerStatus === 'ACTIVE'
	);

	const hasItems = userFreespins.length > 0 || activeDepositOffers.length > 0;

	return (
		<div className="rounded-[16px] bg-elevation p-5  flex flex-col gap-4">
			<div className="flex items-center justify-between">
				<span className="font-gilroy font-bold text-[18px] leading-[22px] text-white">
					{t('profile.freespins')}
				</span>
			</div>
			{hasItems ? (
				<div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-3 md:overflow-x-auto pb-1 scrollbar-hide">
					{activeDepositOffers.map((offer) => (
						<DepositOfferCard
							key={`deposit-${offer.id}`}
							gameName={offer.gameName ?? ''}
							gameImageUrl={offer.gameImageUrl ?? ''}
							gameSlug={offer.gameSlug ?? ''}
							wagerMultiplier={offer.wagerMultiplier ?? 0}
							depositAmountInUsd={offer.depositAmountInUsd ?? 0}
							currentWageredInUsd={offer.currentWageredInUsd ?? 0}
							targetWagerInUsd={offer.targetWagerInUsd ?? 0}
							wageringLeftInUsd={offer.wageringLeftInUsd ?? 0}
							wagerPercentage={offer.wagerPercentage ?? 0}
						/>
					))}
					{userFreespins.map((freespin) => (
						<FreespinsCard
							gameSlug={freespin.game.slug}
							gameName={freespin.game.name}
							gameImageUrl={freespin.game.image}
							freespinsCount={freespin.quantity}
							usedFreespinsCount={freespin.usedCount}
							remainingCount={freespin.remainingCount}
							expiresAt={freespin.expiresAt}
							key={freespin.id}
						/>
					))}
				</div>
			) : (
				<div className="flex items-center justify-center py-8">
					<NothingHere />
				</div>
			)}
		</div>
	);
};

export default FreespinsSection;
