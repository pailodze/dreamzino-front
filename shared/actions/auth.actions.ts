"use server";

import { userService } from "@/shared/services/user.service";
import { cookies } from "next/headers";

import { redirect, RedirectType } from "next/navigation";
import { getCookieName } from "@/shared/utils/get-cookie-name/get-cookie-name";
import { OAuthEnum } from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/enums/oauth.enum";
import { OAuthPayloadMap } from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/types/oauth-payload-map.type";

export const signIn = async (data: {
  username: string;
  password: string;
  userToken?: string;
  totpCode?: string;
}) => {
  try {
    const res = await userService.login(data);

    if (res.ok && !res.data?.totpChallenge) {
      await handleAuthResponse(
        res.data.tokens.accessToken,
        res.data.tokens.refreshToken,
      );
    }


    return {
      ok: res.ok,
      data: res.data,
      message: res.message,
      errors: res.errors,
      error: res.error,
      status: res.status,
    };
  } catch (error) {
    console.error('SignIn server action error:', error);
    return {
      ok: false,
      message: error instanceof Error ? error.message : 'Authentication failed',
      error: 'SERVER_ERROR',
    };
  }
};

export const signUp = async (data: unknown) => {
  try {
    const res = await userService.register(data);

    if (res.ok) {
      await handleAuthResponse(res.data.accessToken, res.data.refreshToken);
    }

    return {
      ok: res.ok,
      data: res.data,
      message: res.message,
      errors: res.errors,
      error: res.error,
      status: res.status,
    };
  } catch (error) {
    console.error('SignUp server action error:', error);
    return {
      ok: false,
      message: error instanceof Error ? error.message : 'Registration failed',
      error: 'SERVER_ERROR',
    };
  }
};

export const logOut = async () => {
  // Revoke session on the backend before clearing cookies
  try {
    await userService.logout();
  } catch {
    // Don't block logout if backend call fails
  }

  const cookieStore = await cookies();
  cookieStore.delete({
    name: getCookieName("accessToken"),
    path: "/",
  });
  cookieStore.delete({
    name: getCookieName("refreshToken"),
    path: "/",
  });
  return redirect("/en", RedirectType.replace);
};

export const setTotp = async (totpCode: string) => {
  const res = await userService.setUserTotp(totpCode);

  return res;
};

export const socialLogin = async <T extends OAuthEnum>(
  payload: OAuthPayloadMap[T],
  provider: T,
  inviteCode?: string,
) => {

  const res = await userService.socialLogin<T>({ payload, provider, ...(inviteCode ? { inviteCode } : {}) });

  if (res.ok) {
    await handleAuthResponse(
      res.data.accessToken,
      res.data.refreshToken,
    );
  }

  return res;
};

export const handleAuthResponse = async (
  accessToken: string,
  refreshToken: string,
) => {
  try {
    const cookieStore = await cookies();

  cookieStore.set({
    name: getCookieName("accessToken"),
    value: accessToken,
    path: "/",
  });
  cookieStore.set({
    name: getCookieName("refreshToken"),
    value: refreshToken,
    path: "/",
  });
    
  } catch (error) {
    console.error('Error setting cookies:', error);
    throw new Error('Failed to set authentication cookies');
  }
};
