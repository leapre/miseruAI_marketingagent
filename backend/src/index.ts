import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import chatRouter from './routes/chat.js';
import sessionsRouter from './routes/sessions.js';
import usageRouter from './routes/usage.js';

const app = express();
const PORT = process.env.PORT || 3001;

// ミドルウェア
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

// ヘルスチェック
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// APIルート
app.use('/api/chat', chatRouter);
app.use('/api/sessions', sessionsRouter);
app.use('/api/usage', usageRouter);

// エラーハンドリング
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: 'サーバーエラーが発生しました',
  });
});

// 404ハンドリング
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: 'エンドポイントが見つかりません',
  });
});

app.listen(PORT, () => {
  console.log(`🚀 ミセルAI Backend running on port ${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/health`);
});
