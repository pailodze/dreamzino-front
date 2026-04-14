import { IBase } from "@/types/base";

export interface IUserSession extends IBase {
  createdAt: string;
  ipAddress: string;
  country: string;
  lastAccessedAt: string
  userAgent: string;
  status: string;
}
