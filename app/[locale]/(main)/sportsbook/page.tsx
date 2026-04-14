import { userService } from "@/features/profile/services/user";
import BetbyRenderer from "@/features/sportsbook/components/betby-renderer";
import BetbySelfValidate from "@/features/sportsbook/components/betby-self-validate/BetbySelfValidate";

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
