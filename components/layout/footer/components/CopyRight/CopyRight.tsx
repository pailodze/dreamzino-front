import { getTranslations } from "next-intl/server";

const CopyRight = async () => {
  const t = await getTranslations('footer');
  const currentYear = new Date().getFullYear();

  return (
    <span className="font-gilroy font-medium mt-3 md:mt-0 text-[14px] leading-[18px] text-[#FFFFFF99]">
      {t('copyright', { year: currentYear })}
    </span>
  );
};

export default CopyRight