import {IBase} from "@/shared/types/interfaces/base.interface";

export interface IFile extends IBase{
    id: number;
    originalFileName: string;
    fileUrl: string
}