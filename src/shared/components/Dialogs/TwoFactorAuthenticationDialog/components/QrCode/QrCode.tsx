import { FC } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Skeleton } from "@heroui/skeleton";

interface Props {
  authenticatorUrl?: string;
}

const QrCode: FC<Props> = (props) =>
  props?.authenticatorUrl ? (
    <QRCodeCanvas
      value={props.authenticatorUrl}
      size={176}
      className={"rounded-[6px] !w-full !h-full md:!w-[176px] max-h-[311px] p-2.5 bg-white"}
    />
  ) : (
    <Skeleton className={"w-[176px] h-[172px] rounded-xl after:!bg-transparent !bg-transparent backdrop-blur-[50px]"} />
  );

export default QrCode;
