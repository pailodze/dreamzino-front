import WheelPage from "@/features/wheel/components/WheelPage";
import {userService} from "@/features/profile/services/user";

const WheelPageS = async () => {
    const [user, ticketStatus] = await Promise.all([
        userService.getMe(),
        userService.getTicketStatus(),
    ]);

    return (
        <WheelPage
            user={user?.data}
            ticketStatus={ticketStatus?.data}
        />
    )
};

export default WheelPageS;