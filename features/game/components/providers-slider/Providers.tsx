import { Suspense } from "react";
import { providersService } from "@/features/game/services/providers";
import ProvidersSlider from "./ProvidersSlider";
import ProvidersSliderSkeleton from "./ProvidersSliderSkeleton";
import { cookies } from "next/headers";
import { hasUtmParamsFromCookieStore } from "@/lib/utm";

const ProvidersContent = async () => {
  const cookieStore = await cookies();
  const hasUtm = hasUtmParamsFromCookieStore(cookieStore);
  const providers = await providersService.getProviders(undefined, undefined, hasUtm);
  return <ProvidersSlider providers={providers.data ?? []} />;
};

const Providers = () => {
  return (
    <Suspense fallback={<ProvidersSliderSkeleton />}>
      <ProvidersContent />
    </Suspense>
  );
};

export default Providers;