import ActiveBonus from "@/features/profile/components/active-bonus/ActiveBonus";
import { userService } from "@/features/profile/services/user";

export default async function ProfileActiveBonusPage() {
	const activeBonuses = await userService.getActiveBonuses();
	const bonus = activeBonuses.data?.[0] ?? null;

	return <ActiveBonus bonus={bonus} />;
}
