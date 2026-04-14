import { useTranslations } from 'next-intl';
import HeroBg from './HeroBg/HeroBg';

const HeroSection = () => {
    const t = useTranslations('instant50');

    return (
        <section className="relative flex flex-col items-center p-8 gap-[10px] w-full rounded-[16px] overflow-hidden">
            <HeroBg />

            <div className="relative z-20 text-center w-full flex flex-col items-center gap-4">
                <div className="flex flex-col items-center gap-1">
                    <h1 className="font-gilroy font-black text-[32px] leading-[38px] md:text-[56px] md:leading-[62px] text-primary uppercase tracking-[3px] drop-shadow-[0_0_24px_rgba(251,206,4,0.5)]">
                        {t('title')}
                    </h1>
                    <span className="font-gilroy font-bold text-[18px] md:text-[22px] tracking-[4px] uppercase text-white">
                        WAGER-FREE
                    </span>
                </div>

                <p className="font-inter text-[13px] leading-[20px] md:text-[15px] md:leading-[24px] text-[#FFFFFFCC] max-w-[600px]">
                    {t('heroDescription')}
                </p>

                <div className="flex items-center gap-2 text-[12px] md:text-[13px] font-bold">
                    <span className="text-primary">{t('limitedOffer')}</span>
                </div>

            </div>
        </section>
    );
};

export default HeroSection;
