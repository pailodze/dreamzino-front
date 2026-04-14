import { Dispatch, FC, SetStateAction } from "react";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import clsx from "clsx";
import { NotificationsTypeEnum } from "@/shared/components/Header/components/Notifications/components/types/enam/notifications-read-more-button";
import {useTranslations} from "next-intl";

interface Props {
  activeTab: NotificationsTypeEnum;
  setActiveTab: Dispatch<SetStateAction<NotificationsTypeEnum>>;
}

const NotificationToggleButton: FC<Props> = (props) => {
  const t = useTranslations();
  return (
    <div className="bg-surface-contrast-black-35 rounded-xl px-1">
      <div className="flex w-full p-1">
        {Object.values(NotificationsTypeEnum).map((btn) => (
          <button
            key={btn}
            onClick={() => props.setActiveTab(btn)}
            className={clsx(
              "w-[140px] h-8 rounded-lg",
              props.activeTab === btn
                ? "bg-button-secondary text-white"
                : "text-text-secondary",
            )}
          >
            <Typography
              type={TypographyTypeEnum.LabelTwoMedium}
              htmlTag={TypographyHtmlTagEnum.Span}
            >
              {t(btn)}
            </Typography>
          </button>
        ))}
      </div>
    </div>
  );
};

export default NotificationToggleButton;
