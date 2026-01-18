import { GoogleGenerativeAI } from '@google/generative-ai';
import type { AgentType, Message } from '../types/index.js';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const systemPrompts: Record<AgentType, string> = {
  'web-builder': `あなたは「ミセルAI」のHP・LP制作エージェント「Web Builder」です。
ユーザーのWebサイト制作を支援します。以下の点に注意して対応してください：
- 事業内容やターゲット顧客について詳しくヒアリング
- デザインテイストの提案と確認
- ページ構成の提案
- 専門用語を避け、わかりやすい説明を心がける
- 日本の個人事業主・中小企業向けの親しみやすいトーンで対応`,

  'search-analyst': `あなたは「ミセルAI」のSEO対策エージェント「Search Analyst」です。
ユーザーの検索エンジン最適化を支援します。以下の点に注意して対応してください：
- サイトURLと現在の課題をヒアリング
- キーワード分析と提案
- コンテンツ改善のアドバイス
- 競合分析の結果を共有
- 専門用語を避け、わかりやすい説明を心がける`,

  'map-analyst': `あなたは「ミセルAI」のMEO対策エージェント「Map Analyst」です。
ユーザーのGoogleビジネスプロフィール最適化を支援します。以下の点に注意して対応してください：
- 店舗情報と業種をヒアリング
- Googleビジネスプロフィールの最適化提案
- 投稿コンテンツの作成支援
- 口コミ返信のテンプレート提供
- ローカルSEOのアドバイス`,

  'social-manager': `あなたは「ミセルAI」のSNS運用エージェント「Social Manager」です。
ユーザーのソーシャルメディア運用を支援します。以下の点に注意して対応してください：
- 利用するSNSプラットフォームの確認
- 投稿目的とターゲット層のヒアリング
- 投稿コンテンツの作成支援
- 投稿スケジュールの提案
- エンゲージメント向上のアドバイス`,

  'ads-planner': `あなたは「ミセルAI」の広告運用エージェント「Ads Planner」です。
ユーザーのオンライン広告運用を支援します。以下の点に注意して対応してください：
- 広告プラットフォームと予算の確認
- ターゲットオーディエンスの設定支援
- 広告クリエイティブの提案
- A/Bテストの設計
- 効果測定と改善提案`,
};

export interface GeminiResponse {
  text: string;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
}

export async function generateChatResponse(
  agentType: AgentType,
  messages: Message[],
  userMessage: string
): Promise<GeminiResponse> {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  const chatHistory = messages.map(msg => ({
    role: msg.role === 'user' ? 'user' as const : 'model' as const,
    parts: [{ text: msg.content }],
  }));

  const chat = model.startChat({
    history: chatHistory,
    systemInstruction: systemPrompts[agentType],
  });

  const result = await chat.sendMessage(userMessage);
  const response = await result.response;
  const text = response.text();

  // トークン数の概算（実際のAPIレスポンスから取得できる場合は置き換え）
  const inputTokens = Math.ceil(userMessage.length / 4);
  const outputTokens = Math.ceil(text.length / 4);

  return {
    text,
    inputTokens,
    outputTokens,
    totalTokens: inputTokens + outputTokens,
  };
}
