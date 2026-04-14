import { userService } from "@/features/profile/services/user";
import useOnboardingStore from "@/features/onboarding/stores";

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
