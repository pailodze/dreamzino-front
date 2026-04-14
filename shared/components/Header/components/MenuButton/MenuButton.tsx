'use client';
import useSideMenuStore from "@/shared/stores/side-menu.store";
import HamburgerIcon from "@/shared/components/Icons/HamburgerIcon";
import SidebarCloseIcon from "@/shared/components/Icons/SidebarCloseIcon";

const MenuButton = () => {
    const { toggle, isOpen } = useSideMenuStore()

    return (
        <button
            onClick={toggle}
            className="flex items-center justify-center w-[58px] h-full shrink-0 cursor-pointer"
            aria-label="Toggle menu"
        >
            {isOpen ? <SidebarCloseIcon /> : <HamburgerIcon />}
        </button>
    )
}

export default MenuButton;
