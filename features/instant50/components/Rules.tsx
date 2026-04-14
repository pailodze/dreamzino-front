import { useTranslations } from 'next-intl';

const RULE_KEYS = ['rule1', 'rule2', 'rule3', 'rule4', 'rule5'] as const;

const Rules = () => {
    const t = useTranslations('instant50');

    return (
        <div className="w-full rounded-[16px] bg-elevation p-5 md:p-6 flex flex-col gap-4 md:gap-5">
            <div className="flex flex-col items-start gap-1">
                <h2 className="font-gilroy font-black text-[20px] leading-[24px] md:text-[28px] md:leading-[32px] text-white uppercase tracking-[0.08em]">
                    {t('rules.title')}
                </h2>
                <div className="font-gilroy font-semibold text-[14px] leading-[18px] text-[#FFC804]">
                    {t('rules.subtitle')}
                </div>
            </div>
            <ul className="list-none flex flex-col gap-1">
                {RULE_KEYS.map((ruleKey) => (
                    <li key={ruleKey} className="flex items-start gap-2">
                        <span className="mt-[6px] h-1 w-1 rounded-full bg-white flex-shrink-0" />
                        <span className="font-gilroy text-[14px] leading-[20px] text-[#FFFFFFCC]">
                            {t(`rules.${ruleKey}`)}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Rules;
