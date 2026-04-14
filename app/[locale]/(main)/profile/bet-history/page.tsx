import BetHistory from "@/features/profile/components/bet-history/BetHistory";
import {userService} from "@/features/profile/services/user";
import {getBetHistoryFilters} from "@/app/[locale]/(main)/profile/bet-history/utils/get-bet-history-filters";

interface SearchParams {
    size?: string | number;
    days?: string | number;
    currencyName?: string;
}

interface Props {
    searchParams?: Promise<SearchParams>;
}

export default async function ProfileBetHistoryPage(props: Props) {
    const {size, days, currencyName} = await props.searchParams ?? {};
    const daysNumber = Number(days || 1);
    const dateNow = new Date();
    dateNow.setDate(dateNow.getDate() - daysNumber);
    const dateFrom = dateNow.toISOString();
    const betHistory = await userService.getUserBetHistory({
        size: Number(size || 5),
        dateFrom,
        currencyName,
    });

    const filteredBetHistory = betHistory.data ? betHistory.data.filter((bh) => bh.betAmount > 0) : []

    return (
        <BetHistory
            betHistory={filteredBetHistory}
            filterItems={await getBetHistoryFilters()}
        />
    );
}