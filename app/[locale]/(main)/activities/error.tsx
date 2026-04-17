"use client";

import { useTranslations } from "next-intl";

interface Props {
  error: Error;
  reset: () => void;
}

const Error = ({ reset }: Props) => {
  const t = useTranslations("common");

  return (
    <div className="flex min-h-[400px] w-full flex-col items-center justify-center gap-4 px-4">
      <h2 className="font-alexandria text-[22px] font-bold text-white">
        {t("error")}
      </h2>
      <p className="text-center font-montserrat text-[14px] text-text-secondary">
        Something went wrong loading the rewards page.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-full bg-primary px-8 py-2 font-montserrat text-[14px] font-semibold text-white"
      >
        Try again
      </button>
    </div>
  );
};

export default Error;
