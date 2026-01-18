import type { AgentType, Message, ChatSession } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

interface ChatResponse {
  sessionId: string;
  message: Message;
  tokenUsage: {
    inputTokens: number;
    outputTokens: number;
    totalTokens: number;
  };
}

interface UsageData {
  currentUsage: number;
  limit: number;
  remaining: number;
  usagePercentage: number;
}

async function fetchWithAuth<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = localStorage.getItem('supabase-auth-token');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  return response.json();
}

export async function sendChatMessage(
  agentType: AgentType,
  message: string,
  sessionId?: string
): Promise<ApiResponse<ChatResponse>> {
  return fetchWithAuth<ChatResponse>('/api/chat', {
    method: 'POST',
    body: JSON.stringify({
      agentType,
      message,
      sessionId,
    }),
  });
}

export async function getChatSessions(): Promise<ApiResponse<ChatSession[]>> {
  return fetchWithAuth<ChatSession[]>('/api/sessions');
}

export async function getChatSession(
  sessionId: string
): Promise<ApiResponse<ChatSession>> {
  return fetchWithAuth<ChatSession>(`/api/sessions/${sessionId}`);
}

export async function getUsage(): Promise<ApiResponse<UsageData>> {
  return fetchWithAuth<UsageData>('/api/usage');
}
