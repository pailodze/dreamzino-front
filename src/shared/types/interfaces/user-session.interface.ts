import { IBase } from "@/shared/types/interfaces/base.interface";

export interface IUserSession extends IBase {
  createdAt: string;
  ipAddress: string;
  country: string;
  lastAccessedAt: string
  userAgent: string;
  status: string;
}
