import { Monitor, Search, MapPin, MessageSquare, PieChart } from 'lucide-react';
import type { Agent } from '../types';

interface AgentCardProps {
  agent: Agent;
  onClick: () => void;
}

const iconMap = {
  'web-builder': Monitor,
  'search-analyst': Search,
  'map-analyst': MapPin,
  'social-manager': MessageSquare,
  'ads-planner': PieChart,
};

export function AgentCard({ agent, onClick }: AgentCardProps) {
  const Icon = iconMap[agent.id];

  return (
    <div
      className="agent-card bg-white rounded-2xl p-6 border border-gray-200 cursor-pointer"
      onClick={onClick}
    >
      <div className={`w-12 h-12 ${agent.iconBg} rounded-xl flex items-center justify-center mb-4`}>
        <Icon className={`h-6 w-6 ${agent.iconColor}`} />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-1">{agent.title}</h3>
      <p className="text-xs text-gray-500 mb-3">{agent.subtitle}</p>
      <p className="text-sm text-gray-600">{agent.description}</p>
    </div>
  );
}
