import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ProgramType } from '../types';
import { CheckCircle } from 'lucide-react';

const Onboarding: React.FC = () => {
  const { user, updateUserProgram } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<ProgramType>(null);

  if (!user) return <Navigate to="/login" replace />;
  // If already onboarded, go to dashboard
  if (user.onboardingComplete) return <Navigate to="/dashboard" replace />;

  const handleComplete = () => {
    if (selected) {
      updateUserProgram(selected);
      navigate('/doelen'); // First time users go to goal setting
    }
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900">Kies jouw programma</h1>
          <p className="text-gray-500 mt-3 text-lg">
            Welk tempo past het beste bij jouw doelen?
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Option 1 */}
          <div
            onClick={() => setSelected('4weeks')}
            className={`cursor-pointer rounded-2xl border-2 p-6 transition-all relative
              ${selected === '4weeks' ? 'border-green-500 bg-green-50 shadow-md' : 'border-gray-200 hover:border-green-200'}
            `}
          >
            {selected === '4weeks' && (
              <div className="absolute top-4 right-4 text-green-600">
                <CheckCircle size={24} fill="currentColor" className="text-white" />
              </div>
            )}
            <h3 className="text-xl font-bold text-gray-900">4 Weken Kickstart</h3>
            <p className="text-gray-600 mt-2">
              Een intensief programma om snel resultaat te zien en de basis te leggen voor een gezonde leefstijl.
            </p>
          </div>

          {/* Option 2 */}
          <div
            onClick={() => setSelected('8weeks')}
            className={`cursor-pointer rounded-2xl border-2 p-6 transition-all relative
              ${selected === '8weeks' ? 'border-green-500 bg-green-50 shadow-md' : 'border-gray-200 hover:border-green-200'}
            `}
          >
            {selected === '8weeks' && (
              <div className="absolute top-4 right-4 text-green-600">
                <CheckCircle size={24} fill="currentColor" className="text-white" />
              </div>
            )}
            <h3 className="text-xl font-bold text-gray-900">8 Weken Transformatie</h3>
            <p className="text-gray-600 mt-2">
              Ons meest gekozen programma voor duurzame gedragsverandering en diepgaande resultaten.
            </p>
          </div>
        </div>

        <button
          onClick={handleComplete}
          disabled={!selected}
          className="w-full bg-green-600 text-white text-lg font-semibold py-4 rounded-xl hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Start Mijn Programma
        </button>
      </div>
    </div>
  );
};

export default Onboarding;