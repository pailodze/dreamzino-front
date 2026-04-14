import { userService } from "@/shared/services/user.service";
import { getRolloverFilterItems } from "@/app/[locale]/(main)/profile/rollovers/utils/get-rollover-filter-items";
import { WagerStatusEnum } from "@/shared/types/enums/wager-status.enum";
import { WagerTypeEnum } from "@/shared/types/enums/wager-type.enum";
import RolloverList from "./components/RolloverList";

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
