# PostHog post-wizard report

The wizard has completed a deep integration of your Next.js 15 project with PostHog analytics. The integration includes:

- **Client-side initialization** via `instrumentation-client.ts` with error tracking enabled and modern defaults
- **Server-side PostHog client** helper at `src/lib/posthog-server.ts` for server-side event capture
- **User identification** on signup and login flows to track users across sessions
- **14 custom business events** tracking critical user actions including signups, logins, deposits, withdrawals, game launches, and more
- **Automatic error tracking** via PostHog's `capture_exceptions` feature

## Events Implemented

| Event Name | Description | File Path |
|------------|-------------|-----------|
| `user_signed_up` | User successfully completes the registration process | `src/shared/components/Dialogs/SignUpDialog/forms/SignUpForm.tsx` |
| `user_signed_in` | User successfully logs into their account | `src/shared/components/Dialogs/SignInDialog/forms/SignInForm/SignInForm.tsx` |
| `sign_in_failed` | User's login attempt fails due to invalid credentials or other error | `src/shared/components/Dialogs/SignInDialog/forms/SignInForm/SignInForm.tsx` |
| `deposit_address_copied` | User copies a crypto deposit address to their clipboard | `src/shared/components/Dialogs/WalletDialog/components/DepositContent/DepositContent.tsx` |
| `bonus_activated` | User activates a deposit offer or welcome bonus | `src/shared/components/Dialogs/WalletDialog/components/DepositContent/DepositContent.tsx` |
| `withdrawal_requested` | User submits a withdrawal request | `src/shared/components/Dialogs/WalletDialog/components/WithdrawContent/WithdrawContent.tsx` |
| `game_launched` | User launches a casino game (real money or demo mode) | `src/app/[locale]/(main)/game/[slug]/hooks/use-game-hook/use-game-hook.ts` |
| `game_launch_error` | A game fails to launch due to an error | `src/app/[locale]/(main)/game/[slug]/hooks/use-game-hook/use-game-hook.ts` |
| `wheel_spin_completed` | User completes a spin on the wheel of fortune | `src/shared/components/Dialogs/WheelSpinDialog/hooks/use-wheel-spin-hook/use-wheel-spin.hook.ts` |
| `kyc_verification_submitted` | User submits KYC verification documents | `src/shared/components/Dialogs/KycVerificationDialog/KycVerificationDialog.tsx` |
| `game_search_performed` | User performs a search for games | `src/shared/components/Dialogs/SearchDialog/SearchDialog.tsx` |
| `2fa_enabled` | User successfully enables two-factor authentication | `src/shared/components/Dialogs/Enable2FADialog/components/TotpCodeForm/TotpCodeForm.tsx` |
| `password_reset_requested` | User requests a password reset via forgot password flow | `src/shared/components/Dialogs/ForgotPasswordDialog/forms/ForgotPasswordForm/ForgotPasswordForm.tsx` |
| `sportsbook_initialized` | User views and initializes the sportsbook widget | `src/shared/hooks/use-betby/use-betby.hook.ts` |

## Configuration Files

| File | Purpose |
|------|---------|
| `instrumentation-client.ts` | Client-side PostHog initialization with error tracking |
| `src/lib/posthog-server.ts` | Server-side PostHog client helper |
| `.env` | Environment variables (`NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST`) |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

### Dashboard
- [Analytics basics](https://eu.posthog.com/project/110458/dashboard/467566) - Core business analytics dashboard

### Insights
- [User Signups Trend](https://eu.posthog.com/project/110458/insights/l5z2mq0x) - Track new user registrations over time
- [Signup to First Deposit Funnel](https://eu.posthog.com/project/110458/insights/8FzZWLGo) - Conversion funnel from signup to first deposit
- [Game Launches by Mode](https://eu.posthog.com/project/110458/insights/YT6V5Rja) - Track game launches split by demo vs real money
- [Login Success vs Failure](https://eu.posthog.com/project/110458/insights/oOCoVE1j) - Compare successful logins to failed attempts
- [Withdrawal Requests Over Time](https://eu.posthog.com/project/110458/insights/UTAqavmE) - Track withdrawal activity for churn monitoring

## Additional Recommendations

1. **Set up a reverse proxy** - Consider setting up a [Next.js reverse proxy](https://posthog.com/docs/advanced/proxy/nextjs) to improve event delivery reliability
2. **Add server-side events** - Use the `src/lib/posthog-server.ts` helper to capture server-side events in API routes
3. **Session replay** - PostHog session replay is enabled by default - review recordings to understand user behavior
4. **Feature flags** - Use PostHog feature flags for A/B testing and gradual rollouts
