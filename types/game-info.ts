import { IProvider } from "@/types/provider";
import { ITag } from "@/types/tag";

export interface IGameInfo {
  id: number;
  title: string;
  provider: IProvider;
  hasFavorited: boolean;
  description: string;
  imageUrl: string;
  slug: string;
  hasDemo: boolean;
  originalImageUrl: string;
  tags: ITag[];
}
