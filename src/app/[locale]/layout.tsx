import "../globals.scss";
import React, {ReactNode} from "react";
import {Alexandria, Montserrat} from "next/font/google";
import {setRequestLocale} from "next-intl/server";
import {Locale} from "next-intl";
import {HeroUIProvider} from "@heroui/system";
import {headers} from "next/headers";
import {IParams} from "@/shared/types/interfaces/params.interface";
import {serializeMetadata} from "@/shared/helpers/seralize-metadata";
import {ToastProvider} from "@heroui/toast";
import {Viewport} from "next";
import {seoConfiguratorService} from "@/shared/services/seo-configurator.service";
import IntlErrorHandlingProvider from "@/shared/providers/IntlErrorHandlingProvider";
import Script from "next/script";
import ScrollRestoration from "@/shared/components/ScrollRestoration/ScrollRestoration";
import dynamic from "next/dynamic";
const IntercomProvider = dynamic(() => import("@/shared/components/IntercomProvider/IntercomProvider"));

type Props = {
  children: ReactNode;
  params: Promise<{ locale: Locale }>;
};

const alexandria = Alexandria({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-alexandria",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

const NO_META_UPDATE_URLS = [
  {url: "game", withParam: false},
  {url: "promotions", withParam: true},
  {url: "style-guide"},
];

const checkBlacklistedUrls = (url: string, slug: string) => {
  return NO_META_UPDATE_URLS.some(
    (u) => u.url.startsWith(url) && (u.withParam ? !!slug : true),
  );
};

export async function generateMetadata({
                                         params,
                                       }: IParams<{ locale: string }>) {
  const headerStore = await headers();
  const {locale} = await params;
  const pathName = headerStore.get("x-pathname");

  // Ensure the hostname has a protocol for valid URL construction
  const hostname = process.env.NEXT_PUBLIC_WEBSITE_HOSTNAME || 'localhost:3000';
  const metadataBase = new URL(
    hostname.startsWith('http://') || hostname.startsWith('https://')
      ? hostname
      : `http://${hostname}`
  );

  if (pathName) {
    const urlSegment = pathName.split("/")[2];
    const url = urlSegment || "/"; // Use "/" for homepage when no URL segment
    const slug = pathName.split("/")?.[3];
    const shouldNotUpdateMetadata = checkBlacklistedUrls(urlSegment, slug);
    if (shouldNotUpdateMetadata) {
      return { metadataBase };
    }
    const metadata = await seoConfiguratorService.getMetadata(
      "url",
      {url},
      locale,
    );
    return {
      metadataBase,
      ...serializeMetadata(metadata.data),
      index: false,
      follow: false,
    };
  }

  return {
    metadataBase,
    title:
      "MBC: Premier Destination for the Ultimate Online Crypto Casino Experience",
    description:
      "Top-tier crypto casino gaming with esports betting, a full sportsbook, and 10,000+ thrilling slot games. Play securely with Bitcoin, Ethereum, USDT, and more",
    keywords:
      "mcb, crypto casino, mcb casino, crypto gambling, trx casino, bitcoin casino, eth casino, tron casino, tron gambling, bitcoin gambling, mcb online casino gambling, mcb online casino gambling site, mcb online casino gambling website, mcb online casino gambling platform, mcb online casino gambling platform, mcb online casino gambling site, mcb online casino gambling website, mcb online casino gambling platform, mcb online casino gambling platform, mcb online casino gambling site, mcb online casino gambling website, mcb online casino gambling platform, mcb online casino gambling platform, mcb online casino gambling site, mcb online casino gambling website, mcb online casino gambling platform, mcb online casino gambling platform",
    openGraph: {
      title: "MBC: Premier Destination for the Ultimate Online Crypto Casino Experience",
      description: "Top-tier crypto casino gaming with esports betting, a full sportsbook, and 10,000+ thrilling slot games. Play securely with Bitcoin, Ethereum, USDT, and more",
      images: ",",
    },
  };
}


export const viewport: Viewport = {width: 'device-width', initialScale: 1, maximumScale: 1, viewportFit: "cover", userScalable: false,};

export default async function LocaleLayout({children, params}: Props) {
  const props = await params;
  let messages;

  try {
    messages = (await import(`../../../messages/${props.locale}.json`)).default;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (_err) {
  }

  setRequestLocale(props.locale);
  return (
    <html lang={props.locale} className={`${alexandria.variable} ${montserrat.variable} bg-[#0C0D12]`}>
    <head>
    </head>
    <body
      className="antialiased bg-background font-montserrat dark"
    >
    {/* Google Tag Manager - defer until user interaction or 5s */}
    <Script
      id="gtm-script"
      strategy="lazyOnload"
      dangerouslySetInnerHTML={{
        __html: `(function() {
          var loaded = false;
          function loadGTM() {
            if (loaded) return;
            loaded = true;
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5HS9Z9K6');
          }
          // Load on first user interaction or after 5 seconds
          var events = ['scroll', 'click', 'touchstart'];
          events.forEach(function(e) {
            window.addEventListener(e, loadGTM, { once: true, passive: true });
          });
          setTimeout(loadGTM, 5000);
        })();`,
      }}
    />
    {/* Google Tag Manager (noscript) */}
    <noscript>
      <iframe
        src="https://www.googletagmanager.com/ns.html?id=GTM-5HS9Z9K6"
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
      />
    </noscript>
    {/* Microsoft Clarity - defer until user interaction or 5s */}
    <Script
      id="clarity-script"
      strategy="lazyOnload"
      dangerouslySetInnerHTML={{
        __html: `(function() {
          var loaded = false;
          function loadClarity() {
            if (loaded) return;
            loaded = true;
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "v0vzl5kx4s");
          }
          // Load on first user interaction or after 5 seconds
          var events = ['scroll', 'click', 'touchstart'];
          events.forEach(function(e) {
            window.addEventListener(e, loadClarity, { once: true, passive: true });
          });
          setTimeout(loadClarity, 5000);
        })();`,
      }}
    />
    {/* PraxisGate HPF SDK for fiat deposits */}
    <Script
      id="praxis-gate"
      src={`${process.env.NEXT_PUBLIC_IS_STAGING === "true" ? "https://cdn-pci.cashier-test.com" : "https://cdn.praxisgate.com"}/PraxisGate.js?t=${Date.now()}`}
      strategy="lazyOnload"
    />
    {/* Mifinity payment widget */}
    <Script
      id="mifinity-widget"
      src={`${process.env.NEXT_PUBLIC_IS_STAGING === "true" ? "https://demo.mifinity.com" : "https://www.mifinity.com"}/widgets/sgpg.js`}
      strategy="lazyOnload"
    />
    {/* Klyme open banking widget */}
    <Script
      id="klyme-widget"
      src={`${process.env.NEXT_PUBLIC_IS_STAGING === "true" ? "https://widget.klyme.io/test.js" : "https://widget.klyme.io/prod.js"}`}
      strategy="lazyOnload"
    />
        <IntlErrorHandlingProvider locale={props.locale} messages={messages}>
          <HeroUIProvider>
          <ScrollRestoration />
          <ToastProvider placement="top-center" toastProps={{ classNames: { base: 'lg:mt-[44px]' }}} />
          {children}
          {/* <CookiePolicy/> */}
          <IntercomProvider />
          </HeroUIProvider>
        </IntlErrorHandlingProvider>
    </body>
    </html>
  );
}
