import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import type { Message, AgentType, TokenUsage } from '../types';
import { agents } from '../lib/agents';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || '');

interface ChatContextType {
  messages: Message[];
  isLoading: boolean;
  tokenUsage: TokenUsage;
  currentAgent: AgentType | null;
  setCurrentAgent: (agent: AgentType | null) => void;
  sendMessage: (content: string) => Promise<void>;
  clearChat: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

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

export function ChatProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [tokenUsage, setTokenUsage] = useState<TokenUsage>({
    inputTokens: 0,
    outputTokens: 0,
    totalTokens: 0,
  });
  const [currentAgent, setCurrentAgent] = useState<AgentType | null>(null);

  const clearChat = useCallback(() => {
    setMessages([]);
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    if (!currentAgent || !content.trim()) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: content.trim(),
      createdAt: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

      const chatHistory = messages.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      }));

      const chat = model.startChat({
        history: chatHistory,
        systemInstruction: systemPrompts[currentAgent],
      });

      const result = await chat.sendMessage(content);
      const response = await result.response;
      const text = response.text();

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: text,
        createdAt: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);

      // Update token usage (approximate)
      const inputTokens = content.length / 4;
      const outputTokens = text.length / 4;
      setTokenUsage(prev => ({
        inputTokens: prev.inputTokens + inputTokens,
        outputTokens: prev.outputTokens + outputTokens,
        totalTokens: prev.totalTokens + inputTokens + outputTokens,
      }));
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: 'エラーが発生しました。もう一度お試しください。',
        createdAt: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [currentAgent, messages]);

  const handleSetCurrentAgent = useCallback((agent: AgentType | null) => {
    setCurrentAgent(agent);
    if (agent) {
      // Add initial message from agent
      const initialMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: agents[agent].initialMessage,
        createdAt: new Date(),
      };
      setMessages([initialMessage]);
    } else {
      setMessages([]);
    }
  }, []);

  return (
    <ChatContext.Provider
      value={{
        messages,
        isLoading,
        tokenUsage,
        currentAgent,
        setCurrentAgent: handleSetCurrentAgent,
        sendMessage,
        clearChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}
