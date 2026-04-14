'use client';
import AppleIcon from "@/components/ui/icons/AppleIcon";
import StoreDownloadCard from "@/features/dialogs/components/dialogs/TwoFactorAuthenticationDialog/components/StoreDownloadCard/StoreDownloadCard";
import AndroidIcon from "@/components/ui/icons/AndroidIcon";
import { useTranslations } from "next-intl";

const iconProps = {
  width: "32",
  height: "32",
};

const StoreDownloadCards = () => {
  const t = useTranslations();

  const items = [
    {
      icon: <AppleIcon {...iconProps} />,
      href: "https://apps.apple.com/us/app/google-authenticator/id388497605",
      title: t('security.appStore'),
    },
    {
      icon: <AndroidIcon {...iconProps} />,
      href: "https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2&hl=en",
      title: t('security.playStore'),
    },
  ];

  return (
    <div className="flex gap-2">
      {items.map((item) => (
        <StoreDownloadCard
          key={item.href}
          href={item.href}
          icon={item.icon}
          title={item.title}
        />
      ))}
    </div>
  );
};

export default StoreDownloadCards;
