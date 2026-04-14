import WheelPage from "./components/WheelPage";
import {userService} from "@/shared/services/user.service";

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