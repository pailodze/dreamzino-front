import { useTranslations } from 'next-intl';
import QualifyNotice from '../QualifyNotice/QualifyNotice';
import CalculationFormula from '../CalculationFormula/CalculationFormula';

const ExampleCalculation = () => {
    const t = useTranslations('cashback');

    return (
        <div className="pt-10 px-5 pb-6 md:p-6 flex flex-col items-center gap-6 bg-elevation rounded-[20px]">
            <h2 className="font-gilroy font-bold text-[18px] leading-[28px] md:text-[28px] md:leading-[32px] text-[#F9F9F9]">
                {t('exampleCalculation')}
            </h2>
            <CalculationFormula />
            <div className='flex items-center justify-center gap-[10px] md:gap-4 bg-[#0ECC681F] border-1 border-[#0ECC6840] rounded-[12px] px-5 py-[10px] pb-[14px] md:p-4 w-full'>
                <span className='font-gilroy font-bold text-[14px] leading-[20px] md:text-[20px] md:leading-[24px] text-[#C2C5D6]'>{t('yourCashback')}</span>
                <span className='font-gilroy font-bold text-[28px] leading-[32px] md:text-[36px] md:leading-[40px] text-[#0ECC68]'>$300</span>
            </div>
            <QualifyNotice/>
        </div>
    );
};

export default ExampleCalculation;
