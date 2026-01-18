import { Router } from 'express';
import { z } from 'zod';
import type { AuthenticatedRequest } from '../middleware/auth.js';
import { optionalAuthMiddleware } from '../middleware/auth.js';
import { generateChatResponse } from '../services/gemini.js';
import {
  createChatSession,
  getChatSession,
  addMessageToSession,
  logTokenUsage,
  getUserTokenUsageThisMonth,
  getUserPlanLimit,
} from '../services/database.js';
import type { ApiResponse, ChatResponse, AgentType } from '../types/index.js';

const router = Router();

const chatRequestSchema = z.object({
  sessionId: z.string().uuid().optional(),
  agentType: z.enum(['web-builder', 'search-analyst', 'map-analyst', 'social-manager', 'ads-planner']),
  message: z.string().min(1).max(10000),
});

router.post('/', optionalAuthMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const validationResult = chatRequestSchema.safeParse(req.body);

    if (!validationResult.success) {
      const response: ApiResponse = {
        success: false,
        error: 'リクエストの形式が正しくありません',
      };
      res.status(400).json(response);
      return;
    }

    const { sessionId, agentType, message } = validationResult.data;
    const userId = req.userId || null;

    // トークン制限チェック（認証済みユーザーのみ）
    if (userId) {
      const currentUsage = await getUserTokenUsageThisMonth(userId);
      const limit = await getUserPlanLimit(userId);

      if (currentUsage >= limit) {
        const response: ApiResponse = {
          success: false,
          error: '今月のトークン使用量が上限に達しました。プランをアップグレードしてください。',
        };
        res.status(429).json(response);
        return;
      }
    }

    // セッション取得または作成
    let session;
    if (sessionId) {
      session = await getChatSession(sessionId);
      if (!session) {
        session = await createChatSession(userId, agentType as AgentType);
      }
    } else {
      session = await createChatSession(userId, agentType as AgentType);
    }

    // ユーザーメッセージを保存
    await addMessageToSession(session.id, 'user', message);

    // Gemini APIでレスポンス生成
    const geminiResponse = await generateChatResponse(
      agentType as AgentType,
      session.messages,
      message
    );

    // アシスタントメッセージを保存
    const assistantMessage = await addMessageToSession(
      session.id,
      'assistant',
      geminiResponse.text
    );

    // トークン使用量を記録
    await logTokenUsage(
      session.id,
      userId,
      geminiResponse.inputTokens,
      geminiResponse.outputTokens
    );

    const response: ApiResponse<ChatResponse> = {
      success: true,
      data: {
        sessionId: session.id,
        message: assistantMessage,
        tokenUsage: {
          inputTokens: geminiResponse.inputTokens,
          outputTokens: geminiResponse.outputTokens,
          totalTokens: geminiResponse.totalTokens,
        },
      },
    };

    res.json(response);
  } catch (error) {
    console.error('Chat error:', error);
    const response: ApiResponse = {
      success: false,
      error: 'チャット処理でエラーが発生しました',
    };
    res.status(500).json(response);
  }
});

export default router;
