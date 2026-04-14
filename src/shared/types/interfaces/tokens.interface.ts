export interface ITokens {
  accessToken: string;
  accessTokenExpiresIn: number;
  refreshToken: string;
  refreshTokenExpiresIn: number;
  isNewUser: boolean;
  userId: number;
  isQualified?: boolean;
  redirectTo?: string;
}
