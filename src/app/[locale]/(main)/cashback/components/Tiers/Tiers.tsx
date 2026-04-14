import { FC } from 'react';
import { useTranslations } from 'next-intl';
import TierCard from '../TierCard/TierCard';
import BronzeTierIcon from '@/shared/components/Icons/BronzeTierIcon';
import SilverTierIcon from '@/shared/components/Icons/SilverTierIcon';
import GoldTierIcon from '@/shared/components/Icons/GoldTierIcon';

type TiersSize = 'sm' | 'lg';
type TierIconType = 'bronze' | 'silver' | 'gold';

interface Props {
    size?: TiersSize;
}

const ICON_CLASSES = {
    sm: 'w-[22px] h-[22px]',
    lg: 'w-[26px] h-[26px] md:w-8 md:h-8',
};

const CONTAINER_CLASSES = {
    sm: 'gap-2.5 md:max-w-[540px]',
    lg: 'gap-2.5 md:gap-5 md:max-w-[580px]',
};

const getTierIcons = (size: TiersSize): Record<TierIconType, React.ReactNode> => ({
    bronze: <BronzeTierIcon className={ICON_CLASSES[size]} />,
    silver: <SilverTierIcon className={ICON_CLASSES[size]} />,
    gold: <GoldTierIcon className={ICON_CLASSES[size]} />,
});

const TIER_DATA = [
    {
        key: 'bronze' as TierIconType,
        percent: '10%',
        range: '$100 - $20K',
        colors: {
            main: '#E8A050',
            border: 'rgba(205, 127, 50, 0.7)',
            shadow: 'rgba(205, 127, 50, 0.25)',
            background: 'linear-gradient(142.95deg, rgba(205, 127, 50, 0.35) 0%, rgba(139, 90, 43, 0.25) 100%)',
        },
    },
    {
        key: 'silver' as TierIconType,
        percent: '15%',
        range: '$20K - $50K',
        colors: {
            main: '#D0D0D0',
            border: 'rgba(192, 192, 192, 0.6)',
            shadow: 'rgba(192, 192, 192, 0.2)',
            background: 'linear-gradient(142.95deg, rgba(192, 192, 192, 0.3) 0%, rgba(128, 128, 128, 0.2) 100%)',
        },
    },
    {
        key: 'gold' as TierIconType,
        percent: '20%',
        range: '$50K+',
        colors: {
            main: '#FBCE04',
            border: 'rgba(251, 206, 4, 0.7)',
            shadow: 'rgba(251, 206, 4, 0.3)',
            background: 'linear-gradient(142.95deg, rgba(251, 206, 4, 0.35) 0%, rgba(180, 150, 0, 0.25) 100%)',
        },
    },
];

const Tiers: FC<Props> = ({ size = 'lg' }) => {
    const t = useTranslations('cashback');
    const tierIcons = getTierIcons(size);

    return (
        <div className={`flex items-center justify-center w-full h-full ${CONTAINER_CLASSES[size]}`}>
            {TIER_DATA.map((tier) => (
                <TierCard
                    key={tier.key}
                    icon={tierIcons[tier.key]}
                    label={t(tier.key)}
                    percent={tier.percent}
                    range={tier.range}
                    colors={tier.colors}
                    size={size}
                />
            ))}
        </div>
    );
};

export default Tiers;
