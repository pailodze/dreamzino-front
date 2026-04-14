import {userService} from "@/features/profile/services/user";
import PromoCode from "./PromoCode/PromoCode";

const ProfilePromoSection = async () => {
    const [user, kycStatus] = await Promise.all([
        userService.getMe(),
        userService.getKycStatus(),
    ]);

    return (
        <PromoCode
            isKycVerified={kycStatus.data?.verified ?? false}
            kycStatus={kycStatus.data?.status}
            isEmailVerified={user.data?.isEmailVerified}
            email={user.data?.email}
        />
    );
};

export default ProfilePromoSection;
