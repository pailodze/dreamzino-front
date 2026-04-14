"use client";

import { useTranslations } from 'next-intl';

const NothingHere = () => {
  const t = useTranslations();
  return (
    <div className='flex flex-col gap-4 items-center justify-center'>
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-text-muted">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
          <path d="M9 9l6 6M15 9l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <span className='font-montserrat font-medium text-[16px] leading-[20px] text-[#FFFFFFCC]'>{t('common.nothingHere')}</span>
    </div>
  )
}

export default NothingHere
