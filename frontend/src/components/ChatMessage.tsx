import { Zap } from 'lucide-react';
import type { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`chat-message flex gap-4 ${isUser ? 'justify-end' : ''}`}>
      {!isUser && (
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex-shrink-0 flex items-center justify-center">
          <Zap className="h-4 w-4 text-white" />
        </div>
      )}

      <div
        className={`rounded-2xl p-4 max-w-xl ${
          isUser
            ? 'bg-blue-600 text-white rounded-tr-none'
            : 'bg-white rounded-tl-none shadow-sm border border-gray-100'
        }`}
      >
        <p className={`whitespace-pre-line ${isUser ? '' : 'text-gray-700'}`}>
          {message.content}
        </p>
      </div>

      {isUser && (
        <div className="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0"></div>
      )}
    </div>
  );
}
