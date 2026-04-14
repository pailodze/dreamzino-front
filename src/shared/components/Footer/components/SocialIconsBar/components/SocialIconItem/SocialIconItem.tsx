import { FC, ReactNode } from "react";
import {Link} from "@/i18n/navigation";

interface Props {
  href: string;
  icon: ReactNode;
}

const SocialIconItem: FC<Props> = (props) => (
  <Link href={props.href} target={'_blank'} className="flex items-center p-2.5 justify-center rounded-xl bg-surface-contrast-light-30">
    {props.icon}
  </Link>
);

export default SocialIconItem;
