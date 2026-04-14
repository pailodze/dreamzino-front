import { IMenuItem } from "@/shared/components/Footer/components/Menu/types/interfaces/menu-item.interface";
import { FC } from "react";
import SubMenu from "@/shared/components/Footer/components/Menu/components/SubMenuItem/SubMenu";

interface Props {
  item: IMenuItem;
}

const MenuItem: FC<Props> = (props) => {
  return (
    <div className="flex flex-col items-start gap-3">
      <h4 className="font-alexandria font-semibold text-[16px] text-secondary">
        {props.item.name}
      </h4>
      {props.item.subMenu.length > 0 && (
        <SubMenu subMenuItems={props.item.subMenu} />
      )}
    </div>
  );
};

export default MenuItem;
