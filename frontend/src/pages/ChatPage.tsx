import { useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { ChatMessage } from '../components/ChatMessage';
import { ChatInput } from '../components/ChatInput';
import { useChat } from '../contexts/ChatContext';
import { agents } from '../lib/agents';
import type { AgentType } from '../types';
import { Loader2 } from 'lucide-react';

export function ChatPage() {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const { messages, isLoading, currentAgent, setCurrentAgent, sendMessage } = useChat();
  const chatAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (agentId && agentId in agents) {
      if (currentAgent !== agentId) {
        setCurrentAgent(agentId as AgentType);
      }
    } else {
      navigate('/');
    }
  }, [agentId, currentAgent, setCurrentAgent, navigate]);

  useEffect(() => {
    if (chatAreaRef.current) {
      chatAreaRef.current.scrollTop = chatAreaRef.current.scrollHeight;
    }
  }, [messages]);

  if (!currentAgent) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header showBack />

      <main
        ref={chatAreaRef}
        className="flex-1 overflow-y-auto p-6 scrollbar-hide"
      >
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map(message => (
            <ChatMessage key={message.id} message={message} />
          ))}

          {isLoading && (
            <div className="chat-message flex gap-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex-shrink-0 flex items-center justify-center">
                <Loader2 className="h-4 w-4 text-white animate-spin" />
              </div>
              <div className="bg-white rounded-2xl rounded-tl-none p-4 shadow-sm border border-gray-100">
                <p className="text-gray-500">考え中...</p>
              </div>
            </div>
          )}
        </div>
      </main>

      <ChatInput onSend={sendMessage} disabled={isLoading} />
    </div>
  );
}
