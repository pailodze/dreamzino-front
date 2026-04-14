'use client'
import MenuIcon from "@/shared/components/Icons/MenuIcon";
import useSideMenuStore from "@/shared/stores/side-menu.store";

const ToggleSidebarButton = () => {
  const { toggle } = useSideMenuStore();

  return (
      <button
          onClick={toggle}
          aria-label="Toggle sidebar"
          className="bg-button-secondary flex items-center justify-center w-[44px] h-[44px] rounded-lg"
      >
        <MenuIcon />
      </button>
  );
}

export default ToggleSidebarButton;
