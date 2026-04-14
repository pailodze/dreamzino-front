import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import dynamic from "next/dynamic";



export const DialogManager = {
  [DialogsEnum.UpdateNicknameDialog]: dynamic(
    () =>
      import(
        "@/shared/components/Dialogs/UpdateNicknameDialog/UpdateNicknameDialog"
      ),
    { ssr: false },
  ),
  [DialogsEnum.ForgotPasswordDialog]: dynamic(
    () =>
      import(
        "@/shared/components/Auth/ForgotPasswordDialog/ForgotPasswordDialog"
      ),
    { ssr: false },
  ),
  [DialogsEnum.SetTwoFactorAuthenticationDialog]: dynamic(
    () =>
      import(
        "@/shared/components/Dialogs/Enable2FADialog/Enable2FADialog"
      ),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.WithdrawDialog]: dynamic(() => import("@/shared/components/Wallet/WithdrawDialog/WithdrawDialog"), {
    ssr: false,
  }),
  [DialogsEnum.DepositDialog]: dynamic(
    () => import("@/shared/components/Wallet/DepositDialog/DepositDialog"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.WalletDrawer]: dynamic(
    () => import("@/shared/components/Wallet/WalletDrawer/WalletDrawer"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.WalletBuyCryptoSelectDialog]: dynamic(
    () =>
      import(
        "@/shared/components/Wallet/modules/BuyCrypto/BuyCryptoContent/components/BuyCryptoSelectDialog/BuyCryptoSelectDialog"
      ),
    { ssr: false },
  ),
  [DialogsEnum.SearchDialog]: dynamic(
    () => import("@/shared/components/Dialogs/SearchDialog/SearchDialog"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.WheelSpinDialog]: dynamic(
    () =>
      import("@/shared/components/Dialogs/WheelSpinDialog/WheelSpinDialog"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.NotificationsDrawer]: dynamic(
    () =>
      import(
        "@/shared/components/Header/components/Notifications/components/Notifications"
      ),
    { ssr: false },
  ),
  [DialogsEnum.TransactionDetailsDialog]: dynamic(
    () =>
      import(
        "@/shared/components/Dialogs/TransactionDetailsDialog/TransactionDetailsDialog"
      ),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.SelfExclusionWarningDialog]: dynamic(
    () =>
      import(
        "@/shared/components/Dialogs/SelfExclusionWarningDialog/SelfExclusionWarningDialog"
      ),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.AuthDialog]: dynamic(
    () => import("@/shared/components/Dialogs/AuthDialog/AuthDialog"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.ConfirmWheelSpinDialog]: dynamic(
    () => import("@/shared/components/Dialogs/ConfirmWheelSpinDialog/ConfirmWheelSpinDialog"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.ChangePasswordDialog]: dynamic(() => import("@/shared/components/Dialogs/ChangePasswordDialog/ChangePasswordDialog"), { ssr: false }),
  [DialogsEnum.KycVerificationDialog]: dynamic(() => import("@/shared/components/Dialogs/KycVerificationDialog/KycVerificationDialog"), { ssr: false }),
  [DialogsEnum.VipLevelDialog]: dynamic(() => import("@/app/[locale]/(main)/oldvip/components/VipLevelModal/VipLevelModal"), { ssr: false }),
  [DialogsEnum.VipBonusDialog]: dynamic(() => import("@/app/[locale]/(main)/vip-club/components/VipBonusModal/VipBonusModal"), { ssr: false }),
  [DialogsEnum.EmailVerificationDialog]: dynamic(() => import("@/shared/components/Dialogs/EmailVerificationDialog/EmailVerificationDialog"), { ssr: false }),
  [DialogsEnum.PreviewWithdrawDialog]: dynamic(() => import("@/shared/components/Wallet/modules/Withdraw/PreviewWithdrawDialog/PreviewWithdrawDialog"), { ssr: false }),
  [DialogsEnum.WithdrawalPendingDialog]: dynamic(() => import("@/shared/components/Wallet/modules/Withdraw/WithdrawalPendingDialog/WithdrawalPendingDialog"), { ssr: false }),
  [DialogsEnum.RewardDialog]: dynamic(() => import("@/app/[locale]/(main)/wheel/components/RewardDialog"), { ssr: false }),
  [DialogsEnum.GameCountryRestrictedDialog]: dynamic(() => import("@/shared/components/Dialogs/GameCountryRestrictedDialog/GameCountryRestrictedDialog"), { ssr: false }),
  [DialogsEnum.TelegramPromoDialog]: dynamic(() => import("@/shared/components/Dialogs/TelegramPromoDialog/TelegramPromoDialog"), { ssr: false }),
  [DialogsEnum.ClaimBonusByPhoneOtpDialog]: dynamic(() => import("@/shared/components/Dialogs/ClaimBonusByPhoneOtpDialog/ClaimBonusByPhoneOtpDialog"), { ssr: false }),
  [DialogsEnum.Instant50EligibleDialog]: dynamic(() => import("@/app/[locale]/(main)/instant50/components/Instant50EligibleDialog/Instant50EligibleDialog"), { ssr: false }),
  [DialogsEnum.VerificationFreespinsUsedDialog]: dynamic(() => import("@/shared/components/Dialogs/VerificationFreespinsUsedDialog/VerificationFreespinsUsedDialog"), { ssr: false }),
  [DialogsEnum.FrozenAccountDialog]: dynamic(() => import("@/shared/components/Dialogs/FrozenAccountDialog/FrozenAccountDialog"), { ssr: false }),
  [DialogsEnum.LockedFundsDialog]: dynamic(() => import("@/shared/components/Dialogs/LockedFundsDialog/LockedFundsDialog"), { ssr: false }),
};
