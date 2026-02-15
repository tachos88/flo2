import React from 'react';
import { useAuth } from '../context/AuthContext';
import { NUTRITION_TIPS } from '../constants';
import { Heart } from 'lucide-react';

const NutritionTips: React.FC = () => {
  const { user, toggleFavoriteTip } = useAuth();

  if (!user) return null;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Voedingstips</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {NUTRITION_TIPS.map((tip) => {
          const isFavorite = user.favoriteTips.includes(tip.id);

          return (
            <div key={tip.id} className="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-md transition">
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-bold text-green-600 uppercase tracking-wide">
                  {tip.category}
                </span>
                <button 
                  onClick={() => toggleFavoriteTip(tip.id)}
                  className={`p-2 rounded-full hover:bg-gray-50 transition ${isFavorite ? 'text-red-500' : 'text-gray-300'}`}
                >
                  <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
                </button>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{tip.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{tip.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NutritionTips;