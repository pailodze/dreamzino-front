'use client';
import useSideMenuStore from "@/store/side-menu";
import HamburgerIcon from "@/components/ui/icons/HamburgerIcon";
import SidebarCloseIcon from "@/components/ui/icons/SidebarCloseIcon";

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
