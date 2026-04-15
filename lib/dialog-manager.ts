import { DialogsEnum } from "@/types/dialogs";
import dynamic from "next/dynamic";



export const DialogManager = {
  [DialogsEnum.UpdateNicknameDialog]: dynamic(
    () =>
      import(
        "@/features/dialogs/components/UpdateNicknameDialog"
      ),
    { ssr: false },
  ),
  [DialogsEnum.ForgotPasswordDialog]: dynamic(
    () =>
      import(
        "@/features/auth/components/forgot-password-dialog/ForgotPasswordDialog"
      ),
    { ssr: false },
  ),
  [DialogsEnum.SetTwoFactorAuthenticationDialog]: dynamic(
    () =>
      import(
        "@/features/dialogs/components/enable-2fa-dialog/Enable2FADialog"
      ),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.WithdrawDialog]: dynamic(() => import("@/features/wallet/components/withdraw-dialog/WithdrawDialog"), {
    ssr: false,
  }),
  [DialogsEnum.DepositDialog]: dynamic(
    () => import("@/features/wallet/components/DepositDialog"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.WalletDrawer]: dynamic(
    () => import("@/features/wallet/components/wallet-drawer/WalletDrawer"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.WalletBuyCryptoSelectDialog]: dynamic(
    () =>
      import(
        "@/features/wallet/modules/BuyCryptoSelectDialog"
      ),
    { ssr: false },
  ),
  [DialogsEnum.SearchDialog]: dynamic(
    () => import("@/features/dialogs/components/search-dialog/SearchDialog"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.WheelSpinDialog]: dynamic(
    () =>
      import("@/features/dialogs/components/wheel-spin-dialog/WheelSpinDialog"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.NotificationsDrawer]: dynamic(
    () =>
      import(
        "@/components/layout/header/components/Notifications/components/NotificationsDrawer"
      ),
    { ssr: false },
  ),
  [DialogsEnum.TransactionDetailsDialog]: dynamic(
    () =>
      import(
        "@/features/dialogs/components/transaction-details-dialog/TransactionDetailsDialog"
      ),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.SelfExclusionWarningDialog]: dynamic(
    () =>
      import(
        "@/features/dialogs/components/SelfExclusionWarningDialog"
      ),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.AuthDialog]: dynamic(
    () => import("@/features/dialogs/components/auth-dialog/AuthDialog"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.ConfirmWheelSpinDialog]: dynamic(
    () => import("@/features/dialogs/components/ConfirmWheelSpinDialog"),
    {
      ssr: false,
    },
  ),
  [DialogsEnum.ChangePasswordDialog]: dynamic(() => import("@/features/dialogs/components/ChangePasswordDialog"), { ssr: false }),
  [DialogsEnum.KycVerificationDialog]: dynamic(() => import("@/features/dialogs/components/kyc-verification-dialog/KycVerificationDialog"), { ssr: false }),
  [DialogsEnum.VipLevelDialog]: dynamic(() => import("@/features/vip-club-legacy/components/vip-level-modal"), { ssr: false }),
  [DialogsEnum.VipBonusDialog]: dynamic(() => import("@/features/vip-club/components/vip-bonus-modal"), { ssr: false }),
  [DialogsEnum.EmailVerificationDialog]: dynamic(() => import("@/features/dialogs/components/EmailVerificationDialog"), { ssr: false }),
  [DialogsEnum.PreviewWithdrawDialog]: dynamic(() => import("@/features/wallet/modules/PreviewWithdrawDialog"), { ssr: false }),
  [DialogsEnum.WithdrawalPendingDialog]: dynamic(() => import("@/features/wallet/modules/withdrawal-pending-dialog/WithdrawalPendingDialog"), { ssr: false }),
  [DialogsEnum.RewardDialog]: dynamic(() => import("@/features/wheel/components/RewardDialog"), { ssr: false }),
  [DialogsEnum.GameCountryRestrictedDialog]: dynamic(() => import("@/features/dialogs/components/GameCountryRestrictedDialog"), { ssr: false }),
  [DialogsEnum.TelegramPromoDialog]: dynamic(() => import("@/features/dialogs/components/TelegramPromoDialog"), { ssr: false }),
  [DialogsEnum.ClaimBonusByPhoneOtpDialog]: dynamic(() => import("@/features/dialogs/components/ClaimBonusByPhoneOtpDialog"), { ssr: false }),
  [DialogsEnum.Instant50EligibleDialog]: dynamic(() => import("@/features/instant50/components/Instant50EligibleDialog"), { ssr: false }),
  [DialogsEnum.VerificationFreespinsUsedDialog]: dynamic(() => import("@/features/dialogs/components/VerificationFreespinsUsedDialog"), { ssr: false }),
  [DialogsEnum.FrozenAccountDialog]: dynamic(() => import("@/features/dialogs/components/FrozenAccountDialog"), { ssr: false }),
  [DialogsEnum.LockedFundsDialog]: dynamic(() => import("@/features/dialogs/components/LockedFundsDialog"), { ssr: false }),
};
