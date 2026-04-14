import ActiveBonus from "@/shared/components/Active Bonus/ActiveBonus";
import { userService } from "@/shared/services/user.service";

export default async function ProfileActiveBonusPage() {
	const activeBonuses = await userService.getActiveBonuses();
	const bonus = activeBonuses.data?.[0] ?? null;

	return <ActiveBonus bonus={bonus} />;
}
