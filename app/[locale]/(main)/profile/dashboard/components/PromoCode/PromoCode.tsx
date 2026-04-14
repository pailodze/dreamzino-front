import PromoCodeForm
    from "@/app/[locale]/(main)/profile/dashboard/components/PromoCode/components/PromoCodeForm/PromoCodeForm";

const PromoCode = ({isKycVerified, kycStatus, isEmailVerified, email}: {isKycVerified: boolean; kycStatus?: string; isEmailVerified?: boolean; email?: string}) => {
    return (
        <div className="relative flex flex-col items-center justify-center rounded-[12px] p-4 md:p-5 overflow-hidden bg-elevation-dark bg-[url('/images/profile/promo-code-background.png')] md:bg-[url('/images/profile/promo-code-background-desktop.png')] bg-center">
            <img className='relative z-10' src='https://cdn.mybc.game/images/profile/promo-code-image-350.avif' width={175} height={110} alt='Promo Code Image'/>
            <div className='relative z-10 flex flex-col gap-2 w-full'>
                <PromoCodeForm isKycVerified={isKycVerified} kycStatus={kycStatus} isEmailVerified={isEmailVerified} email={email} />
            </div>
        </div>
    )
}

export default PromoCode;