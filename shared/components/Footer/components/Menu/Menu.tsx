import { MENU_ITEMS_CONSTANT } from "@/shared/components/Footer/components/Menu/constants/menu-items";
import MenuItem from "@/shared/components/Footer/components/Menu/components/MenuItem/MenuItem";

const Menu = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
      {MENU_ITEMS_CONSTANT.map((item, idx) => (
        <MenuItem item={item} key={`${item.name}-${idx}`} />
      ))}
    </div>
  );
};

export default Menu;
