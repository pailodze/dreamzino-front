export const SOCKET_ACTIONS = {
  Auth: "AUTH",
  Subscribe: "SUBSCRIBE",
  AuthSuccess: "AUTH_SUCCESS",
  AuthFailed: "AUTH_FAILED",
  LatestBets: "LATEST_BETS",
  RecentBigWins: "RECENT_BIG_WINS",
  BalanceUpdated: "BALANCE_UPDATED",
  Deposit: "DEPOSIT",
  DailyWagerCompleted: "DAILY_WAGER_COMPLETED",
  FreespinReward: "FREESPIN_REWARD",
  VerificationFreespinsUsed: "VERIFICATION_FREESPINS_USED",
} as const;

export type SocketAction = (typeof SOCKET_ACTIONS)[keyof typeof SOCKET_ACTIONS];

export const SOCKET_PING_INTERVAL_MS = 200000;
export const SOCKET_RECONNECT_BASE_DELAY_MS = 5000;
