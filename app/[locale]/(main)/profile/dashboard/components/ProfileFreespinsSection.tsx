import {userService} from "@/shared/services/user.service";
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
