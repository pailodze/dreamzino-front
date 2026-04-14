'use client'
import {FC} from "react";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import {useAffiliateData} from "@/shared/hooks/use-affiliate-data/use-affiliate-data.hook";

const pulseKeyframes = `
@keyframes giftPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.15); }
}
`;

interface Props {
    promoCode?: string
    telegramBonusClaimed?: boolean
}

const TelegramPromoButton: FC<Props> = (props) => {
    const {open} = useDialog();
    const {getPromoCode} = useAffiliateData();
    const claimed = props.telegramBonusClaimed === true;

    const handleClick = () => {
        const promoCode = props?.promoCode || getPromoCode();
        open(DialogsEnum.TelegramPromoDialog, {promoCode: promoCode || '', telegramBonusClaimed: claimed});
    };

    return (
        <button onClick={handleClick} className="relative flex-shrink-0 cursor-pointer flex items-center gap-2" aria-label="Telegram Bonus">
            {!claimed && <style>{pulseKeyframes}</style>}
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="40" height="40" rx="8" fill="url(#tg_grad)"/>
                <g clipPath="url(#tg_clip)">
                    <path d="M19.944 8C16.7711 8.0148 13.7332 9.2857 11.4949 11.5345C9.2566 13.7833 8 16.8271 8 20C8 23.1826 9.2643 26.2349 11.5147 28.4853C13.7652 30.7358 16.8174 32 20 32C23.1826 32 26.2348 30.7358 28.4853 28.4853C30.7357 26.2349 32 23.1826 32 20C32 16.8174 30.7357 13.7652 28.4853 11.5148C26.2348 9.2643 23.1826 8 20 8C19.9813 8 19.9627 8 19.944 8ZM24.906 15.224C25.006 15.222 25.227 15.247 25.371 15.364C25.4667 15.4471 25.5277 15.5631 25.542 15.689C25.558 15.782 25.578 15.995 25.562 16.161C25.382 18.059 24.6 22.663 24.202 24.788C24.034 25.688 23.703 25.989 23.382 26.018C22.686 26.083 22.157 25.558 21.482 25.116C20.426 24.423 19.829 23.992 18.804 23.316C17.619 22.536 18.387 22.106 19.062 21.406C19.239 21.222 22.309 18.429 22.369 18.176C22.376 18.144 22.383 18.026 22.313 17.964C22.243 17.902 22.139 17.923 22.064 17.94C21.958 17.964 20.271 19.08 17.003 21.285C16.523 21.615 16.09 21.775 15.701 21.765C15.273 21.757 14.449 21.524 13.836 21.325C13.084 21.08 12.487 20.951 12.539 20.536C12.566 20.32 12.864 20.099 13.432 19.873C16.93 18.349 19.262 17.344 20.43 16.859C23.762 15.473 24.455 15.232 24.906 15.224Z" fill="white"/>
                </g>
                <defs>
                    <linearGradient id="tg_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#29A9EA"/>
                        <stop offset="1" stopColor="#0088CC"/>
                    </linearGradient>
                    <clipPath id="tg_clip">
                        <rect width="24" height="24" fill="white" transform="translate(8 8)"/>
                    </clipPath>
                </defs>
            </svg>
            <span className="hidden lg:block font-gilroy font-semibold text-[14px] leading-[18px] text-white whitespace-nowrap">
                {claimed ? 'Bonus Claimed' : 'Claim Bonus'}
            </span>
            {/* Gift badge - mobile only, hidden when claimed */}
            {!claimed && (
                <span
                    className="lg:hidden absolute -top-[5px] -right-[5px] w-[18px] h-[18px] bg-[#FF3B5C] rounded-[5px] flex items-center justify-center border-[1.5px] border-[#000514] pointer-events-none"
                    style={{animation: 'giftPulse 2s infinite'}}
                >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M20 12v10H4V12m16-4H4v4h16V8zM12 22V8m0 0H7.5a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8zm0 0h4.5a2.5 2.5 0 0 0 0-5C13 3 12 8 12 8z"
                            fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
                        />
                    </svg>
                </span>
            )}
        </button>
    );
};

export default TelegramPromoButton;
