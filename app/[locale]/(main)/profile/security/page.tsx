import {userService} from "@/features/profile/services/user";
import SessionsDataTable from "@/features/profile/components/security/SessionsDataTable";
import SecurityOptionCards from "@/features/profile/components/security/SecurityOptionCards";
import KycVerificationCard from "@/features/kyc/components/kyc-verification-card/KycVerificationCard";
import EmailVerificationCard from "@/features/verification/components/email-verification-card/EmailVerificationCard";
import {getTranslations} from "next-intl/server";

export default async function ProfileSecurityPage() {
    const [user, totpResponse, sessionsResponse, kycResponse, t] = await Promise.all([
        userService.getMe(),
        userService.getUserTotp(),
        userService.getUserSessions(0, 5),
        userService.getKycStatus(),
        getTranslations(),
    ]);

    const sessions = sessionsResponse.data ?? [];
    const kycStatus = kycResponse.data ?? null;


    return (
        <div className="flex flex-col gap-4 p-4 md:p-5 rounded-[12px] bg-elevation backdrop-blur-[50px]">
            <h1 className="font-gilroy font-bold text-white text-[20px] leading-[24px] hidden md:block">{t('security.securityOptions')}</h1>
            <div className="flex flex-col gap-3 md:gap-4">
                {user.data?.email && (
                    <div className="flex flex-col gap-2">
                        <span className="font-gilroy font-semibold text-[14px] leading-[16px]">{t('security.email')}</span>
                        <div
                            className="py-[10px] h-[44px] flex items-center rounded-[8px] px-4 bg-elevation-dark font-gilroy font-medium text-[14px] leading-[16px] text-[#F9F9F9]">
                            {user.data.email}
                        </div>
                    </div>
                )}
                <SecurityOptionCards isEmailVerified={!!user.data?.isEmailVerified} email={user.data?.email ?? ""}
                                     kycStatus={kycStatus}/>
            </div>
            <SessionsDataTable sessions={sessions}/>
        </div>
    );
}
