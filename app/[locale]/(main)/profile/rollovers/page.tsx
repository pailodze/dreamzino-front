import { userService } from "@/features/profile/services/user";
import { getRolloverFilterItems } from "@/features/profile/lib/get-rollover-filter-items";
import { WagerStatusEnum } from "@/types/enums/wager-status";
import { WagerTypeEnum } from "@/types/enums/wager-type";
import RolloverList from "@/features/profile/components/rollovers/RolloverList";

interface SearchParams {
  status?: WagerStatusEnum;
  type?: WagerTypeEnum;
  cryptoCurrencyId?: string | number;
  days?: number;
  size?: string | number;
}

interface Props {
  searchParams?: Promise<SearchParams>;
}

export default async function ProfileRolloversPage({ searchParams }: Props) {
  const { status, type, cryptoCurrencyId, size } = (await searchParams) ?? {};

  const [wagers, filterItems] = await Promise.all([
    userService.getUserWagers({
      status,
      type,
      cryptoCurrencyId: cryptoCurrencyId ? Number(cryptoCurrencyId) : undefined,
      size: Number(size ?? 20),
    }),
    getRolloverFilterItems(),
  ]);

  return <RolloverList wagers={wagers.data ?? []} filterItems={filterItems} />;
}
