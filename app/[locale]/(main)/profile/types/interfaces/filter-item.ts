import { ISelectItem } from "@/app/[locale]/(main)/profile/types/interfaces/select-item";

export interface IFilterItem {
  queryParamName: string;
  label: string;
  selectItems: ISelectItem[];
}
