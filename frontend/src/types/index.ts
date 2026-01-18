export type AgentType =
  | 'web-builder'
  | 'search-analyst'
  | 'map-analyst'
  | 'social-manager'
  | 'ads-planner';

export interface Agent {
  id: AgentType;
  title: string;
  subtitle: string;
  description: string;
  iconBg: string;
  iconColor: string;
  initialMessage: string;
}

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
  createdAt: Date;
  messages: Message[];
}

export interface User {
  id: string;
  email: string;
  planId: number;
  createdAt: Date;
}

export interface Plan {
  id: number;
  name: string;
  tokenLimit: number;
  price: number;
}

export interface TokenUsage {
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
}
