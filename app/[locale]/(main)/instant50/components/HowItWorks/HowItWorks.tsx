import { useTranslations } from 'next-intl';

const HowItWorks = () => {
    const t = useTranslations('instant50');

    const steps = [
        { title: t('howItWorks.step1Title'), description: t('howItWorks.step1Description') },
        { title: t('howItWorks.step2Title'), description: t('howItWorks.step2Description') },
        { title: t('howItWorks.step3Title'), description: t('howItWorks.step3Description') },
        { title: t('howItWorks.step4Title'), description: t('howItWorks.step4Description') },
    ];

    return (
        <section className="flex flex-col gap-5">
            <h2 className="font-gilroy font-bold text-[18px] leading-[27px] md:text-[28px] md:leading-[32px] text-[#F9F9F9]">
                {t('howItWorks.title')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 w-full">
                {steps.map((step, index) => (
                    <div
                        key={index}
                        className="bg-elevation rounded-[16px] md:rounded-[20px] p-5 flex md:flex-col md:justify-start items-start md:items-center gap-4 md:p-6"
                    >
                        <div className="flex items-center justify-center rounded-[14px] w-12 h-12 md:w-14 md:h-14 bg-primary flex-shrink-0">
                            <span className="font-gilroy font-bold text-[20px] md:text-[24px] text-[#0A0A0F]">
                                {index + 1}
                            </span>
                        </div>
                        <div className="flex flex-col gap-1 md:items-center">
                            <h3 className="font-gilroy font-bold text-[16px] md:text-[18px] text-[#F9F9F9] md:text-center">
                                {step.title}
                            </h3>
                            <span className="font-gilroy text-[14px] text-[#FFFFFF99] leading-relaxed md:text-center">
                                {step.description}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HowItWorks;
