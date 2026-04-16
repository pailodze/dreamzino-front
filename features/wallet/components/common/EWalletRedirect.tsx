"use client";

import { FC, useEffect } from "react";

interface Props {
  providerName: string;
  onComplete: () => void;
}

const EWalletRedirect: FC<Props> = ({ providerName, onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center gap-4 px-4 py-12">
      <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin" />
      <p className="font-montserrat font-semibold text-[14px] text-secondary">
        Redirecting to {providerName}...
      </p>
    </div>
  );
};

export default EWalletRedirect;
