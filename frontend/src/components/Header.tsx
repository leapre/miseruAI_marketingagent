import { Zap, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useChat } from '../contexts/ChatContext';
import { agents } from '../lib/agents';

interface HeaderProps {
  showBack?: boolean;
}

export function Header({ showBack = false }: HeaderProps) {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { currentAgent, tokenUsage } = useChat();

  const agent = currentAgent ? agents[currentAgent] : null;

  const handleBack = () => {
    navigate('/');
  };

  return (
    <header className="py-4 px-6 flex justify-between items-center border-b border-gray-200 bg-white">
      <div className="flex items-center gap-4">
        {showBack && (
          <button
            onClick={handleBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
        )}

        {agent ? (
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 ${agent.iconBg} rounded-xl flex items-center justify-center`}>
              <Zap className={`h-5 w-5 ${agent.iconColor}`} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">{agent.title}</h2>
              <p className="text-sm text-gray-500">{agent.subtitle}</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">ミセルAI</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        {currentAgent && (
          <div className="text-right">
            <p className="text-xs text-gray-400">今月の使用量</p>
            <p className="text-sm font-medium text-gray-700">
              {Math.round(tokenUsage.totalTokens).toLocaleString()} / 10,000 トークン
            </p>
          </div>
        )}
        {!currentAgent && (
          <span className="text-sm text-gray-500">Free プラン</span>
        )}
        {user ? (
          <button
            onClick={signOut}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            ログアウト
          </button>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            ログイン
          </button>
        )}
        <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
      </div>
    </header>
  );
}
