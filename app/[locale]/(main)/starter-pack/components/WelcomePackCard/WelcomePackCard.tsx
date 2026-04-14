import React, {FC} from "react";
import WelcomePackCardImage
  from "@/app/[locale]/(main)/welcome-pack/components/WelcomePackCard/components/WelcomePackCardImage/WelcomePackCardImage";
import WelcomePackCardBonusImage
  from "@/app/[locale]/(main)/welcome-pack/components/WelcomePackCard/components/WelcomePackCardBonusImage/WelcomePackCardBonusImage";
import WelcomePackCardTitle
  from "@/app/[locale]/(main)/welcome-pack/components/WelcomePackCard/components/WelcomePackCardTitle/WelcomePackCardTitle";
import WelcomePackCardButton
  from "@/app/[locale]/(main)/welcome-pack/components/WelcomePackCard/components/WelcomePackCardButton/WelcomePackCardButton";
import {userService} from "@/features/profile/services/user";

interface Props {
  isClaimed: boolean;
  isLocked: boolean;
  isClammable: boolean;
  percentageReward: number;
  index: number;
}

const WelcomePackCard: FC<Props> = async (props) => {
  const user = await userService.getMe();
  const isUserSelfExcludedOrFrozen = user.data ?  user.data.selfExcluded || user.data.frozen : false;

  return (
      <div className="flex items-center justify-start my-11 min-w-max">
        <div className="relative flex-shrink-0">
          <div className="flex flex-col justify-center items-center w-full">
            <WelcomePackCardImage isLocked={props.isLocked} isClaimed={props.isClaimed}/>
            <div className="flex absolute bottom-4 items-center flex-col gap-6 md:gap-11">
              <WelcomePackCardBonusImage isLocked={props.isLocked}/>
              <div className='flex flex-col gap-4'>
                <WelcomePackCardTitle
                  isLocked={props.isLocked}
                  isClammable={props.isClammable}
                  percentageReward={props.percentageReward}
                  index={props.index}
                  />
                <WelcomePackCardButton
                    isClaimed={props.isClaimed}
                    isLocked={props.isLocked}
                    isClammable={props.isClammable}
                    percentageReward={props.percentageReward}
                    isUserAuthorized={!!user.data}
                    isUserSelfExcludedOrFrozen={isUserSelfExcludedOrFrozen}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}


export default WelcomePackCard;

