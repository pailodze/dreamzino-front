"use server";

import { userService } from "@/features/profile/services/user";
import { cookies } from "next/headers";

import { redirect, RedirectType } from "next/navigation";
import { getCookieName } from "@/lib/get-cookie-name";
import { OAuthEnum } from "@/features/auth/enums/base-auth-dialog/oauth";
import { OAuthPayloadMap } from "@/features/auth/types/base-auth-dialog/oauth-payload-map";

export const signIn = async (data: {
  username: string;
  password: string;
  totpCode?: string;
  visitorId?: string;
  userToken?: string;
  gaClientId?: string;
  rememberMe?: boolean;
}) => {
  try {
    const { rememberMe, ...payload } = data;
    const res = await userService.login(payload);

    if (res.ok && res.data && !res.data.totpChallenge) {
      await handleAuthResponse(
        res.data.tokens.accessToken,
        res.data.tokens.refreshToken,
        rememberMe,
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

    if (res.ok && res.data) {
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

  if (res.ok && res.data) {
    await handleAuthResponse(
      res.data.accessToken,
      res.data.refreshToken,
    );
  }

  return res;
};

const REMEMBER_ME_MAX_AGE = 60 * 60 * 24 * 30;

export const handleAuthResponse = async (
  accessToken: string,
  refreshToken: string,
  rememberMe?: boolean,
) => {
  try {
    const cookieStore = await cookies();
    const persistentOptions = rememberMe ? { maxAge: REMEMBER_ME_MAX_AGE } : {};

    cookieStore.set({
      name: getCookieName("accessToken"),
      value: accessToken,
      path: "/",
      ...persistentOptions,
    });
    cookieStore.set({
      name: getCookieName("refreshToken"),
      value: refreshToken,
      path: "/",
      ...persistentOptions,
    });
  } catch (error) {
    console.error('Error setting cookies:', error);
    throw new Error('Failed to set authentication cookies');
  }
};
