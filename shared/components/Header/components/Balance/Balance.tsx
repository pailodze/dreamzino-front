'use client'
import {Button} from "@heroui/button";
import {Skeleton} from "@heroui/skeleton";
import Image from 'next/image';
import ChevronDownIcon from "@/shared/components/Icons/ChevronDownIcon";
import PlusIcon from "@/shared/components/Icons/PlusIcon";
import clsx from "clsx";
import {FC, useEffect, useMemo, useRef, useState} from "react";
import {Popover, PopoverContent, PopoverTrigger} from "@heroui/popover";
import BalancesList from "./components/BalancesList/BalancesList";
import {updateCryptoCurrency} from "@/shared/actions/user.actions";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import {toKebabCase} from "@/shared/helpers/to-kebab-case.helper";
import useHeaderStore from "@/shared/stores/header.store";
import {formatNumber} from "@/shared/helpers/format-number";
import {usePathname} from "@/i18n/navigation";
import useAuthStore from "@/shared/stores/auth.store";
import useBalanceStore from "@/shared/stores/balance.store";

const Balance: FC = () => {
    const { user, fetchUser } = useAuthStore();
    const { balances, isLoading, fetchBalances } = useBalanceStore();
    const activeCryptoCurrency = user?.activeCryptoCurrency ?? '';
    const isFrozen = user?.frozen || user?.selfExcluded;

    const [selectedBalanceName, setSelectedBalanceName] = useState(activeCryptoCurrency);
    const [isOpen, setIsOpen] = useState(false);
    const triggerRef = useRef<HTMLDivElement>(null);
    const prevPathnameRef = useRef<string>('');
    const { isScrolled } = useHeaderStore();
    const pathname = usePathname();
    const isInGame = pathname.startsWith('/game/');
    const isSportsbook = pathname.startsWith('/sportsbook');

    const {open} = useDialog();

    useEffect(() => {
        const wasInGame = prevPathnameRef.current.startsWith('/game/');
        if (wasInGame && !isInGame) {
            fetchBalances();
        }
        prevPathnameRef.current = pathname;
    }, [pathname, isInGame, fetchBalances]);

    useEffect(() => {
        if (activeCryptoCurrency) {
            setSelectedBalanceName(activeCryptoCurrency);
        }
    }, [activeCryptoCurrency]);

    const selectedBalance = useMemo(() => balances?.find((balance) => balance.name === selectedBalanceName), [balances, activeCryptoCurrency, selectedBalanceName]);
    const imageSrc = useMemo(() => `/icons/crypto/${toKebabCase(selectedBalanceName)}.svg`, [selectedBalanceName])

    const handleBalanceSelect = async (name: string) => {
        setSelectedBalanceName(name);
        setIsOpen(false);
        await updateCryptoCurrency(name);
        fetchUser();
    };

    const onDepositClick = () => {
        if (isOpen) {
            setIsOpen(false);
        }
        open(DialogsEnum.DepositDialog, {});
    }

    if (isFrozen) return null;

    return (
        <Popover
            isOpen={isOpen}
            placement="bottom-end"
            size="lg"
            onOpenChange={setIsOpen}
            onClose={() => setIsOpen(false)}
            classNames={{
                trigger: "data-[hover=true]:bg-transparent data-[pressed=true]:scale-100 data-[focus-visible=true]:outline-none"
            }}
        >
            <PopoverTrigger className="aria-expanded:scale-[1] aria-expanded:opacity-100 cursor-pointer">
                <div ref={triggerRef}
                     className={clsx("p-2 pl-3 pr-2 flex items-center min-h-10 gap-2 rounded-[8px] transition-colors duration-300", isScrolled ? "bg-elevation-dark" : "bg-elevation md:bg-elevation-dark")}>
                    {isLoading ? (
                        <div className="flex items-center gap-2">
                            <Skeleton className="!bg-[#FFFFFF14] after:!bg-gradient-to-r after:!from-transparent after:!via-[#FFFFFF08] after:!to-transparent w-5 h-5 rounded-full"/>
                            <Skeleton className="!bg-[#FFFFFF14] after:!bg-gradient-to-r after:!from-transparent after:!via-[#FFFFFF08] after:!to-transparent w-16 h-[18px] rounded-[4px]"/>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Image width={20} height={20} src={imageSrc} alt={`${activeCryptoCurrency} Icon`}/>
                            <div className="flex items-center">
                                <span
                                    className="font-gilory font-semibold text-[14px] leading-[18px]">{isInGame ? 'In Game' : isSportsbook ? `$${formatNumber(selectedBalance?.usdEquivalent ?? 0, '1.2-2')}` : formatNumber(selectedBalance?.balance ?? 0, selectedBalance?.digitsInfo)}</span>
                                <ChevronDownIcon
                                    className={clsx("transition-transform duration-200", isOpen && "rotate-180")}/>
                            </div>
                        </div>
                    )}
                    <Button onPress={onDepositClick}
                            className={clsx('w-[28px] h-[28px] p-1 min-w-0 min-h-0 flex items-center justify-center rounded-[6px] bg-greens')}>
                        <PlusIcon className="flex-shrink-0"/>
                    </Button>
                </div>
            </PopoverTrigger>
            <PopoverContent className="bg-transparent p-0 w-[343px]">
                <>
                    <BalancesList selectedBalanceName={selectedBalanceName} onDepositClick={onDepositClick} balances={balances} setSelectedBalanceName={handleBalanceSelect}/>
                </>
            </PopoverContent>
        </Popover>
    );
};

export default Balance;
