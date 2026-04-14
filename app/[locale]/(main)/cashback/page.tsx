import { useTranslations } from 'next-intl';
import HowToGetStarted from '@/features/cashback/components/HowToGetStarted';
import ExampleCalculation from '@/features/cashback/components/ExampleCalculation';
import HeroSection from '@/features/cashback/components/hero-section/HeroSection';
import CashbackRules from '@/features/cashback/components/CashbackRules';

const CashbackPage = () => {
    const t = useTranslations('cashback');

    const cashbackSteps = [
        {
            title: t('step1Title'),
            description: t('step1Description'),
        },
        {
            title: t('step2Title'),
            description: t('step2Description'),
        },
        {
            title: t('step3Title'),
            description: t('step3Description'),
        },
    ];

    return (
        <div className="flex items-center justify-center px-4 md:px-8 lg:px-16 md:pt-[36px]">
            <div className="max-w-content flex flex-col items-center justify-center w-full">
                <HeroSection />
                <div className="max-w-[1080px] w-full flex flex-col gap-12 md:gap-11 justify-center mt-12">
                    <HowToGetStarted steps={cashbackSteps} />
                    <ExampleCalculation />
                    <CashbackRules />
                </div>
            </div>
        </div>
    );
};

export default CashbackPage;
