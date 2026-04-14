import { IGoogleAuthResponse } from "@/features/auth/components/base-auth-dialog/OAuthProvidersList/types/interfaces/google-auth-response";

export interface IGoogleWidget {
  google: {
    accounts: {
      id: {
        initialize: (data: {
          client_id: string;
          callback: (data: IGoogleAuthResponse) => void;
          ux_mode: string;
        }) => void;
        renderButton: (button: HTMLElement, params: unknown) => void;
      };
    };
  };
}
