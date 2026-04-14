import { IBase } from "@/shared/types/interfaces/base.interface";
import { IFile } from "@/shared/types/interfaces/file.interface";
import {PromotionTypeEnum} from "@/shared/types/enums/promotion-type.enum";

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
