import React, {Dispatch, FC, SetStateAction} from "react";
import {Switch} from "@heroui/switch";
import {TypographyTypeEnum} from "@/shared/components/Typography/types/enums/typography-type.enum";
import {TypographyHtmlTagEnum} from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import Typography from "@/shared/components/Typography/Typography";
import {useTranslations} from "next-intl";

interface Props {
  shouldShowReadNotifications: boolean;
  setShouldShowReadNotifications: Dispatch<SetStateAction<boolean>>;
}

const NotificationShowReadTrigger: FC<Props> = (props) => {
  const onChange = () => {
    props.setShouldShowReadNotifications((prevState) => !prevState);
  }
  const t = useTranslations();


  return (
      <div className="flex items-center gap-4 cursor-pointer select-none">
        <Typography
            color="text-text-primary"
            type={TypographyTypeEnum.TextActionMedium}
            htmlTag={TypographyHtmlTagEnum.Span}
        >
          {t('common.showRead')}
        </Typography>
        <Switch
            onChange={onChange}
            classNames={{
              wrapper:
                  "w-9 h-5 px-0.5 bg-icon-secondary group-data-[selected=true]:bg-components-green-color",
              thumb: "w-4 h-4 group-data-[selected=true]:!ml-4 bg-[#FAFAFA]",
            }}
        />
      </div>
  );
};

export default NotificationShowReadTrigger;
