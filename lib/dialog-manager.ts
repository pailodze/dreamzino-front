import { DialogsEnum } from "@/types/dialogs";
import dynamic from "next/dynamic";



export const DialogManager = {
  [DialogsEnum.UpdateNicknameDialog]: dynamic(
    () =>
      import(
        "@/features/dialogs/components/dialogs/UpdateNicknameDialog/UpdateNicknameDialog"
      ),
    { ssr: false },
  ),
  [DialogsEnum.ForgotPasswordDialog]: dynamic(
    () =>
      import(
        "@/features/auth/components/auth/ForgotPasswordDialog/ForgotPasswordDialog"
      ),
    { ssr: false },
  ),
  [DialogsEnum.SetTwoFactorAuthenticationDialog]: dynamic(
    () =>
      import(
        "@/features/dialogs/components/dialogs/Enable2FADialog/Enable2FADialog"
      ),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.WithdrawDialog]: dynamic(() => import("@/features/wallet/components/wallet/WithdrawDialog/WithdrawDialog"), {
    ssr: false,
  }),
  [DialogsEnum.DepositDialog]: dynamic(
    () => import("@/features/wallet/components/wallet/DepositDialog/DepositDialog"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.WalletDrawer]: dynamic(
    () => import("@/features/wallet/components/wallet/WalletDrawer/WalletDrawer"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.WalletBuyCryptoSelectDialog]: dynamic(
    () =>
      import(
        "@/features/wallet/components/wallet/modules/BuyCrypto/BuyCryptoContent/components/BuyCryptoSelectDialog/BuyCryptoSelectDialog"
      ),
    { ssr: false },
  ),
  [DialogsEnum.SearchDialog]: dynamic(
    () => import("@/features/dialogs/components/dialogs/SearchDialog/SearchDialog"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.WheelSpinDialog]: dynamic(
    () =>
      import("@/features/dialogs/components/dialogs/WheelSpinDialog/WheelSpinDialog"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.NotificationsDrawer]: dynamic(
    () =>
      import(
        "@/components/layout/header/components/Notifications/components/Notifications"
      ),
    { ssr: false },
  ),
  [DialogsEnum.TransactionDetailsDialog]: dynamic(
    () =>
      import(
        "@/features/dialogs/components/dialogs/TransactionDetailsDialog/TransactionDetailsDialog"
      ),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.SelfExclusionWarningDialog]: dynamic(
    () =>
      import(
        "@/features/dialogs/components/dialogs/SelfExclusionWarningDialog/SelfExclusionWarningDialog"
      ),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.AuthDialog]: dynamic(
    () => import("@/features/dialogs/components/dialogs/AuthDialog/AuthDialog"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.ConfirmWheelSpinDialog]: dynamic(
    () => import("@/features/dialogs/components/dialogs/ConfirmWheelSpinDialog/ConfirmWheelSpinDialog"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.ChangePasswordDialog]: dynamic(() => import("@/features/dialogs/components/dialogs/ChangePasswordDialog/ChangePasswordDialog"), { ssr: false }),
  [DialogsEnum.KycVerificationDialog]: dynamic(() => import("@/features/dialogs/components/dialogs/KycVerificationDialog/KycVerificationDialog"), { ssr: false }),
  [DialogsEnum.VipLevelDialog]: dynamic(() => import("@/app/[locale]/(main)/oldvip/components/VipLevelModal/VipLevelModal"), { ssr: false }),
  [DialogsEnum.VipBonusDialog]: dynamic(() => import("@/app/[locale]/(main)/vip-club/components/VipBonusModal/VipBonusModal"), { ssr: false }),
  [DialogsEnum.EmailVerificationDialog]: dynamic(() => import("@/features/dialogs/components/dialogs/EmailVerificationDialog/EmailVerificationDialog"), { ssr: false }),
  [DialogsEnum.PreviewWithdrawDialog]: dynamic(() => import("@/features/wallet/components/wallet/modules/Withdraw/PreviewWithdrawDialog/PreviewWithdrawDialog"), { ssr: false }),
  [DialogsEnum.WithdrawalPendingDialog]: dynamic(() => import("@/features/wallet/components/wallet/modules/Withdraw/WithdrawalPendingDialog/WithdrawalPendingDialog"), { ssr: false }),
  [DialogsEnum.RewardDialog]: dynamic(() => import("@/app/[locale]/(main)/wheel/components/RewardDialog"), { ssr: false }),
  [DialogsEnum.GameCountryRestrictedDialog]: dynamic(() => import("@/features/dialogs/components/dialogs/GameCountryRestrictedDialog/GameCountryRestrictedDialog"), { ssr: false }),
  [DialogsEnum.TelegramPromoDialog]: dynamic(() => import("@/features/dialogs/components/dialogs/TelegramPromoDialog/TelegramPromoDialog"), { ssr: false }),
  [DialogsEnum.ClaimBonusByPhoneOtpDialog]: dynamic(() => import("@/features/dialogs/components/dialogs/ClaimBonusByPhoneOtpDialog/ClaimBonusByPhoneOtpDialog"), { ssr: false }),
  [DialogsEnum.Instant50EligibleDialog]: dynamic(() => import("@/app/[locale]/(main)/instant50/components/Instant50EligibleDialog/Instant50EligibleDialog"), { ssr: false }),
  [DialogsEnum.VerificationFreespinsUsedDialog]: dynamic(() => import("@/features/dialogs/components/dialogs/VerificationFreespinsUsedDialog/VerificationFreespinsUsedDialog"), { ssr: false }),
  [DialogsEnum.FrozenAccountDialog]: dynamic(() => import("@/features/dialogs/components/dialogs/FrozenAccountDialog/FrozenAccountDialog"), { ssr: false }),
  [DialogsEnum.LockedFundsDialog]: dynamic(() => import("@/features/dialogs/components/dialogs/LockedFundsDialog/LockedFundsDialog"), { ssr: false }),
};
