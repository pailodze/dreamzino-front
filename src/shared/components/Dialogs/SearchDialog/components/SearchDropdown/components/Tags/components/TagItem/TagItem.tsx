"use client";
import { FC } from "react";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import useSearchStore from "@/shared/stores/search.store";
import dynamic from "next/dynamic";

interface Props {
  title: string;
  slug: string;
  showRemoveIcon?: boolean;
}

const RemoveButton = dynamic(
  () =>
    import(
      "@/shared/components/Dialogs/SearchDialog/components/SearchDropdown/components/Tags/components/TagItem/components/RemoveButton/RemoveButton"
    ),
  {
    ssr: false,
  },
);

const TagItem: FC<Props> = (props) => {
  const { addTag } = useSearchStore();
  const showRemoveIcon = props.showRemoveIcon ?? false;

  const onClick = () => {
    addTag({ name: props.title, slug: props.slug });
  };

  return (
    <div
      className="p-2 bg-button-secondary rounded-lg w-fit cursor-pointer min-w-[100px] max-w-[157px] flex items-center justify-between gap-1"
      onClick={onClick}
    >
      <Typography
        type={TypographyTypeEnum.LabelFiveSemiBold}
        htmlTag={TypographyHtmlTagEnum.Div}
        className="!text-text-contrast"
      >
        {props.title}
      </Typography>
      {showRemoveIcon && <RemoveButton tagSlug={props.slug} />}
    </div>
  );
};

export default TagItem;
