import { userService } from "@/shared/services/user.service";
import { levelsService } from "@/shared/services/levels.service";
import VipPage from "./components/VipPage/VipPage";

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
