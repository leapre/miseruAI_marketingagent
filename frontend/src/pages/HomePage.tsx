import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { AgentCard } from '../components/AgentCard';
import { useChat } from '../contexts/ChatContext';
import { agentList } from '../lib/agents';
import type { AgentType } from '../types';

export function HomePage() {
  const navigate = useNavigate();
  const { setCurrentAgent } = useChat();

  const handleAgentSelect = (agentId: AgentType) => {
    setCurrentAgent(agentId);
    navigate(`/chat/${agentId}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center px-8 pb-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            何をお手伝いしましょうか？
          </h1>
          <p className="text-lg text-gray-500">
            目的に合わせたAIエージェントが、あなたのマーケティングを支援します。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl w-full">
          {agentList.map(agent => (
            <AgentCard
              key={agent.id}
              agent={agent}
              onClick={() => handleAgentSelect(agent.id)}
            />
          ))}
        </div>
      </main>

      <footer className="py-4 text-center text-sm text-gray-400">
        <p>&copy; 2026 ミセルAI. All rights reserved.</p>
      </footer>
    </div>
  );
}
