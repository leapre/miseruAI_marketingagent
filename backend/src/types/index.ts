export type AgentType =
  | 'web-builder'
  | 'search-analyst'
  | 'map-analyst'
  | 'social-manager'
  | 'ads-planner';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: Date;
}

export interface ChatSession {
  id: string;
  userId: string;
  agentType: AgentType;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  planId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Plan {
  id: number;
  name: string;
  tokenLimit: number;
  price: number;
}

export interface TokenUsageLog {
  id: number;
  sessionId: string;
  userId: string;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  modelName: string;
  cost: number;
  createdAt: Date;
}

export interface BusinessProfile {
  id: string;
  userId: string;
  businessName: string;
  address: string | null;
  category: string | null;
  gmbUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface ChatRequest {
  sessionId?: string;
  agentType: AgentType;
  message: string;
}

export interface ChatResponse {
  sessionId: string;
  message: Message;
  tokenUsage: {
    inputTokens: number;
    outputTokens: number;
    totalTokens: number;
  };
}
