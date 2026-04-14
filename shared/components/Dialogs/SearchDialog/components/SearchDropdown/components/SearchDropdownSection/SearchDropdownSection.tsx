import { FC, ReactNode } from "react";
import Heading from "@/shared/components/Heading/Heading";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";

interface Props {
  heading: {
    title: string;
    endContent?: ReactNode;
  };
  children: ReactNode;
}

const SearchDropdownSection: FC<Props> = (props) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <Heading type={HeadingTypeEnum.HeadlineFiveBold} tag={"h5"}>
          {props.heading.title}
        </Heading>
        {props.heading?.endContent}
      </div>
      {props.children}
    </div>
  );
};

export default SearchDropdownSection;
