import { userService } from "@/shared/services/user.service";
import useOnboardingStore from "@/shared/stores/onboarding.store";

export async function checkJourneyEnabled(): Promise<boolean> {
  try {
    const res = await userService.getVerificationRewardSteps();
    const enabled = (res.data?.length ?? 0) > 0;
    useOnboardingStore.getState().setJourneyEnabled(enabled);
    return enabled;
  } catch {
    return false;
  }
}
