import {IBase} from "@/types/base";

export interface IFile extends IBase{
    id: number;
    originalFileName: string;
    fileUrl: string
}