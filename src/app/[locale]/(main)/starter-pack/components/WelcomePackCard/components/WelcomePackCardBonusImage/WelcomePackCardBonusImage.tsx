import Image from "next/image";
import WelcomePackLockIcon from "@/shared/components/Icons/WelcomePackLockIcon";
import {FC} from "react";

interface Props {
  isLocked: boolean;
}

const WelcomePackCardBonusImage: FC<Props> = (props) => {
  const imageSrc = `/images/welcome-pack/welcome-pack-bonus${props.isLocked ? '-dark' : ''}.svg`

  return (
      <div className="relative w-fit">
        {props.isLocked && (
            <div className="absolute inset-0 inset-y-24 flex justify-center items-center z-10">
              <div className="bg-white/3 rounded-full w-14 h-14 flex justify-center items-center backdrop-blur">
                <WelcomePackLockIcon />
              </div>
            </div>
        )}
        <Image
            src={imageSrc}
            alt="Bonus Image"
            width={169}
            height={114}
            quality={100}
            className="block w-[135px] h-[119px] md:w-full md:h-full"

        />
      </div>

  )
};

export default WelcomePackCardBonusImage;
