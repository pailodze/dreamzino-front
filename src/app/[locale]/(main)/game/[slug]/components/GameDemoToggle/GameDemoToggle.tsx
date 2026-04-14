import { Switch } from "@heroui/switch";
import { FC } from "react";
import {useTranslations} from "next-intl";

interface Props {
  value: boolean;
  onSwitch: (value: boolean) => void;
}

const GameDemoToggle: FC<Props> = (props) => {
  const t = useTranslations();
  return (
    <div className="flex items-center gap-3">
      <Switch
        onValueChange={props.onSwitch}
        isSelected={props.value}
        classNames={{
          base: "flex-row-reverse gap-3",
          wrapper: "h-5 w-9 px-0.5",
          thumb: "w-4 h-4 group-data-[selected=true]:!ml-4",
          label: "!m-0",
        }}
      >
        {t('games.demoGame')}
      </Switch>
    </div>
  );
};

export default GameDemoToggle;
