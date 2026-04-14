import { IGoogleAuthResponse } from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/types/interfaces/google-auth-response.interface";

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
