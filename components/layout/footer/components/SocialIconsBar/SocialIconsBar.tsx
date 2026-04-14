import { SOCIAL_ICON_ITEMS } from "@/components/layout/footer/components/SocialIconsBar/constants/social-icon-items";
import SocialIconItem from "@/components/layout/footer/components/SocialIconsBar/components/SocialIconItem";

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
