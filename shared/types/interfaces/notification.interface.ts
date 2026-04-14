import { IBase } from "@/shared/types/interfaces/base.interface";
import { NotificationTypeEnum } from "@/shared/types/enums/notification-type.enum";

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
