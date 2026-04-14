import { FC } from "react";

interface Props {
  name: string;
}

const GameTag: FC<Props> = (props) => {
  return (
    <div className="p-2 rounded-lg bg-button-secondary flex items-center justify-center">
      {props.name}
    </div>
  );
};

export default GameTag;
