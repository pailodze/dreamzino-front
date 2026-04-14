import { IFile } from "@/shared/types/interfaces/file.interface";

export interface IGameCategory {
  id: number;
  name: string;
  slug: string;
  image: IFile;
  icon: string;
}
