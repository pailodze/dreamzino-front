import { BasicToast } from "@/features/notifications/stores";
import { FC } from "react";

interface Props {
  toast: BasicToast;
}

const Toast: FC<Props> = (props) => {
  // TODO: Build Custom Toasts And Transfer From Hero Ui To Custom Toasts

  return (
    <div>
      {props.toast.title}
      {props.toast.description}
      {props.toast.type}
    </div>
  );
};

export default Toast;
