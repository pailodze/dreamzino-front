import { ITag } from "@/shared/types/interfaces/tag.interface";
import { FC } from "react";
import GameTag from "@/app/[locale]/(main)/game/[slug]/components/GameInfo/components/GameTags/components/GameTag/GameTag";

interface Props {
  gameTags: ITag[];
}

const GameTags: FC<Props> = (props) => {
  return (
    <div className="flex items-center flex-wrap gap-3">
      {props.gameTags.map((tag) => (
        <GameTag key={tag.slug} name={tag.name} />
      ))}
    </div>
  );
};

export default GameTags;
