import {userService} from "@/features/profile/services/user";
import FreespinsSection from "./FreespinsSection/FreespinsSection";

const ProfileFreespinsSection = async () => {
    const [userFreespins, depositOffers] = await Promise.all([
        userService.getFreespins(),
        userService.getDepositOffers(),
    ]);

    return (
        <FreespinsSection
            userFreespins={userFreespins.data}
            depositOffers={depositOffers.data ?? []}
        />
    );
};

export default ProfileFreespinsSection;
