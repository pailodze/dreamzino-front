import { IFile } from "@/types/file";

export interface IGameCategory {
  id: number;
  name: string;
  slug: string;
  image: IFile;
  icon: string;
}
