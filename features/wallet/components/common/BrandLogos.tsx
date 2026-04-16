import { FC } from "react";

interface LogoProps {
  className?: string;
}

export const VisaLogo: FC<LogoProps> = ({ className }) => (
  <svg viewBox="0 0 50 16" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-label="Visa">
    <path d="M21.7 15.3h-3.95L20.22.7h3.95L21.7 15.3Z" fill="#00579F"/>
    <path d="M36 1.06a9.76 9.76 0 0 0-3.54-.64C28.54.42 25.77 2.5 25.75 5.47c-.03 2.2 1.97 3.42 3.47 4.15 1.54.74 2.06 1.22 2.06 1.88-.01.98-1.2 1.43-2.3 1.43-1.52 0-2.34-.22-3.6-.78l-.5-.23-.54 3.32c.9.4 2.56.75 4.28.78 4.16 0 6.88-2.06 6.91-5.24.02-1.75-1.04-3.08-3.33-4.17-1.39-.7-2.24-1.17-2.24-1.89.01-.65.7-1.3 2.22-1.3a6.6 6.6 0 0 1 2.89.56l.35.17.52-3.22Z" fill="#00579F"/>
    <path d="M42 7.9c.3-.84 1.58-4.3 1.58-4.3-.02.04.33-.88.52-1.46l.27 1.32s.78 3.72.94 4.44H42Zm5.17-7.2H44.1c-.94 0-1.66.28-2.07 1.28l-5.9 14.32h4.17s.68-1.9.84-2.31h5.1c.12.54.47 2.3.47 2.3H50L47.18.7Z" fill="#00579F"/>
    <path d="M14.7.7 10.84 10.7 10.4 8.5c-.73-2.53-2.98-5.27-5.5-6.65l3.55 13.42h4.2L19.15.7h-4.46Z" fill="#00579F"/>
    <path d="M6.82.7H.4L.34.99c5 1.28 8.3 4.4 9.68 8.14L8.6 2.02c-.24-.98-.95-1.28-1.82-1.32Z" fill="#FAA61A"/>
  </svg>
);

export const MastercardLogo: FC<LogoProps> = ({ className }) => (
  <svg viewBox="0 0 50 18" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-label="Mastercard">
    <circle cx="19" cy="9" r="9" fill="#EB001B"/>
    <circle cx="31" cy="9" r="9" fill="#F79E1B"/>
    <path d="M25 1.7A9 9 0 0 1 25 16.3 9 9 0 0 1 25 1.7Z" fill="#FF5F00"/>
  </svg>
);

export const OpenBankingLogo: FC<LogoProps> = ({ className }) => (
  <svg viewBox="0 0 50 18" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-label="Open Banking">
    <path d="M25 2 13 7v1.5h24V7L25 2Zm-9 8v5h2v-5h-2Zm5 0v5h2v-5h-2Zm5 0v5h2v-5h-2Zm5 0v5h2v-5h-2ZM12 16v2h26v-2H12Z" fill="#C6D0FF"/>
  </svg>
);

export const CryptoLogo: FC<LogoProps> = ({ className }) => (
  <svg viewBox="0 0 50 18" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-label="Crypto">
    <circle cx="25" cy="9" r="8" fill="none" stroke="#EAB308" strokeWidth="1.5"/>
    <path d="M21.5 5.5h4.5a2.25 2.25 0 0 1 0 4.5h-4.5v-4.5Zm0 4.5h5a2.25 2.25 0 0 1 0 4.5h-5V10Zm2.5-5.5v10m3-10v10" stroke="#EAB308" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);

