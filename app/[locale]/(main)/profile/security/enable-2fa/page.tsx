"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Controller } from "react-hook-form";
import QrCode from "@/features/dialogs/components/dialogs/TwoFactorAuthenticationDialog/components/QrCode/QrCode";
import { useTwoFactorAuthentication } from "@/features/dialogs/components/dialogs/TwoFactorAuthenticationDialog/hooks/use-two-factor-authentication-hook/use-two-factor-authentication-hook";
import { useOtpForm } from "@/features/dialogs/components/dialogs/TwoFactorAuthenticationDialog/components/OtpForm/hooks/use-otp-form.hook";
import ComponentContainer from "@/components/ui/component-container";
import CopyIcon from "@/components/ui/icons/CopyIcon";
import { useTranslations } from "next-intl";

const Enable2FAPage = () => {
  const router = useRouter();
  const { totpInfo } = useTwoFactorAuthentication();
  const { control, formState, handleSubmit, onSubmit, isLoading } = useOtpForm(() => router.back());
  const [copied, setCopied] = useState(false);
  const t = useTranslations();

  const handleCopy = async () => {
    if (!totpInfo?.secretCode) return;
    try {
      await navigator.clipboard.writeText(totpInfo.secretCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Clipboard copy failed", error);
    }
  };

  return (
    <div className="min-h-screen w-full text-white px-4 flex flex-col items-l font-gilroy">
      <div className="w-full max-w-[375px] flex flex-col gap-5">
        <ComponentContainer
          alignItems="center"
          className="max-w-content w-12 h-12"
        >
          <button
            type="button"
            onClick={() => router.back()}
            className="flex h-10 w-10 items-center justify-center text-white hover:text-white/80 transition"
            aria-label="Go back"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </ComponentContainer>

        <ComponentContainer 
          padding="p-4"
          alignItems="stretch"
          className="max-w-content w-full"
        >
          <h1 className="text-[22px] font-semibold">{t('security.enable2faTitle')}</h1>

          <div className="flex flex-col self-start gap-4 ounded-[16px]">
            <QrCode authenticatorUrl={totpInfo?.url} />
            <p className="text-sm text-white/70 text-left">
              {t('security.scanBarcodeOrCopyCode')}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between h-12 w-full rounded-[8px] bg-white/10 px-3 py-2 border border-white/10">
              <span className="text-sm font-semibold tracking-widest truncate">
                {totpInfo?.secretCode ?? "••••••••••"}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="shrink-0 rounded-[8px] bg-white/15 p-2 hover:bg-white/25 transition"
                aria-label="Copy secret key"
              >
                <CopyIcon />
              </button>
            </div>
            {copied && <span className="text-xs text-[#42E77C]">{t('security.copied')}</span>}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <Controller
              name="totpCode"
              control={control}
              render={({ field, fieldState }) => (
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">{t('security.twoFactorCode')}</label>
                  <div
                    className={`flex items-center justify-between h-12 w-full rounded-[8px] bg-white/10 px-3 py-2 transition border ${
                      fieldState.error ? "border-[#FF5757]" : "border-transparent"
                    }`}
                  >
                    <input
                      {...field}
                      inputMode="numeric"
                      maxLength={6}
                      placeholder={t('security.enter2faCode')}
                      className="w-full bg-transparent text-white text-base outline-none placeholder:text-white/70"
                    />
                  </div>
                  {fieldState.error && (
                    <span className="text-xs text-[#FF5757]">{fieldState.error.message}</span>
                  )}
                </div>
              )}
            />

            <button
              type="submit"
              disabled={!formState.isValid || isLoading}
              className={`h-[52px] rounded-[16px] bg-[#FDD835] text-black text-base font-semibold transition hover:bg-[#ffd94c] disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isLoading ? t('common.processing') : t('profile.continue')}
            </button>
          </form>
        </ComponentContainer>

        <ComponentContainer 
          padding="p-4"
          alignItems="stretch"
          className="max-w-content w-full"
        >
          <span className="text-[14px] font-medium">{t('security.downloadAuthenticatorApp')}</span>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              className="flex flex-1 items-center justify-center gap-3 rounded-[16px] bg-[#292929]/40 backdrop-blur-[25px] h-[56px] text-sm font-medium border border-white/5"
            >
              <Image src="/images/icons-v3/AppStoreIcon.svg" alt="App Store" width={20} height={20} className="w-5 h-5" />
              <div className="flex flex-col leading-tight text-left">
                <span className="text-[12px] text-white/70">{t('security.downloadFrom')}</span>
                <span className="text-white">{t('security.appStore')}</span>
              </div>
            </button>
            <button
              type="button"
              className="flex flex-1 items-center justify-center gap-3 rounded-[16px] bg-[#292929]/40 backdrop-blur-[25px] h-[56px] text-sm font-medium border border-white/5"
            >
              <Image src="/images/icons-v3/PlayStoreIcon.svg" alt="Play Store" width={20} height={20} className="w-5 h-5" />
              <div className="flex flex-col leading-tight text-left">
                <span className="text-[12px] text-white/70">{t('security.downloadFrom')}</span>
                <span className="text-white">{t('security.playStore')}</span>
              </div>
            </button>
          </div>
        </ComponentContainer>
      </div>
    </div>
  );
};

export default Enable2FAPage;
