import Image from "next/image";
import {FC} from "react";
import {Link} from "@/i18n/navigation";
import useSideMenuStore from "@/shared/stores/side-menu.store";

interface Props {
    name: string;
    iconSrc: string;
    href: string;
    shouldRefresh?: boolean;
}

const MenuItem: FC<Props> = (props) => {
    const {close} = useSideMenuStore();

    const onClick = () => {
        close()
    }

    return (
        <li onClick={onClick}>
            <Link href={`/${props.href}`} className="flex
                items-center p-2 text-base font-medium text-white rounded-lg
                hover:bg-gray-700 group cursor-pointer">
                <Image width={24} height={24} src={props.iconSrc} alt=""/>
                <span className="ml-3">{props.name}</span>
            </Link>
        </li>
    )
}

export default MenuItem;
