import { ISelectItem } from "@/features/profile/types/select-item";

export interface IFilterItem {
  queryParamName: string;
  label: string;
  selectItems: ISelectItem[];
}