export const ApplePayLogo: FC<LogoProps> = ({ className }) => (
  <svg viewBox="0 0 50 18" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-label="Apple Pay">
    <path d="M10.7 5.18c-.52.62-1.36 1.11-2.2 1.04-.1-.85.3-1.75.8-2.3.52-.64 1.45-1.08 2.2-1.12.08.88-.27 1.75-.8 2.38Zm.79.92c-1.2-.07-2.23.69-2.8.69-.58 0-1.46-.65-2.41-.63-1.24.02-2.4.72-3.03 1.84-1.3 2.25-.34 5.59.92 7.42.62.9 1.35 1.9 2.31 1.86.93-.04 1.29-.6 2.41-.6 1.13 0 1.45.6 2.43.58 1-.02 1.63-.91 2.25-1.82.7-1.04.99-2.04 1.01-2.1-.02-.02-1.94-.75-1.96-2.94-.02-1.84 1.5-2.72 1.56-2.77-.86-1.26-2.19-1.4-2.66-1.43Z" fill="#fff"/>
    <path d="M22.4 4.9c2.44 0 4.13 1.68 4.13 4.12 0 2.44-1.72 4.13-4.18 4.13h-2.7v4.3h-1.94V4.9h4.7Zm-2.75 6.64h2.24c1.69 0 2.66-.91 2.66-2.5 0-1.6-.97-2.5-2.65-2.5h-2.25v5Z" fill="#fff"/>
    <path d="M27 14.82c0-1.6 1.23-2.58 3.4-2.7l2.5-.15v-.7c0-1.03-.69-1.64-1.85-1.64-1.1 0-1.78.53-1.94 1.36h-1.77c.1-1.66 1.52-2.88 3.78-2.88 2.22 0 3.64 1.17 3.64 3.01v6.31h-1.8v-1.51h-.04c-.53 1.02-1.7 1.67-2.9 1.67-1.8 0-3.02-1.1-3.02-2.77Zm5.9-.82v-.72l-2.26.14c-1.12.07-1.76.57-1.76 1.36 0 .8.66 1.33 1.67 1.33 1.31 0 2.35-.91 2.35-2.11Z" fill="#fff"/>
    <path d="M36.6 20.73v-1.52c.14.03.45.03.6.03.87 0 1.34-.37 1.62-1.3l.17-.53L35.7 8.26h2.03l2.3 7.43h.04l2.29-7.43h1.97l-3.4 9.58c-.78 2.2-1.67 2.92-3.55 2.92-.15 0-.61-.02-.79-.03Z" fill="#fff"/>
  </svg>
);

export const GooglePayLogo: FC<LogoProps> = ({ className }) => (
  <svg viewBox="0 0 50 18" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-label="Google Pay">
    <path d="M9.7 9.2c0-.35-.03-.69-.09-1.02H5.4v1.94h2.42a2.07 2.07 0 0 1-.9 1.36v1.12h1.45c.85-.79 1.34-1.95 1.34-3.4Z" fill="#4285F4"/>
    <path d="M5.4 13.56c1.22 0 2.24-.4 2.98-1.09l-1.45-1.12c-.4.27-.92.43-1.53.43-1.18 0-2.18-.8-2.53-1.86h-1.5v1.16A4.5 4.5 0 0 0 5.4 13.56Z" fill="#34A853"/>
    <path d="M2.87 9.92a2.7 2.7 0 0 1 0-1.73V7.03H1.37a4.5 4.5 0 0 0 0 4.05l1.5-1.16Z" fill="#FBBC04"/>
    <path d="M5.4 6.33c.66 0 1.26.23 1.73.67l1.29-1.29A4.32 4.32 0 0 0 5.4 4.55a4.5 4.5 0 0 0-4.03 2.48l1.5 1.16c.35-1.06 1.35-1.86 2.53-1.86Z" fill="#EA4335"/>
    <path d="M15.9 11.2V13h-1.08V7.08h2.03c.5 0 .93.17 1.28.5.36.33.54.74.54 1.22 0 .49-.18.9-.54 1.22-.35.33-.78.5-1.28.5h-.94Zm0-3.1v2.07h.96c.3 0 .54-.1.73-.3a.98.98 0 0 0 .3-.73c0-.3-.1-.54-.3-.74a.98.98 0 0 0-.73-.3h-.96Zm4.4 1.52c.8 0 1.42.2 1.87.62.45.42.67 1 .67 1.72v3.05h-1.02v-.78h-.05a1.67 1.67 0 0 1-1.44.96c-.54 0-1-.16-1.36-.48-.37-.32-.55-.72-.55-1.2 0-.5.2-.91.58-1.2.4-.3.92-.45 1.56-.45.55 0 1 .1 1.36.3v-.25c0-.35-.13-.65-.4-.89a1.4 1.4 0 0 0-.94-.36c-.55 0-.98.23-1.3.7l-.93-.59c.47-.7 1.17-1.06 2.1-1.06Zm-1.37 3.87c0 .23.1.42.3.58.2.15.43.23.7.23.37 0 .71-.14 1-.41.3-.28.44-.6.44-.96a1.87 1.87 0 0 0-1.19-.33c-.38 0-.7.1-.96.28-.26.19-.39.4-.39.61Z" fill="#5F6368"/>
    <path d="M28.6 9.75 26 15.8h-1.11l.95-2.07-1.71-4h1.18l1.24 2.98h.02l1.2-2.98h1.2Z" fill="#5F6368"/>
  </svg>
);

