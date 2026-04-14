import { cache } from 'react';
import { userService } from '@/shared/services/user.service';
import { dailyWagerProgressService } from '@/shared/services/daily-wager-progress.service';

export const getCachedUser = cache(() => userService.getMe());
export const getCachedDailyWagerProgress = cache(() => dailyWagerProgressService.getDailyWagerProgress());
