import React, {FC, ReactNode} from "react";
import Title from "@/components/common/info/components/Title/Title";

interface Props {
  title: string;
  description: string;
  isDescriptionInnerHtml?: boolean;
  className?: string;
  children: ReactNode
}

const DescriptionItem: FC<Props> = (props) => {
  return (
      <div className="flex flex-col justify-center gap-4">
        <Title className={props.className} Title={props.title}/>
        {props.children}
      </div>
  );
};

export default DescriptionItem;
