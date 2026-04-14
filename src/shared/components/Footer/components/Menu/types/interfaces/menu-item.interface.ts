import { ISubMenuItem } from "@/shared/components/Footer/components/Menu/types/interfaces/sub-menu-item.interface";

export interface IMenuItem {
  name: string;
  subMenu: ISubMenuItem[];
}
