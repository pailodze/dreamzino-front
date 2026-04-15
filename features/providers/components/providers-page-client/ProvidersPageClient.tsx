"use client";
import {FC, useState, useMemo} from "react";
import Image from "next/image";
import {Link, useRouter} from "@/i18n/navigation";
import {useTranslations} from "next-intl";
import {IProvider} from "@/types/provider";
import {SearchIcon} from "@/features/home/components/category-tabs/icons";

interface Props {
    casinoProviders: IProvider[];
    liveCasinoProviders: IProvider[];
}

type Tab = "casino" | "live-casino";
type SortKey = "name" | "count";

const ProvidersPageClient: FC<Props> = ({casinoProviders, liveCasinoProviders}) => {
    const t = useTranslations("home");
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<Tab>("casino");
    const [search, setSearch] = useState("");
    const [sortKey, setSortKey] = useState<SortKey>("name");

    const sourceProviders = activeTab === "casino" ? casinoProviders : liveCasinoProviders;

    const visibleProviders = useMemo(() => {
        const filtered = sourceProviders.filter((p) =>
            p.name.toLowerCase().includes(search.toLowerCase()),
        );
        if (sortKey === "count") {
            return [...filtered].sort((a, b) => (b.gameCount ?? 0) - (a.gameCount ?? 0));
        }
        return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }, [sourceProviders, search, sortKey]);

    return (
        <div className="flex flex-col w-full max-w-content mx-auto px-3 md:px-8 lg:px-16 py-4 md:py-6">
            <button
                type="button"
                onClick={() => router.back()}
                className="self-start inline-flex items-center gap-1.5 font-gilroy font-medium text-[14px] text-white mb-4"
            >
                <span aria-hidden>‹</span> Back
            </button>
            <div className="flex items-center justify-between gap-2 bg-[#1A1726] rounded-full p-1 mb-3 max-w-[348px] mx-auto md:mx-0">
                {(["casino", "live-casino"] as Tab[]).map((tab) => (
                    <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 h-9 px-4 rounded-full font-gilroy font-semibold text-[14px] transition-colors ${
                            activeTab === tab
                                ? "bg-[#2A2538] text-white"
                                : "text-[#F9F9F9B2] hover:text-white"
                        }`}
                    >
                        {tab === "casino" ? "Casino" : "Live Casino"}
                    </button>
                ))}
            </div>
            <div className="flex items-center gap-2 mb-4">
                <label className="flex items-center gap-2 h-10 px-3 rounded-full bg-[#1A1726] flex-1 max-w-[260px]">
                    <SearchIcon className="w-4 h-4" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search"
                        className="flex-1 bg-transparent border-0 outline-none text-white placeholder:text-[#F9F9F9B2] font-gilroy text-[14px] min-w-0"
                    />
                </label>
                <button
                    type="button"
                    onClick={() => setSortKey((s) => (s === "name" ? "count" : "name"))}
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#1A1726] hover:bg-[#FFFFFF14] transition-colors font-gilroy font-semibold text-[12px] text-white"
                >
                    <span aria-hidden>↕</span>
                    Sort
                </button>
            </div>
            {visibleProviders.length === 0 ? (
                <div className="flex items-center justify-center h-[200px] text-[#F9F9F9B2] font-gilroy">
                    No providers found
                </div>
            ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2">
                    {visibleProviders.map((provider) => (
                        <Link
                            key={provider.id}
                            href={`/providers/${provider.slug}`}
                            className="relative flex flex-col items-center justify-center h-[100px] rounded-[8px] bg-[#1A1726] hover:bg-[#FFFFFF14] transition-colors p-2"
                        >
                            {typeof provider.gameCount === "number" && provider.gameCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 inline-flex items-center justify-center min-w-[24px] h-[18px] px-1.5 rounded-[4px] bg-[#FFFFFF14] text-[10px] font-semibold text-white/70">
                                    {provider.gameCount}
                                </span>
                            )}
                            {provider.imageUrl ? (
                                <Image
                                    src={provider.imageUrl}
                                    alt={provider.name}
                                    width={120}
                                    height={36}
                                    className="object-contain max-w-[80%] max-h-[44px]"
                                />
                            ) : (
                                <span className="font-gilroy font-bold text-[14px] text-white">{provider.name[0]}</span>
                            )}
                            <span className="text-[10px] text-white/60 mt-1 truncate w-full text-center">
                                {provider.name}
                            </span>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProvidersPageClient;
