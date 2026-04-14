import { FC } from "react";
import { cookies } from "next/headers";
import { getCookieName } from "@/lib/get-cookie-name";
import Link from "next/link";
import { PROFILE_ROUTES } from "@/config";

const KycCallbackPage: FC = async () => {
    const cookieStore = await cookies();
    const isAuthenticated = !!cookieStore.get(getCookieName("accessToken"))?.value;

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 px-4 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                          strokeLinejoin="round" className="text-primary"/>
                </svg>
            </div>
            <h1 className="text-xl font-semibold text-white">Verification Submitted</h1>
            {isAuthenticated ? (
                <>
                    <p className="text-sm text-[#FFFFFF99] max-w-[320px]">
                        Your identity verification has been submitted and is being processed.
                    </p>
                    <Link
                        href={PROFILE_ROUTES.Security}
                        className="mt-2 px-6 h-[40px] flex items-center justify-center rounded-[8px] bg-primary text-white text-sm font-medium"
                    >
                        Back to Profile
                    </Link>
                </>
            ) : (
                <p className="text-sm text-[#FFFFFF99] max-w-[320px]">
                    Your identity verification has been submitted. You can close this page and return to your device.
                </p>
            )}
        </div>
    );
};

export default KycCallbackPage;
