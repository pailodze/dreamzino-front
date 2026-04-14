import { ISubMenuItem } from "@/components/layout/footer/components/Menu/types/interfaces/sub-menu-item.interface";

export interface IMenuItem {
  name: string;
  subMenu: ISubMenuItem[];
}
