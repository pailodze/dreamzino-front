import { SOCIAL_ICON_ITEMS } from "@/shared/components/Footer/components/SocialIconsBar/constants/social-icon-items.constant";
import SocialIconItem from "@/shared/components/Footer/components/SocialIconsBar/components/SocialIconItem/SocialIconItem";

const SocialIconsBar = () => (
  <div className={"flex items-center justify-center gap-2"}>
    {SOCIAL_ICON_ITEMS.map((socialIconItem) => (
      <SocialIconItem
        key={socialIconItem.href}
        href={socialIconItem.href}
        icon={socialIconItem.icon}
      />
    ))}
  </div>
);
export default SocialIconsBar;
