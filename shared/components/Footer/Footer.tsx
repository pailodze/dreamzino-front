import { Link } from "@/i18n/navigation";
import Menu from "@/shared/components/Footer/components/Menu/Menu";
import PaymentMethods from "@/shared/components/Footer/components/PaymentMethods/PaymentMethods";
import ProvidersCarousel from "@/shared/components/Footer/components/ProvidersCarousel/ProvidersCarousel";
import { providersService } from "@/shared/services/providers.service";
import Image from "next/image";
import { cookies } from "next/headers";
import { hasUtmParamsFromCookieStore } from "@/shared/utils/utm.utils";

const Footer = async () => {
  const cookieStore = await cookies();
  const hasUtm = hasUtmParamsFromCookieStore(cookieStore);
  const providers = await providersService.getProviders(undefined, undefined, hasUtm);

  return (
    <footer data-layout="footer" className="w-full bg-card">
      <div className="max-w-content mx-auto px-4 lg:px-8 pt-8 pb-8 flex flex-col gap-8">
        {/* Providers */}
        <ProvidersCarousel providers={providers?.data ?? []} />

        {/* Footer links */}
        <Menu />

        {/* Payment methods */}
        <PaymentMethods />

        {/* Partners */}
        <div className="flex flex-col gap-4">
          <h3 className="font-alexandria font-semibold text-[18px] text-white">Partners</h3>
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            {providers?.data?.slice(0, 10).map((provider) => (
              <div
                key={`partner-${provider.id}`}
                className="flex items-center justify-center h-[52px] px-4 shrink-0"
              >
                <Image
                  width={100}
                  height={52}
                  className="w-auto max-h-[28px] object-contain opacity-50"
                  src={provider.imageUrl}
                  alt={provider.name}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 pt-4 border-t border-secondary-stroke">
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-alexandria font-semibold text-[18px] text-white">18+</span>
            <span className="font-montserrat text-[16px] text-text-primary">All rights reserved</span>
          </div>
          <span className="font-montserrat text-[14px] text-secondary">
            LLC &ldquo;Dreamzino&rdquo; Licensed and regulated by the Government of Curaçao under License No. 8048/JAZ.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
