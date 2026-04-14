"use client";
import { FC } from "react";
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag";
import useSearchStore from "@/features/search/stores";
import dynamic from "next/dynamic";

interface Props {
  title: string;
  slug: string;
  showRemoveIcon?: boolean;
}

const RemoveButton = dynamic(
  () =>
    import(
      "@/features/dialogs/components/search-dialog/RemoveButton"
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
