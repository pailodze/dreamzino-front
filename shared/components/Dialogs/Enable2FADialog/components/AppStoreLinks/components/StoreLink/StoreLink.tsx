import React, { FC, ReactNode } from 'react';

interface StoreLinkProps {
  icon: ReactNode;
  label: string;
  storeName: string;
  href: string;
}

const StoreLink: FC<StoreLinkProps> = ({ icon, label, storeName, href }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className='py-4 flex-1 rounded-[8px] pl-4 pr-3 bg-elevation-dark flex items-center gap-3 hover:bg-elevation-dark transition-colors'
    >
      {icon}
      <div className='flex flex-col gap-[1px]'>
        <h4 className="font-gilroy font-medium text-[12px] whitespace-nowrap leading-[12px] text-[#FFFFFFCC]">
          {label}
        </h4>
        <h5 className="font-gilroy font-bold text-[14px] leading-[12px] text-white">
          {storeName}
        </h5>
      </div>
    </a>
  );
};

export default StoreLink;
