"use client";

import { FC, useEffect, useState, useMemo } from "react";
import { IDialogProps } from "@/shared/types/interfaces/dialog-props.interface";
import { useViewport } from "@/shared/hooks/use-viewport-hook";
import Dialog from "@/shared/components/Dialogs/Dialog";
import Drawer from "@/shared/components/Drawers/Drawer";
import { IWager } from "@/shared/types/interfaces/wager.interface";
import { WagerStatusEnum } from "@/shared/types/enums/wager-status.enum";
import { userService } from "@/shared/services/user.service";
import { dictionariesService } from "@/shared/services/dictionaries.service";
import { ICryptoCurrency } from "@/shared/types/interfaces/crypto-currency.interface";
import WagerCard from "@/app/[locale]/(main)/profile/rollovers/components/WagerCard";
import NothingHere from "@/shared/components/NothingHere/NothingHere";

interface LockedFundsDialogProps extends IDialogProps {
    cryptoName?: string;
}

const LockedFundsDialog: FC<LockedFundsDialogProps> = (props) => {
    const { isMobile } = useViewport();
    const [wagers, setWagers] = useState<IWager[]>([]);
    const [loading, setLoading] = useState(true);
    const [currencies, setCurrencies] = useState<ICryptoCurrency[]>([]);
    const [selectedStatus, setSelectedStatus] = useState<string>("");
    const [selectedCurrency, setSelectedCurrency] = useState<string>(props.cryptoName ?? "");

    useEffect(() => {
        dictionariesService.getCryptoCurrencies().then((res) => {
            setCurrencies(res.data ?? []);
        });
    }, []);

    useEffect(() => {
        if (props.isOpen) {
            setLoading(true);
            setSelectedCurrency(props.cryptoName ?? "");
            userService.getUserWagers({ size: 50 }).then((res) => {
                setWagers(res.data ?? []);
                setLoading(false);
            });
        }
    }, [props.isOpen]);

    const filteredWagers = useMemo(() => {
        return wagers.filter((w) => {
            if (selectedStatus && w.status !== selectedStatus) return false;
            if (selectedCurrency) {
                const wagerCrypto = w.cryptoCurrencyName ?? w.transaction?.cryptoCurrency?.name;
                if (!wagerCrypto || wagerCrypto !== selectedCurrency) return false;
            }
            return true;
        });
    }, [wagers, selectedStatus, selectedCurrency]);

    const selectClass = "px-2 py-1.5 bg-elevation-dark text-white text-[12px] leading-[16px] font-gilroy font-medium rounded-md border-none outline-none appearance-none cursor-pointer";

    const content = (
        <div className="flex flex-col gap-3">
            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                <select
                    className={selectClass}
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                >
                    <option value="">All Statuses</option>
                    <option value={WagerStatusEnum.Active}>Active</option>
                    <option value={WagerStatusEnum.Success}>Completed</option>
                    <option value={WagerStatusEnum.Forfeited}>Canceled</option>
                    <option value={WagerStatusEnum.Expired}>Expired</option>
                </select>
                <select
                    className={selectClass}
                    value={selectedCurrency}
                    onChange={(e) => setSelectedCurrency(e.target.value)}
                >
                    <option value="">All Currencies</option>
                    {currencies.map((c) => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                </select>
            </div>

            {/* Cards */}
            {loading ? (
                <div className="flex flex-col gap-3">
                    {[1, 2].map((i) => (
                        <div key={i} className="h-[187px] w-full rounded-xl bg-elevation-dark animate-pulse" />
                    ))}
                </div>
            ) : filteredWagers.length === 0 ? (
                <NothingHere />
            ) : (
                filteredWagers.map((wager) => <WagerCard key={wager.id} wager={wager} />)
            )}
        </div>
    );

    if (isMobile) {
        return (
            <Drawer title="Locked Funds" {...props}>
                {content}
            </Drawer>
        );
    }

    return (
        <Dialog
            title="Locked Funds"
            size="xl"
            className="max-w-[520px]"
            {...props}
        >
            {content}
        </Dialog>
    );
};

export default LockedFundsDialog;
