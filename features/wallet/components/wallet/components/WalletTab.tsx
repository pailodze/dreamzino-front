"use client";

import { Tab, Tabs } from "@heroui/tabs";
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
import clsx from "clsx";
import { WALLET_TABS_CONSTANT } from "@/features/wallet/components/wallet/constants/wallet-tabs.constant";
import useWalletStore from "@/features/wallet/stores/wallet";
import { WalletTabEnum } from "@/features/wallet/components/wallet/types/enums/wallet-tab.enum";
import {useTranslations} from "next-intl";

const WalletTab = () => {
  const t = useTranslations();
  const { activeTab, setActiveTab } = useWalletStore();

  return (
    <div className="flex w-full flex-col">
      <Tabs
        selectedKey={activeTab}
        onSelectionChange={(key) =>
          setActiveTab(key.toString() as WalletTabEnum)
        }
        classNames={{
          tabContent: "text-text-secondary",
          cursor: "bg-main-primary",
          tabList: "gap-0.5 p-0",
          tab: "h-10 p-3",
        }}
        size="lg"
        variant="light"
        radius="lg"
        color="secondary"
        aria-label="Tabs variants"
      >
        {WALLET_TABS_CONSTANT.map((tab) => (
          <Tab
            key={tab.key}
            title={
              <Typography
                className={clsx("text-text-secondary", {
                  "!text-text-primary": activeTab === tab.key,
                })}
                type={TypographyTypeEnum.ButtonPrimarySecondSemiBold}
                htmlTag={TypographyHtmlTagEnum.Span}
              >
                {t(tab.title)}
              </Typography>
            }
          />
        ))}
      </Tabs>
    </div>
  );
};

export default WalletTab;
