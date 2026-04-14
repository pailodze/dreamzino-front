import { FC } from 'react';
import { useTranslations } from 'next-intl';

type HeroBadgeSize = 'sm' | 'lg';

interface Props {
    size?: HeroBadgeSize;
}

const sizeStyles = {
    sm: {
        container: 'gap-2 px-[18px] py-[10px] md:py-[15px] md:px-8 md:gap-3 max-w-[169px] md:max-w-[272px] w-full',
        dot: 'w-2 h-2 md:w-3.5 md:h-3.5',
        text: 'text-[12px] leading-[14px] tracking-[1px] md:text-[20px] md:leading-[24px]',
    },
    lg: {
        container: 'gap-3 px-5 py-3',
        dot: 'w-3 h-3',
        text: 'text-[18px] leading-[22px] tracking-[2px] text-[16px]',
    },
};

const HeroBadge: FC<Props> = ({ size = 'lg' }) => {
    const t = useTranslations('cashback');
    const styles = sizeStyles[size];

    return (
        <div
            className={`flex items-center rounded-full ${styles.container} w-fit`}
            style={{
                background: 'rgba(0, 30, 40, 0.6)',
                border: '1.5px solid rgba(14, 204, 104, 0.6)',
                backdropFilter: 'blur(10px)',
            }}
        >
            <span
                className={`bg-[#0ECC68] rounded-full animate-pulse ${styles.dot}`}
                style={{ boxShadow: '0 0 10px #0ECC68' }}
            />
            <span className={`font-gilroy font-bold text-[#0ECC68] uppercase ${styles.text}`}>
                Slots {t('cashback')}
            </span>
        </div>
    );
};

export default HeroBadge;
