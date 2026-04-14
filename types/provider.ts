import {IBase} from "@/types/base";

export interface IProvider extends IBase{
    name: string;
    imageUrl: string;
    gameCount: number;
    slug: string;
    defaultCategorySlug: string | null;
}