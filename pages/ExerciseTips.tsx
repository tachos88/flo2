import React from 'react';
import { useAuth } from '../context/AuthContext';
import { EXERCISE_TIPS } from '../constants';
import { Clock, BarChart, CheckSquare, Square } from 'lucide-react';

const ExerciseTips: React.FC = () => {
  const { user, toggleExerciseCompletion } = useAuth();

  if (!user) return null;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Beweegtips</h1>

      <div className="space-y-4">
        {EXERCISE_TIPS.map((tip) => {
          const isCompleted = user.completedExercises.includes(tip.id);
          
          let levelColor = 'bg-gray-100 text-gray-600';
          if (tip.level === 'Beginner') levelColor = 'bg-green-100 text-green-800';
          if (tip.level === 'Gemiddeld') levelColor = 'bg-orange-100 text-orange-800';
          if (tip.level === 'Gevorderd') levelColor = 'bg-red-100 text-red-800';

          return (
            <div 
              key={tip.id}
              className={`bg-white p-6 rounded-2xl border flex flex-col md:flex-row gap-6 items-start md:items-center transition
                ${isCompleted ? 'border-green-200 bg-green-50/20' : 'border-gray-200 hover:border-green-300'}
              `}
            >
               <div className="flex-1">
                 <div className="flex flex-wrap gap-2 mb-2">
                   <span className={`px-2 py-0.5 rounded text-xs font-semibold ${levelColor} flex items-center gap-1`}>
                     <BarChart size={12} /> {tip.level}
                   </span>
                   <span className="px-2 py-0.5 rounded text-xs font-semibold bg-blue-50 text-blue-700 flex items-center gap-1">
                     <Clock size={12} /> {tip.duration}
                   </span>
                 </div>
                 <h3 className="text-lg font-bold text-gray-900 mb-1">{tip.title}</h3>
                 <p className="text-gray-600 text-sm">{tip.description}</p>
               </div>

               <button
                 onClick={() => toggleExerciseCompletion(tip.id)}
                 className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition
                   ${isCompleted ? 'text-green-700 bg-green-100' : 'text-gray-500 hover:bg-gray-100'}
                 `}
               >
                 {isCompleted ? <CheckSquare size={20} /> : <Square size={20} />}
                 <span>{isCompleted ? 'Gedaan!' : 'Afvinken'}</span>
               </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExerciseTips;