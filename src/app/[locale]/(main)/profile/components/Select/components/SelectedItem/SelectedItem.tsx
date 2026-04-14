import { FC } from "react";
import Image from "next/image";

interface Props {
  label: string;
  imageSrc?: string;
}

const SelectedItem: FC<Props> = (props) => {
  return (
    <div className="flex items-center gap-2">
      {props?.imageSrc && (
        <Image src={props.imageSrc} alt={""} width={20} height={20} />
      )}
      <span className="font-gilroy font-medium text-[14px] leading-[16px] text-white">
        {props.label}
      </span>
    </div>
  );
};


export default SelectedItem;