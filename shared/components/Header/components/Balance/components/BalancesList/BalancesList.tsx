import {IBalance} from "@/shared/types/interfaces/balance.interface";
import {FC, useCallback, useMemo, useState} from "react";
import BalancesListItem from "../BalancesListItem/BalancesListItem";
import {Switch} from "@heroui/switch";
import Image from "next/image";
import clsx from "clsx";
import Button from "@/shared/components/Button/Button";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {useTranslations} from "next-intl";

interface Props {
    balances: IBalance[];
    setSelectedBalanceName: (shortName: string) => void;
    selectedBalanceName: string;
    onDepositClick: () => void;
}

const BalancesList: FC<Props> = (props) => {
    const t = useTranslations();
    const [shouldHideZeroBalances, setShouldHideZeroBalances] = useState(() => {
        if (typeof window === "undefined") return false;
        return localStorage.getItem("hide_zero_balances") === "true";
    });

    const handleHideZeroBalancesChange = useCallback((value: boolean) => {
        setShouldHideZeroBalances(value);
        localStorage.setItem("hide_zero_balances", String(value));
    }, []);

    const balances = useMemo(() => {
        let filtered = shouldHideZeroBalances
            ? props.balances.filter((balance) => balance.balance != 0)
            : props.balances;

        return [...filtered].sort((a, b) => {
            if (a.name === "USD") return 1;
            if (b.name === "USD") return -1;
            return 0;
        });
    }, [props.balances, shouldHideZeroBalances]);


    return (
        <div className="flex flex-col gap-4 p-4 bg-elevation rounded-[12px] w-full min-w-[343px] transition-all duration-300">
            <div className={clsx("flex flex-col gap-3 transition-all duration-300", {
                'max-h-[341px] overflow-y-auto scrollbar-hide': balances?.length,
            })}>
                {balances.length ? balances.map((balance) => (
                    <BalancesListItem
                        isActive={props.selectedBalanceName === balance.name}
                        key={balance.shortName}
                        cryptoCurrencyName={balance.name}
                        shortName={balance.shortName}
                        balance={balance.balance}
                        digitsInfo={balance.digitsInfo}
                        usdEquivalent={balance.usdEquivalent}
                        onSelect={props.setSelectedBalanceName}
                    />
                )) : <div className='flex flex-col items-center gap-4'>
                    <Image width={219} height={229} src="/images/set-nickname/wolf.png" alt={'Wolf Image'}/>
                    <p className='font-gilroy font-medium text-center text-[14px] leading-[16px] text-pure-white'>{t('wallet.noBalanceMessage')}</p>
                    <Button variant={ButtonVariantEnum.Primary} size={ButtonSizeEnum.Large} onClick={props.onDepositClick} fullWidth={true}>{t('wallet.topUpFunds')}</Button>
                </div>}
            </div>
            <div className="h-[1px] bg-[#FFFFFF14] w-full"/>
            <div className="flex items-center justify-between">
                <span className="font-gilroy font-medium text-[14px] leading-[16px]">{t('wallet.hideEmptyBalance')}</span>
                <Switch
                    isSelected={shouldHideZeroBalances}
                    onValueChange={handleHideZeroBalancesChange}
                    classNames={{
                        wrapper:
                            "w-[43px] h-6 px-1 bg-icon-secondary group-data-[selected=true]:bg-greens bg-elevation-dark",
                        thumb: "w-4 h-4 group-data-[selected=true]:ml-[19px] bg-pure-white",
                    }}
                />
            </div>
        </div>
    )
}

export default BalancesList;