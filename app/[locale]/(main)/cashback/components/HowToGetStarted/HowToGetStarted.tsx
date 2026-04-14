import { FC } from 'react';
import { useTranslations } from 'next-intl';
import StepCard from '../StepCard/StepCard';

interface Step {
  title: string;
  description: string;
}

interface HowToGetStartedProps {
  steps: Step[];
}

const HowToGetStarted: FC<HowToGetStartedProps> = ({ steps }) => {
  const t = useTranslations('cashback');

  return (
    <div className="flex flex-col items-center justify-center gap-5">
      <h2 className="font-gilroy font-bold text-[18px] leading-[27px] md:text-[28px] md:leading-[32px] text-[#F9F9F9]">
        {t('howToGetStarted')}
      </h2>
      <div className="flex flex-col md:grid md:grid-cols-3 gap-3 md:gap-6 w-full">
        {steps.map((step, index) => (
          <StepCard
            key={index}
            stepNumber={index + 1}
            title={step.title}
            description={step.description}
          />
        ))}
      </div>
    </div>
  );
};

export default HowToGetStarted;