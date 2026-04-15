import {FC} from "react";
import {providersService} from "@/features/game/services/providers";
import ProvidersPageClient from "@/features/providers/components/providers-page-client/ProvidersPageClient";

const ProvidersPage: FC = async () => {
    const [casinoRes, liveCasinoRes] = await Promise.all([
        providersService.getProviders(["slots"]),
        providersService.getProviders(["live-casino"]),
    ]);

    return (
        <ProvidersPageClient
            casinoProviders={casinoRes.data ?? []}
            liveCasinoProviders={liveCasinoRes.data ?? []}
        />
    );
};

export default ProvidersPage;
