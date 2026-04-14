import { IUser } from "@/shared/types/interfaces/user.interface";
import { ITokens } from "@/shared/types/interfaces/tokens.interface";

export interface ILoginResponse {
  user: IUser;
  tokens: ITokens;
  totpChallenge: boolean;
}
