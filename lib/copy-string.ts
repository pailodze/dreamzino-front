import { addToast } from "@heroui/toast";

export const copyString = (data: string, successAlertText = 'Copied to clipboard') => {
  navigator.clipboard.writeText(data).then(() => {
    addToast({
      color: "success",
      title: successAlertText,
    });
  });
};
