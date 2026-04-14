import { ReactNode } from "react";

/**
 * Represents a single social icon item in the footer
 * @param href - The URL the icon links to.
 * @param icon - The icon ReactNode.
 */
export interface ISocialIconItem {
  href: string;
  icon: ReactNode;
}
