import {FC} from "react";
import {
    ProvidersIcon,
    FireIcon,
    HeartIcon,
    GiftIcon,
    JackpotIcon,
    RouletteIcon,
    DropsIcon,
    MegawaysIcon,
    BlackjackIcon,
} from "./icons";
import {CategoryTab} from "./category-tabs.config";

const ICONS: Record<CategoryTab["iconKey"], FC<{className?: string}>> = {
    providers: ProvidersIcon,
    popular: FireIcon,
    favorite: HeartIcon,
    bonusBuy: GiftIcon,
    jackpot: JackpotIcon,
    liveRoulette: RouletteIcon,
    dropsAndWins: DropsIcon,
    megaways: MegawaysIcon,
    liveBlackjack: BlackjackIcon,
};

interface Props {
    iconKey: CategoryTab["iconKey"];
    className?: string;
}

const CategoryTabIcon: FC<Props> = ({iconKey, className = "w-4 h-4"}) => {
    const Icon = ICONS[iconKey];
    return <Icon className={className} />;
};

export default CategoryTabIcon;
