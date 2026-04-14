import { userService } from "@/shared/services/user.service";
import BetbyRenderer from "@/shared/components/BetbyRenderer";
import BetbySelfValidate from "@/shared/components/BetbySelfValidate/BetbySelfValidate";

const SportsbookPage = async () => {
  const user = await userService.getMe();

  const isUserAuthorized = !!user.data;
  const isUserFrozenOrSelfExcluded = user.data
    ? user.data.selfExcluded || user.data.frozen
    : false;

  return (
    <div className="flex flex-col w-full">
      <BetbySelfValidate />
      <BetbyRenderer
        isUserAuthorized={isUserAuthorized}
        isUserFrozenOrSelfExcluded={isUserFrozenOrSelfExcluded}
      />
    </div>
  );
};

export default SportsbookPage;
