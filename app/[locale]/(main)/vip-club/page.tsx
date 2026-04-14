import { userService } from "@/features/profile/services/user";
import { levelsService } from "@/features/profile/services/levels";
import VipPage from "@/features/vip-club/components/VipPage";

const NewWheelPageServer = async () => {
  const [user, userLevel, levels] = await Promise.all([
    userService.getMe(),
    userService.getUserLevel(),
    levelsService.getLevels(),
  ]);

  return (
    <VipPage user={user} userLevel={userLevel} levels={levels} />
  );
};

export default NewWheelPageServer;
