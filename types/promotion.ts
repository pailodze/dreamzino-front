import { IBase } from "@/types/base";
import { IFile } from "@/types/file";
import {PromotionTypeEnum} from "@/types/enums/promotion-type";

export interface IPromotion extends IBase {
  slug: string;
  title: string;
  imageTitle: string;
  imageSubtitle: string
  name: string;
  image: IFile;
  action: PromotionTypeEnum;
  actionValue: string;
  buttonLabel: string;
  content: string
}
