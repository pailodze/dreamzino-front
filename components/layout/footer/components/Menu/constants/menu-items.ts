import { IMenuItem } from "@/components/layout/footer/components/Menu/types/interfaces/menu-item.interface";

export const MENU_ITEMS_CONSTANT: IMenuItem[] = [
  {
    name: "Personal Details",
    subMenu: [
      { label: "Account Settings", href: "/profile/dashboard" },
      { label: "Verification", href: "/profile/verification" },
      { label: "Security", href: "/profile/security" },
    ],
  },
  {
    name: "Legal",
    subMenu: [
      { label: "Terms & Conditions", href: "/docs/terms-and-conditions" },
      { label: "Privacy Policy", href: "/docs/privacy-policy" },
      { label: "Cookie Policy", href: "/docs/cookie-policy" },
      { label: "AML Policy", href: "/docs/aml-policy" },
    ],
  },
  {
    name: "Support",
    subMenu: [
      { label: "Contact", href: "/docs/contact" },
      { label: "FAQ", href: "/docs/general-faq" },
      { label: "Payment Info", href: "/docs/payment-info" },
    ],
  },
  {
    name: "Legal",
    subMenu: [
      { label: "Terms & Conditions", href: "/docs/terms-and-conditions" },
      { label: "Privacy Policy", href: "/docs/privacy-policy" },
      { label: "Cookie Policy", href: "/docs/cookie-policy" },
      { label: "AML Policy", href: "/docs/aml-policy" },
    ],
  },
  {
    name: "About Us",
    subMenu: [
      { label: "Company Info", href: "/docs/about" },
      { label: "Careers", href: "/docs/careers" },
      { label: "Affiliate Program", href: "/docs/affiliate" },
      { label: "Blog", href: "/docs/blog" },
    ],
  },
];
