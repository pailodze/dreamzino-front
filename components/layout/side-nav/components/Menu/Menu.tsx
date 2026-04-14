import { FC, ReactNode } from "react";
import MenuItem from "./components/MenuItem";

export interface Menu {
    title?: string;
    items: IMenuItem[];
}

export interface IMenuItem {
    icon: ReactNode
    label: ReactNode;
    href?: string;
    onClick?: () => void;
    newsCount?: number;
    iconWidth?: number;
    iconHeight?: number;
    shouldIconChangeColor?: boolean;
    variant?: "default" | "outline";
}

interface Props {
    menu: Menu;
    variant?: "default" | "outline";
}

const Menu: FC<Props> = ({ menu, variant = "default" }) => {
    return (
        <div className="flex flex-col gap-3">
            {menu.items.map((item, index) => (
                <MenuItem key={index} item={{ ...item, variant: item.variant ?? variant }} />
            ))}
        </div>
    );
}

export default Menu;
