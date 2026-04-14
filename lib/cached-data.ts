import { cache } from 'react';
import { userService } from '@/features/profile/services/user';
import { dailyWagerProgressService } from '@/features/profile/services/daily-wager-progress';

export const getCachedUser = cache(() => userService.getMe());
export const getCachedDailyWagerProgress = cache(() => dailyWagerProgressService.getDailyWagerProgress());
