import {userService} from "@/features/profile/services/user";
import VipMe from "@/app/[locale]/(main)/vip-club/components/VipMe/VipMe";

const ProfileVipSection = async () => {
    const [user, userLevel] = await Promise.all([
        userService.getMe(),
        userService.getUserLevel(),
    ]);

    return (
        <div className="rounded-[16px] overflow-hidden bg-transparent">
            <VipMe user={user} userLevel={userLevel} variant="profile"/>
        </div>
    );
};

export default ProfileVipSection;
