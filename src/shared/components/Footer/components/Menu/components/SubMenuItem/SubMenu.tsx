import { ISubMenuItem } from "@/shared/components/Footer/components/Menu/types/interfaces/sub-menu-item.interface";
import { FC } from "react";
import { Link } from "@/i18n/navigation";

interface Props {
  subMenuItems: ISubMenuItem[];
}

const SubMenu: FC<Props> = (props) => {
  return (
    <div className="flex flex-col items-start gap-2">
      {props.subMenuItems.map((item, idx) => (
        <Link
          key={idx}
          href={item.href}
          target={item.isExternal ? "_blank" : "_self"}
          className="font-montserrat text-[14px] text-secondary-icon hover:text-white transition-colors"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
};

export default SubMenu;
