import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { isUserOnboarded } from '../lib/users';
import { ProgramType } from '../types';
import { CheckCircle, Zap, Leaf } from 'lucide-react';

const PROGRAMS = [
  {
    id: '4weeks' as const,
    title: '4 Weken Kickstart',
    tagline: 'Snel resultaat',
    description: 'Een intensief programma om snel resultaat te zien en de basis te leggen voor een gezonde leefstijl.',
    duration: '4 weken',
    icon: Zap,
    highlight: 'Ideaal als je een duwtje in de rug wilt',
  },
  {
    id: '8weeks' as const,
    title: '8 Weken Transformatie',
    tagline: 'Meest gekozen',
    description: 'Ons populairste programma voor duurzame gedragsverandering en diepgaande resultaten.',
    duration: '8 weken',
    icon: Leaf,
    highlight: 'Voor blijvende verandering in leefstijl',
  },
];

const Onboarding: React.FC = () => {
  const { user, loading, updateUserProgram } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<ProgramType>(null);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center">
        <p className="text-gray-500">Laden...</p>
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  if (isUserOnboarded(user)) return <Navigate to="/dashboard" replace />;

  const handleComplete = () => {
    if (selected) {
      updateUserProgram(selected);
      navigate('/doelen');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-10 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="max-w-3xl w-full">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-green-600 font-medium text-sm uppercase tracking-wide mb-2">
            Stap 1 van 2
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Welkom{user.displayName ? `, ${user.displayName}` : ''}
          </h1>
          <p className="text-gray-600 mt-3 text-lg max-w-xl mx-auto">
            Kies het programma dat het beste past bij jouw doelen. Je kunt later altijd je voortgang bekijken.
          </p>
        </div>

        {/* Program cards */}
        <div className="grid md:grid-cols-2 gap-5 mb-10">
          {PROGRAMS.map((program) => {
            const Icon = program.icon;
            const isSelected = selected === program.id;
            return (
              <button
                key={program.id}
                type="button"
                onClick={() => setSelected(program.id)}
                className={`text-left rounded-2xl border-2 p-6 transition-all relative overflow-hidden
                  ${isSelected
                    ? 'border-green-500 bg-white shadow-lg ring-2 ring-green-500/20'
                    : 'border-gray-200 bg-white hover:border-green-300 hover:shadow-md'
                  }
                `}
              >
                {isSelected && (
                  <div className="absolute top-4 right-4 text-green-600">
                    <CheckCircle size={26} strokeWidth={2.5} />
                  </div>
                )}
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 ${isSelected ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}>
                  <Icon size={24} />
                </div>
                <span className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                  {program.tagline}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mt-1">
                  {program.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {program.duration}
                </p>
                <p className="text-gray-600 mt-3 leading-relaxed">
                  {program.description}
                </p>
                <p className="text-sm text-green-700 font-medium mt-3">
                  {program.highlight}
                </p>
              </button>
            );
          })}
        </div>

        {/* CTA */}
        <button
          type="button"
          onClick={handleComplete}
          disabled={!selected}
          className="w-full bg-green-600 text-white text-lg font-semibold py-4 rounded-xl hover:bg-green-700 active:bg-green-800 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-green-600/25"
        >
          Doorgaan naar doelen
        </button>
      </div>
    </div>
  );
};

export default Onboarding;