export const AmexLogo: FC<LogoProps> = ({ className }) => (
  <svg viewBox="0 0 50 18" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-label="American Express">
    <rect width="50" height="18" rx="2" fill="#2E77BC"/>
    <path d="M4.8 5.5h2.3L8.5 8.6 9.9 5.5h2.3v6.8h-1.4V7.8l-1.8 4.5H7.9L6.2 7.8v4.5H4.8V5.5Zm9.5 0h5.4V7h-4v1.2h3.9v1.5h-3.9V10.8h4v1.5h-5.4V5.5Zm7.3 0h1.7l1.6 2.5 1.6-2.5h1.7l-2.4 3.3 2.5 3.5h-1.7L24.9 10l-1.7 2.3h-1.7l2.5-3.5-2.4-3.3Zm10.5 0h-1.3l-2.9 6.8h1.5l.6-1.4h3l.6 1.4h1.5l-2.9-6.8Zm-1.5 4 1-2.4 1 2.4h-2Zm5-4h3.2c.8 0 1.4.2 1.8.6.4.4.6.9.6 1.5 0 .8-.3 1.4-1 1.8.4.2.6.4.8.7.2.3.3.7.3 1.2v.5c0 .2 0 .3.1.4 0 0 .1.1.2.1v.1H39c-.1-.2-.1-.4-.1-.6v-.4c0-.5-.1-.9-.2-1.1a1 1 0 0 0-.9-.4h-1.9v2.5h-1.4V5.5Zm1.4 3h1.6c.4 0 .7-.1.9-.3.2-.2.3-.4.3-.8 0-.4-.1-.6-.3-.8a1.6 1.6 0 0 0-.9-.2h-1.6v2.1Z" fill="#fff"/>
  </svg>
);

export const EloPayLogo: FC<LogoProps> = ({ className }) => (
  <svg viewBox="0 0 50 18" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-label="Elo Pay">
    <circle cx="25" cy="9" r="8" fill="#000"/>
    <circle cx="25" cy="9" r="4" fill="#fff"/>
    <path d="M19.5 6.5a6 6 0 0 0-1 5l1.5-.9a4 4 0 0 1 .7-3.4l-1.2-.7Z" fill="#FFCB05"/>
    <path d="M22 4.5a6 6 0 0 1 6 0l-1 1.5a4 4 0 0 0-4 0l-1-1.5Z" fill="#EF4123"/>
    <path d="M30.5 11.5a6 6 0 0 1-5 3v-1.8a4 4 0 0 0 3.3-2l1.7.8Z" fill="#00A2E0"/>
  </svg>
);

import type { PaymentMethod } from "../../types/payment-method";

export const BrandLogo: FC<{ methodId: string; className?: string }> = ({ methodId, className }) => {
  switch (methodId) {
    case "visa": return <VisaLogo className={className} />;
    case "mastercard": return <MastercardLogo className={className} />;
    case "open-banking": return <OpenBankingLogo className={className} />;
    case "crypto": return <CryptoLogo className={className} />;
    case "apple-pay": return <ApplePayLogo className={className} />;
    case "google-pay": return <GooglePayLogo className={className} />;
    case "amex": return <AmexLogo className={className} />;
    case "elo-pay": return <EloPayLogo className={className} />;
    default: return null;
  }
};

export type { PaymentMethod };
