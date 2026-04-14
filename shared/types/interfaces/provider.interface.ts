import {IBase} from "@/shared/types/interfaces/base.interface";

export interface IProvider extends IBase{
    name: string;
    imageUrl: string;
    gameCount: number;
    slug: string;
    defaultCategorySlug: string | null;
}