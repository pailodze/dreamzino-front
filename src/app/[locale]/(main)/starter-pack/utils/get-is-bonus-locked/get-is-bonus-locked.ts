export const getIsBonusLocked = (isClaimableBonus: boolean, isBonusClaimed: boolean) => {
  return !isClaimableBonus && !isBonusClaimed
}