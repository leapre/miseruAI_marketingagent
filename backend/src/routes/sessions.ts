import { Router } from 'express';
import type { AuthenticatedRequest } from '../middleware/auth.js';
import { authMiddleware } from '../middleware/auth.js';
import { getUserChatSessions, getChatSession } from '../services/database.js';
import type { ApiResponse, ChatSession } from '../types/index.js';

const router = Router();

// ユーザーのセッション一覧取得
router.get('/', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.userId!;
    const sessions = await getUserChatSessions(userId);

    const response: ApiResponse<ChatSession[]> = {
      success: true,
      data: sessions,
    };

    res.json(response);
  } catch (error) {
    console.error('Sessions list error:', error);
    const response: ApiResponse = {
      success: false,
      error: 'セッション一覧の取得に失敗しました',
    };
    res.status(500).json(response);
  }
});

// 特定のセッション取得
router.get('/:sessionId', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const sessionId = req.params.sessionId as string;
    const userId = req.userId!;

    const session = await getChatSession(sessionId);

    if (!session) {
      const response: ApiResponse = {
        success: false,
        error: 'セッションが見つかりません',
      };
      res.status(404).json(response);
      return;
    }

    // 自分のセッションかチェック
    if (session.userId !== userId) {
      const response: ApiResponse = {
        success: false,
        error: 'アクセス権限がありません',
      };
      res.status(403).json(response);
      return;
    }

    const response: ApiResponse<ChatSession> = {
      success: true,
      data: session,
    };

    res.json(response);
  } catch (error) {
    console.error('Session get error:', error);
    const response: ApiResponse = {
      success: false,
      error: 'セッションの取得に失敗しました',
    };
    res.status(500).json(response);
  }
});

export default router;
