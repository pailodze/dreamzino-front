import { useTranslations } from 'next-intl';
import HeroBg from '../HeroBg/HeroBg';
import FallingCoins from '../FallingCoins/FallingCoins';
import HeroBadge from '../HeroBadge/HeroBadge';
import Tiers from '../Tiers/Tiers';
import InfoBox from '../InfoBox/InfoBox';
import StartPlayingNowButton
    from "@/app/[locale]/(main)/cashback/components/HeroSection/components/StartPlayingNowButton/StartPlayingNowButton";

const HeroSection = () => {
    const t = useTranslations('cashback');

    return (
        <section
            className="relative rounded-[16px] overflow-hidden flex flex-col items-center justify-center p-8 w-full">
            <HeroBg/>
            <FallingCoins/>
            <div className="z-20 text-center w-full flex flex-col items-center gap-6">
                <HeroBadge />
                <div className='flex flex-col gap-1 md:gap-2'>
                    <h1 className="font-gilroy font-bold text-[24px] leading-[32px] md:text-[36px] md:leading-[40px] text-white uppercase tracking-[2px]">
                        {t('title')}
                    </h1>
                    <p className="font-gilroy font-bold text-[14px] leading-[18px] md:text-[16px] md:leading-[20px]  text-[#FFFFFFCC]">
                        {t('subtitle')}
                    </p>
                </div>
                <Tiers/>
                <InfoBox/>
                <StartPlayingNowButton />
            </div>
        </section>
    );
};

export default HeroSection;