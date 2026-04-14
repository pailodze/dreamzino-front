import { IProvider } from "@/shared/types/interfaces/provider.interface";
import { ITag } from "@/shared/types/interfaces/tag.interface";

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
