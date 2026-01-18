import { Router } from 'express';
import type { AuthenticatedRequest } from '../middleware/auth.js';
import { authMiddleware } from '../middleware/auth.js';
import { getUserTokenUsageThisMonth, getUserPlanLimit } from '../services/database.js';
import type { ApiResponse } from '../types/index.js';

const router = Router();

interface UsageData {
  currentUsage: number;
  limit: number;
  remaining: number;
  usagePercentage: number;
}

router.get('/', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.userId!;

    const currentUsage = await getUserTokenUsageThisMonth(userId);
    const limit = await getUserPlanLimit(userId);
    const remaining = Math.max(0, limit - currentUsage);
    const usagePercentage = Math.round((currentUsage / limit) * 100);

    const response: ApiResponse<UsageData> = {
      success: true,
      data: {
        currentUsage,
        limit,
        remaining,
        usagePercentage,
      },
    };

    res.json(response);
  } catch (error) {
    console.error('Usage error:', error);
    const response: ApiResponse = {
      success: false,
      error: '使用量の取得に失敗しました',
    };
    res.status(500).json(response);
  }
});

export default router;
