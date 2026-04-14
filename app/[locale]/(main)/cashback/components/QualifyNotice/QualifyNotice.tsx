import { useTranslations } from 'next-intl';
import WarningIcon from '@/shared/components/Icons/WarningIcon';

const QualifyNotice = () => {
  const t = useTranslations('cashback');

  return (
    <div className="p-3 flex gap-2 w-full bg-[#FBCE040F] rounded-[12px] border-1 border-[#FBCE041F]">
        <WarningIcon className='flex-shrink-0' width="20" height="20" />
      <p className="font-gilroy font-bold text-[14px] leading-[20px] text-[#C2C5D6]">
        <span className="text-primary">{t('minimumToQualify')} &nbsp;</span>
        {t('qualifyDescription')} <span className="text-primary">$100</span>
      </p>
    </div>
  );
};

export default QualifyNotice;
