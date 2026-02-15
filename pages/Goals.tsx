import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { SUGGESTED_GOALS } from '../constants';
import { User } from '../types';
import { Edit2, Save, ChevronRight, Check } from 'lucide-react';

const Goals: React.FC = () => {
  const { user, updateUserGoals, updateGoalProgress } = useAuth();
  const [wizardStep, setWizardStep] = useState(0);
  const [wizardGoals, setWizardGoals] = useState({
    Slaap: '', Voeding: '', Beweging: '', Mindset: ''
  });
  
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [tempGoalText, setTempGoalText] = useState('');

  if (!user) return null;

  const goals = user.goals && typeof user.goals === 'object' ? user.goals : {
    Slaap: { goal: '', progress: 0 },
    Voeding: { goal: '', progress: 0 },
    Beweging: { goal: '', progress: 0 },
    Mindset: { goal: '', progress: 0 },
  };

  // Check if user has empty goals to trigger wizard
  const hasEmptyGoals = !(goals.Slaap && goals.Slaap.goal);
  const showWizard = hasEmptyGoals || wizardStep > 0;

  const categories = ['Slaap', 'Voeding', 'Beweging', 'Mindset'] as const;

  /* --- WIZARD LOGIC --- */
  if (showWizard && wizardStep < 4) {
    const category = categories[wizardStep];
    const handleNext = () => setWizardStep(prev => prev + 1);
    
    return (
      <div className="max-w-2xl mx-auto py-12">
        <div className="mb-8">
          <div className="flex gap-2 mb-4">
            {[0, 1, 2, 3].map(step => (
              <div key={step} className={`h-2 flex-1 rounded-full ${step <= wizardStep ? 'bg-green-600' : 'bg-gray-200'}`} />
            ))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Wat wil je verbeteren aan je {category.toUpperCase()}?</h2>
        </div>

        <input
          type="text"
          placeholder="Typ je doel..."
          className="w-full p-4 text-lg border border-gray-300 rounded-xl mb-6 focus:ring-2 focus:ring-green-500 outline-none"
          value={wizardGoals[category]}
          onChange={(e) => setWizardGoals({ ...wizardGoals, [category]: e.target.value })}
        />

        <div className="mb-8">
          <p className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">Suggesties:</p>
          <div className="space-y-2">
            {SUGGESTED_GOALS[category].map((suggestion, idx) => (
              <button
                key={idx}
                onClick={() => setWizardGoals({ ...wizardGoals, [category]: suggestion })}
                className="block w-full text-left p-3 rounded-lg bg-gray-50 hover:bg-green-50 hover:text-green-700 transition text-sm text-gray-700"
              >
                + {suggestion}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleNext}
          disabled={!wizardGoals[category]}
          className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 disabled:opacity-50 transition flex justify-center items-center gap-2"
        >
          Volgende <ChevronRight size={20} />
        </button>
      </div>
    );
  }

  if (showWizard && wizardStep === 4) {
    // Summary Step
    const handleSaveAll = () => {
      const newGoals = {
        Slaap: { goal: wizardGoals.Slaap, progress: 0 },
        Voeding: { goal: wizardGoals.Voeding, progress: 0 },
        Beweging: { goal: wizardGoals.Beweging, progress: 0 },
        Mindset: { goal: wizardGoals.Mindset, progress: 0 },
      };
      updateUserGoals(newGoals);
      setWizardStep(0); // Exit wizard
    };

    return (
      <div className="max-w-2xl mx-auto py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Dit zijn jouw doelen!</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-8">
          {categories.map((cat) => (
            <div key={cat} className="p-4 border-b border-gray-100 last:border-0 flex justify-between items-center">
              <span className="font-bold text-green-600 w-24">{cat}</span>
              <span className="text-gray-800 flex-1">{wizardGoals[cat]}</span>
            </div>
          ))}
        </div>
        <button
          onClick={handleSaveAll}
          className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition"
        >
          Bevestig & Start
        </button>
      </div>
    );
  }

  /* --- DASHBOARD LOGIC --- */
  const startEditing = (cat: string, currentGoal: string) => {
    setIsEditing(cat);
    setTempGoalText(currentGoal);
  };

  const saveEdit = (cat: keyof User['goals']) => {
    if (tempGoalText.trim()) {
      const updatedGoals = { ...goals };
      updatedGoals[cat] = { ...updatedGoals[cat], goal: tempGoalText };
      updateUserGoals(updatedGoals);
    }
    setIsEditing(null);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Mijn Doelen</h1>
      <div className="grid gap-6">
        {(Object.keys(goals) as Array<keyof User['goals']>).map((category) => {
          const goalData = goals[category] || { goal: '', progress: 0 };
          
          return (
            <div key={category} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-bold uppercase tracking-wide text-gray-400">{category}</span>
                
                {isEditing === category ? (
                  <button onClick={() => saveEdit(category)} className="text-green-600 hover:bg-green-50 p-2 rounded-full">
                    <Save size={18} />
                  </button>
                ) : (
                  <button onClick={() => startEditing(category, goalData.goal)} className="text-gray-400 hover:text-gray-600 p-2 rounded-full">
                    <Edit2 size={16} />
                  </button>
                )}
              </div>

              {isEditing === category ? (
                <input
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-lg mb-4"
                  value={tempGoalText}
                  onChange={(e) => setTempGoalText(e.target.value)}
                  autoFocus
                />
              ) : (
                <h3 className="text-xl font-medium text-gray-900 mb-6 min-h-[1.75rem]">{goalData.goal}</h3>
              )}

              <div className="space-y-2">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Voortgang</span>
                  <span>{goalData.progress}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={goalData.progress}
                  onChange={(e) => updateGoalProgress(category, parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Goals;