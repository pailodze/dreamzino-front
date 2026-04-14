import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
import { FC } from "react";

interface Props {
  onClearSearchHistoryClick: () => void;
  searchHistoryCount: number;
}

const ClearSearch: FC<Props> = (props) => {
  return (
    <div onClick={props.onClearSearchHistoryClick}>
      <Typography
        className="cursor-pointer"
        type={TypographyTypeEnum.BodyThreeMedium}
        htmlTag={TypographyHtmlTagEnum.Div}
      >
        Clear history ({props.searchHistoryCount})
      </Typography>
    </div>
  );
};

export default ClearSearch;
