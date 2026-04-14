import { OAuthEnum } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/enums/oauth.enum";
import { GoogleWindowType } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/types/google-window.type";
import { GOOGLE_CONFIG } from "@/config";
import { OAUTH_SCRIPT_MAP } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/constants/oauth-script-map/oauth-script-map";
import { IGoogleAuthResponse } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/types/interfaces/google-auth-response.interface";

export const googleStrategy = () => {
  return new Promise((resolve, reject) => {
    const existingScript = document.getElementById(String(OAuthEnum.Google));
    if (existingScript) {
      initGoogleAuth(resolve, reject);
    }

    const script = document.createElement("script");
    script.id = String(OAuthEnum.Google);
    script.src = OAUTH_SCRIPT_MAP[OAuthEnum.Google];
    document.head.appendChild(script);
    script.onload = () => {
      initGoogleAuth(resolve, reject);
    };
  });
};

const initGoogleAuth = (
  resolve: (data: IGoogleAuthResponse) => void,
  reject: (reason?: string) => void,
) => {
  try {
    const googleWindow = window as unknown as GoogleWindowType;
    googleWindow.google.accounts.id.initialize({
      client_id: GOOGLE_CONFIG.clientId,
      callback: (data) => resolve(data),
      ux_mode: "popup",
    });
    const googleLoginWrapper = document.createElement("div");
    googleLoginWrapper.style.display = "none";
    googleLoginWrapper.classList.add("custom-google-button");

    document.body.appendChild(googleLoginWrapper);

    googleWindow.google.accounts.id.renderButton(googleLoginWrapper, {
      type: "icon",
      width: "200",
    });

    const googleLoginWrapperButton =
      googleLoginWrapper.querySelector("div[role=button]");
    (googleLoginWrapperButton as unknown as { click: () => void })?.click();
  } catch (e: unknown) {
    reject(e as string);
  }
};
