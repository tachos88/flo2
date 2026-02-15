import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { KNOWLEDGE_CARDS } from '../constants';
import { CATEGORY_COLORS } from '../types';
import { CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';

const KnowledgeCards: React.FC = () => {
  const { user, toggleCardCompletion } = useAuth();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!user) return null;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Kenniskaarten</h1>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {KNOWLEDGE_CARDS.map((card) => {
          const isCompleted = user.completedCards.includes(card.id);
          const isExpanded = expandedId === card.id;

          return (
            <div 
              key={card.id} 
              className={`bg-white rounded-2xl border transition-all duration-300
                ${isCompleted ? 'border-green-200 bg-green-50/30' : 'border-gray-200 hover:shadow-md'}
              `}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-2 py-1 rounded text-xs font-semibold border ${CATEGORY_COLORS[card.category]}`}>
                    {card.category}
                  </span>
                  <div className="text-xs font-medium text-gray-400">Dag {card.day}</div>
                </div>

                <h3 className="font-bold text-gray-900 mb-2">{card.title}</h3>
                
                <div 
                  className={`text-gray-600 text-sm leading-relaxed overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-96' : 'max-h-20'}`}
                >
                  {card.content}
                </div>

                <button 
                  onClick={() => setExpandedId(isExpanded ? null : card.id)}
                  className="mt-2 text-green-600 text-xs font-semibold flex items-center hover:underline focus:outline-none"
                >
                  {isExpanded ? (
                    <>Lees minder <ChevronUp size={14} className="ml-1" /></>
                  ) : (
                    <>Lees meer <ChevronDown size={14} className="ml-1" /></>
                  )}
                </button>
              </div>

              <div className="px-6 py-4 border-t border-gray-100 flex justify-end">
                <button
                  onClick={() => toggleCardCompletion(card.id)}
                  className={`
                    flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors
                    ${isCompleted 
                      ? 'text-green-700 bg-green-100' 
                      : 'text-gray-500 hover:bg-gray-100'}
                  `}
                >
                  <CheckCircle size={18} />
                  {isCompleted ? 'Gelezen' : 'Markeer als gelezen'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default KnowledgeCards;