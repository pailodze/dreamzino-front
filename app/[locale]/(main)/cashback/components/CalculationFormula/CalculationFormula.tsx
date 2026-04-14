import { useTranslations } from 'next-intl';
import CalculationStat from '../CalculationStat/CalculationStat';
import CalculationOperator from '../CalculationOperator/CalculationOperator';

const CalculationFormula = () => {
    const t = useTranslations('cashback');

    return (
        <div className="flex items-end justify-between gap-1 w-full md:max-w-[503px] md:mx-auto">
            <CalculationStat label={t('wagered')} value="$5,000" valueColor="#F9F9F9" />
            <CalculationOperator operator="-" />
            <CalculationStat label={t('won')} value="$2,000" valueColor="#0ECC68" />
            <CalculationOperator operator="=" />
            <CalculationStat label={t('difference')} value="$3,000" valueColor="#F5841F" />
            <CalculationOperator operator="×" />
            <CalculationStat label={t('tier')} value="10%" valueColor="#FBCE04" />
        </div>
    );
};

export default CalculationFormula;
