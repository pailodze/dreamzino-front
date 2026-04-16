import { useRouter, usePathname } from "@/i18n/navigation";
import { useTransition } from "react";
import { useParams } from "next/navigation";
import {routing} from "@/i18n/routing";
import {useTranslations} from "next-intl";
import {useLocale} from "next-intl";

    const  useLanguageSwitcher = () => {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const pathname = usePathname();
    const params = useParams();
    const locale = useLocale();
    const t = useTranslations("languageSwitcher");

    const LOCALE_TO_FLAG: Record<string, string> = {
        en: "gb",
        ja: "jp",
        zh: "cn",
        da: "dk",
    };

    const locales = routing.locales.map((locale) => ({
            key: locale,
            flag: `/icons/flags/${LOCALE_TO_FLAG[locale] ?? locale}.png`,
            label: t(locale),
        }));

    function onSelectChange(locale: string) {
        startTransition(() => {
            router.replace(
                // @ts-expect-error -- TypeScript will validate that only known `params`
                // are used in combination with a given `pathname`. Since the two will
                // always match for the current route, we can skip runtime checks.
                { pathname, params },
                { locale },
            );
        });
    }

    return { onSelectChange, isPending, locales, locale};
}

export default useLanguageSwitcher;
