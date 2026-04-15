import { IGoogleAuthResponse } from "@/features/auth/types/base-auth-dialog/google-auth-response";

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
