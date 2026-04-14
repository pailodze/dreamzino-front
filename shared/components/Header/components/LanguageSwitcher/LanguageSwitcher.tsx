"use client";
import LanguageItemFlag from "@/shared/components/Header/components/LanguageItemFlag/LanguageItemFlag";
import { routing } from "@/i18n/routing";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/dropdown";
import LanguageItem from "@/shared/components/Header/components/LanguageItem/LanguageItem";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useTransition } from "react";
import { useParams } from "next/navigation";
import { useLocale } from "next-intl";

const LanguageSwitcher = () => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();
  const params = useParams();
  const locale = useLocale();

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

  return (
    <>
      <Dropdown className="max-w-[192px] bg-gray-700">
        <DropdownTrigger>
          <div className="flex items-center justify-center">
            <button
              type="button"
              aria-label="Select language"
              className="transition-all duration-100 hover:shadow-lg hover:shadow-purple-500/50 hover:bg-gradient-to-r hover:from-purple-500 hover:via-purple-600 hover:to-purple-700 inline-flex items-center text-gray-900 dark:text-white hover:bg-gray-50 font-medium rounded-lg text-sm px-2 my-2 md:px-2.5 md:py-2.5 dark:hover:text-white dark:hover:bg-gray-700"
            >
              <LanguageItemFlag language={locale} />
              <svg
                className="ml-1 md:ml-1.5 w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                ></path>
              </svg>
            </button>
          </div>
        </DropdownTrigger>
        <DropdownMenu>
          {routing.locales.map((locale) => (
            <DropdownItem
              isDisabled={isPending}
              onPress={() => onSelectChange(locale)}
              key={locale}
              textValue={locale}
              classNames={{
                base: "data-[hover=true]:bg-gray-600",
              }}
            >
              <LanguageItem language={locale} />
            </DropdownItem>
          ))}
        </DropdownMenu>
      </Dropdown>
    </>
  );
};

export default LanguageSwitcher;
