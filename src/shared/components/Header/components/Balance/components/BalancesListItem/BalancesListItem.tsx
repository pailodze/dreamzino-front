import {FC} from "react";
import Image from 'next/image';
import {formatNumber} from "@/shared/helpers/format-number";
import {formatCurrency} from "@/shared/helpers/format-currency";
import {toKebabCase} from "@/shared/helpers/to-kebab-case.helper";
import {usePathname} from "@/i18n/navigation";
import {Button} from "@heroui/button";
import clsx from "clsx";

interface Props {
    cryptoCurrencyName: string;
    balance: number;
    digitsInfo: string;
    usdEquivalent: number;
    onSelect: (shortName: string) => void;
    shortName: string;
    isActive: boolean;
}

const BalancesListItem: FC<Props> = (props) => {
    const imageSrc = `/icons/crypto/${toKebabCase(props.cryptoCurrencyName)}.svg`;
    const pathname = usePathname();
    const isInGame = pathname.startsWith('/game/');

    return (
        <Button
            className={clsx("flex items-center p-2 rounded-[4px] data-[hover=true]:bg-[#FFFFFF14] justify-between cursor-pointer min-h-10 min-w-0 h-10  flex-shrink-0", {
                'bg-transparent': !props.isActive,
                'bg-[#FFFFFF14]': props.isActive
            })}
            onPress={() => props.onSelect(props.cryptoCurrencyName)}
        >
            <div className="flex items-center gap-3">
                <Image src={imageSrc} alt={`${props.cryptoCurrencyName} Icon`} width={24} height={24}/>
                <span
                    className="font-gilroy font-semibold leading-[16px] text-[#F9F9F9] text-[16px]">{props.shortName}</span>
            </div>
            <div className="flex items-center gap-1">
                {isInGame ? (
                    <span className="font-gilroy text-[14px] leading-[16px] text-[#F9F9F9]">In Game</span>
                ) : (
                    <>
                        <span
                            className="font-gilroy font-semibold text-[14px] leading-[16px] text-[#F9F9F9]">{formatNumber(props.balance, props.digitsInfo)}</span>
                        <span className="font-gilroy font-medium text-[14px] leading-[16px] text-[#F9F9F9B3]">=</span>
                        <span
                            className="font-gilroy font-medium text-[14px] leading-[16px] text-[#F9F9F9B3]">{formatCurrency(props.usdEquivalent)}</span>
                    </>
                )}
            </div>
        </Button>
    )
}

export default BalancesListItem;