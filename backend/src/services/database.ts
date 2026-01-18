import { supabase } from '../utils/supabase.js';
import type { AgentType, ChatSession, Message, TokenUsageLog, User } from '../types/index.js';
import { v4 as uuidv4 } from 'uuid';

// ユーザー関連
export async function getUserById(userId: string): Promise<User | null> {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching user:', error);
    return null;
  }

  return data;
}

export async function getUserTokenUsageThisMonth(userId: string): Promise<number> {
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const { data, error } = await supabase
    .from('token_usage_logs')
    .select('total_tokens')
    .eq('user_id', userId)
    .gte('created_at', startOfMonth.toISOString());

  if (error) {
    console.error('Error fetching token usage:', error);
    return 0;
  }

  return data.reduce((sum, log) => sum + (log.total_tokens || 0), 0);
}

// チャットセッション関連
export async function createChatSession(
  userId: string | null,
  agentType: AgentType
): Promise<ChatSession> {
  const sessionId = uuidv4();
  const now = new Date();

  const { data, error } = await supabase
    .from('chat_sessions')
    .insert({
      id: sessionId,
      user_id: userId,
      agent_type: agentType,
      created_at: now.toISOString(),
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating chat session:', error);
    throw new Error('Failed to create chat session');
  }

  return {
    id: data.id,
    userId: data.user_id,
    agentType: data.agent_type,
    messages: [],
    createdAt: new Date(data.created_at),
    updatedAt: new Date(data.created_at),
  };
}

export async function getChatSession(sessionId: string): Promise<ChatSession | null> {
  const { data: sessionData, error: sessionError } = await supabase
    .from('chat_sessions')
    .select('*')
    .eq('id', sessionId)
    .single();

  if (sessionError || !sessionData) {
    return null;
  }

  const { data: messagesData, error: messagesError } = await supabase
    .from('chat_messages')
    .select('*')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: true });

  if (messagesError) {
    console.error('Error fetching messages:', messagesError);
  }

  const messages: Message[] = (messagesData || []).map(msg => ({
    id: msg.id,
    role: msg.role,
    content: msg.content,
    createdAt: new Date(msg.created_at),
  }));

  return {
    id: sessionData.id,
    userId: sessionData.user_id,
    agentType: sessionData.agent_type,
    messages,
    createdAt: new Date(sessionData.created_at),
    updatedAt: new Date(sessionData.created_at),
  };
}

export async function addMessageToSession(
  sessionId: string,
  role: 'user' | 'assistant',
  content: string
): Promise<Message> {
  const messageId = uuidv4();
  const now = new Date();

  const { data, error } = await supabase
    .from('chat_messages')
    .insert({
      id: messageId,
      session_id: sessionId,
      role,
      content,
      created_at: now.toISOString(),
    })
    .select()
    .single();

  if (error) {
    console.error('Error adding message:', error);
    throw new Error('Failed to add message');
  }

  return {
    id: data.id,
    role: data.role,
    content: data.content,
    createdAt: new Date(data.created_at),
  };
}

export async function getUserChatSessions(userId: string): Promise<ChatSession[]> {
  const { data, error } = await supabase
    .from('chat_sessions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching chat sessions:', error);
    return [];
  }

  return data.map(session => ({
    id: session.id,
    userId: session.user_id,
    agentType: session.agent_type,
    messages: [],
    createdAt: new Date(session.created_at),
    updatedAt: new Date(session.created_at),
  }));
}

// トークン使用量関連
export async function logTokenUsage(
  sessionId: string,
  userId: string | null,
  inputTokens: number,
  outputTokens: number,
  modelName: string = 'gemini-1.5-flash'
): Promise<TokenUsageLog> {
  const totalTokens = inputTokens + outputTokens;
  const cost = totalTokens * 0.0001; // 仮のコスト計算

  const { data, error } = await supabase
    .from('token_usage_logs')
    .insert({
      session_id: sessionId,
      user_id: userId,
      input_tokens: inputTokens,
      output_tokens: outputTokens,
      total_tokens: totalTokens,
      model_name: modelName,
      cost,
      created_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) {
    console.error('Error logging token usage:', error);
    throw new Error('Failed to log token usage');
  }

  return {
    id: data.id,
    sessionId: data.session_id,
    userId: data.user_id,
    inputTokens: data.input_tokens,
    outputTokens: data.output_tokens,
    totalTokens: data.total_tokens,
    modelName: data.model_name,
    cost: data.cost,
    createdAt: new Date(data.created_at),
  };
}

// プラン関連
export async function getUserPlanLimit(userId: string): Promise<number> {
  const { data, error } = await supabase
    .from('users')
    .select('plans(token_limit)')
    .eq('id', userId)
    .single();

  if (error || !data) {
    return 10000; // デフォルトのFreeプラン制限
  }

  return (data as unknown as { plans: { token_limit: number } }).plans?.token_limit || 10000;
}
