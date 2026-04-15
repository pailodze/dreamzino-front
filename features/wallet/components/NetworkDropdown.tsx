import {Select, SelectItem} from "@heroui/select";
import {Key} from "react";
import useWalletStore from "@/features/wallet/stores/wallet";
import ChevronDownIcon from "@/components/ui/icons/ChevronDownIcon";
import clsx from "clsx";

type SharedSelection = "all" | Set<Key>;


const NetworkDropdown = () => {
    const {
        setSelectedCryptoNetworkName,
        selectedCryptoNetworkName,
        cryptoNetworks,
    } = useWalletStore();

    const onSelectionChange = (key: string) => {
        if (!key || key === selectedCryptoNetworkName) return;
        setSelectedCryptoNetworkName(key);
    };

    const handleChange = (keys: SharedSelection) => {
        const selectedKey =
            keys instanceof Set ? keys.values().next().value ?? "" : keys;
        onSelectionChange(selectedKey.toString());
    };

    return (
        <div className="flex flex-col gap-1 w-full">
            <label className="font-gilroy text-[14px] leading-[20px] text-white font-semibold">Choose Coin
                Network</label>
            <Select
                aria-label="Choose coin network"
                isVirtualized={false}
                selectedKeys={[selectedCryptoNetworkName]}
                classNames={{
                    trigger: 'group min-h-[44px] h-[44px] bg-elevation-dark data-[hover=true]:!bg-elevation-dark rounded-[8px] border-1 border-transparent transition-colors duration-200 data-[open=true]:!border-primary',
                    selectorIcon: 'w-6 h-6 transition-transform duration-200 group-data-[open=true]:rotate-180',
                    popoverContent: 'bg-elevation-dark p-0 rounded-[8px]',
                    listbox: 'p-2'
                }}
                renderValue={() => {
                    return (
                        <span
                            className="font-gilroy font-medium text-[14px] leading-[18px] text-[#FFFFFFCC]">{selectedCryptoNetworkName}</span>
                    );
                }}
                onSelectionChange={handleChange}
                selectionMode="single"
                selectorIcon={<ChevronDownIcon color='#F9F9F980'
                                               className="w-6 h-6 flex-shrink-0 [&_path]:w-6 [&_path]:h-6"/>}
            >
                {cryptoNetworks.map((network) => {
                    return (
                        <SelectItem
                            key={network.name}
                            textValue={network.name}
                            className="p-3 data-[hover=true]:!bg-elevation data-[focus=true]:!bg-elevation min-h-[42px] rounded-[4px] flex items-center font-gilroy text-[14px] leading-[18px] text-[#FFFFFFCC]"
                            hideSelectedIcon
                        >
                            {network.name}
                        </SelectItem>
                    )
                })}
            </Select>
        </div>
    );
};

export default NetworkDropdown;
