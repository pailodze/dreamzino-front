import { IBase } from "@/types/base";
import { NotificationTypeEnum } from "@/types/enums/notification-type";

type NotificationData = { [k: string]: any } | null | never;

export interface INotification<T extends NotificationData = never> extends IBase {
  title: string;
  content: string;
  viewed: boolean;
  type: NotificationTypeEnum;
  data: T;
  createdAt: string;
  url?: string;
}
