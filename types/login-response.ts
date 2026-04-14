import { IUser } from "@/types/user";
import { ITokens } from "@/types/tokens";

export interface ILoginResponse {
  user: IUser;
  tokens: ITokens;
  totpChallenge: boolean;
}
