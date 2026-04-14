import { FC } from 'react';
import { useTranslations } from 'next-intl';
import InfoItem from './InfoItem/InfoItem';

type InfoBoxSize = 'sm' | 'lg';

interface Props {
    size?: InfoBoxSize;
}

const sizeStyles = {
    sm: {
        container: 'py-[11px] px-6 gap-1',
        divider: 'h-[24px]',
    },
    lg: {
        container: 'p-4 gap-1 backdrop-blur-[10px]',
        divider: 'h-[32px]',
    },
};

const InfoBox: FC<Props> = ({ size = 'lg' }) => {
    const t = useTranslations('cashback');
    const styles = sizeStyles[size];

    const infoItems = [
        { label: t('min'), value: '$10' },
        { label: t('max'), value: '$30,000' },
        { label: t('daily'), value: '00:00-23:59 UTC' },
    ];

    return (
        <div className={`flex items-center justify-between border-1 border-[#FFFFFF1A] bg-[#00000080] w-full md:max-w-[580px] rounded-[12px] ${styles.container}`}>
            {infoItems.map((item, index) => (
                <div key={item.label} className="contents">
                    {index > 0 && <div className={`w-[1px] bg-[#FFFFFF26] ${styles.divider}`} />}
                    <InfoItem label={item.label} value={item.value} size={size} />
                </div>
            ))}
        </div>
    );
};

export default InfoBox;
