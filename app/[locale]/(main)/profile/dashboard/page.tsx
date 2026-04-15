import {Suspense} from "react";
import {userService} from "@/features/profile/services/user";
import UserInfo from "@/features/profile/components/UserInfo";
import LogoutButton from "@/features/profile/components/dashboard/LogoutButton";
import ProfileVipSection from "@/features/profile/components/dashboard/ProfileVipSection";
import ProfilePromoSection from "@/features/profile/components/dashboard/ProfilePromoSection";
import ProfileFreespinsSection from "@/features/profile/components/dashboard/ProfileFreespinsSection";

const SectionSkeleton = () => (
    <div className="rounded-[16px] bg-elevation p-5 animate-pulse">
        <div className="h-24 bg-white/5 rounded-lg"/>
    </div>
);

const ProfileDashboard = async () => {
    const [user, balances] = await Promise.all([
        userService.getMe(),
        userService.getBalances(),
    ]);

    const totalBalanceAmount = (balances.data ?? []).reduce((acc, balance) => acc + balance.usdEquivalent, 0);

    return (
        <div className="flex flex-col gap-4 md:gap-2">
            <div className="md:hidden block">
                <UserInfo user={user.data} totalBalanceAmount={totalBalanceAmount}/>
            </div>
            <Suspense fallback={<SectionSkeleton/>}>
                <ProfileVipSection/>
            </Suspense>
            <Suspense fallback={<SectionSkeleton/>}>
                <ProfilePromoSection/>
            </Suspense>
            <Suspense fallback={<SectionSkeleton/>}>
                <ProfileFreespinsSection/>
            </Suspense>
            <div className="md:hidden">
                <LogoutButton/>
            </div>
        </div>
    );
};

export default ProfileDashboard;
