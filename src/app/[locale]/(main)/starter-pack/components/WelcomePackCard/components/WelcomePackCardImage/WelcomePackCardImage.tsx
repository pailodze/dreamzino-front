import Image from "next/image";
import clsx from "clsx";
import {FC} from "react";

interface Props {
  isLocked: boolean;
  isClaimed: boolean;
}

const WelcomePackCardImage: FC<Props> = (props) => (
    <div
        className={clsx('rounded-2xl', {
          'border-stroke-light': props.isLocked || props.isClaimed,
          'border-stroke-active border-1.5 shadow-welcomePackActive': !props.isLocked && !props.isClaimed,
        })}
    >
      <Image
          className='w-full max-h-[301px] md:max-h-[358px]'
          src={`/images/welcome-pack/welcome-pack${props.isLocked ? '-dark' : ''}.svg`}
          alt="Card Image"
          objectFit={'cover'}
          width={288}
          height={358}
      />
    </div>
);

export default WelcomePackCardImage;
