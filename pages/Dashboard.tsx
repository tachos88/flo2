import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { KNOWLEDGE_CARDS } from '../constants';
import { CATEGORY_COLORS, CATEGORY_BG, GoalData } from '../types';
import { BookOpen, Activity, Utensils, Target, CheckCircle2 } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user, toggleCardCompletion } = useAuth();

  if (!user) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-500">Laden...</p>
      </div>
    );
  }

  const displayName = (user.displayName || user.email || '').trim();
  const firstName = displayName ? displayName.split(/\s+/)[0] : null;
  const goals = user.goals && typeof user.goals === 'object' ? user.goals : {
    Slaap: { goal: '', progress: 0 },
    Voeding: { goal: '', progress: 0 },
    Beweging: { goal: '', progress: 0 },
    Mindset: { goal: '', progress: 0 },
  };

  // Mocking the current day calculation - assuming day 3 for demo
  const currentDay = 3;
  const currentWeek = 1;

  // Find today's card
  const todaysCard = KNOWLEDGE_CARDS.find(c => c.day === currentDay);
  const isCardCompleted = todaysCard ? (user.completedCards || []).includes(todaysCard.id) : false;

  // Calculate weekly progress
  const weeklyCards = KNOWLEDGE_CARDS.slice(0, 7);
  const completedWeekly = weeklyCards.filter(c => (user.completedCards || []).includes(c.id)).length;
  const progressPercentage = (completedWeekly / 7) * 100;

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          Welkom terug{firstName ? <>, <span className="text-green-600">{firstName}</span>!</> : '!'}
        </h1>
        <p className="text-gray-500 mt-1">Week {currentWeek}, Dag {currentDay}</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Today's Knowledge Card */}
          {todaysCard && (
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 relative overflow-hidden">
               <div className={`absolute top-0 left-0 w-2 h-full ${CATEGORY_BG[todaysCard.category]}`}></div>
               <div className="mb-4 flex justify-between items-start">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${CATEGORY_COLORS[todaysCard.category]}`}>
                    {todaysCard.category}
                  </span>
                  <span className="text-gray-400 text-sm">Dag {currentDay}</span>
               </div>
               <h2 className="text-2xl font-bold text-gray-900 mb-4">{todaysCard.title}</h2>
               <p className="text-gray-600 leading-relaxed mb-8">
                 {todaysCard.content}
               </p>
               <button 
                 onClick={() => toggleCardCompletion(todaysCard.id)}
                 className={`
                    flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all
                    ${isCardCompleted 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-green-600 text-white hover:bg-green-700 shadow-md hover:shadow-lg'}
                 `}
               >
                 {isCardCompleted ? (
                   <>
                     <CheckCircle2 size={20} />
                     Gelezen
                   </>
                 ) : (
                   'Markeer als gelezen'
                 )}
               </button>
            </section>
          )}

          {/* Quick Access Grid */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Snel naar</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { to: '/kenniskaarten', label: 'Kennis', icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                { to: '/beweegtips', label: 'Bewegen', icon: Activity, color: 'text-orange-600', bg: 'bg-orange-50' },
                { to: '/voedingstips', label: 'Voeding', icon: Utensils, color: 'text-green-600', bg: 'bg-green-50' },
                { to: '/doelen', label: 'Doelen', icon: Target, color: 'text-blue-600', bg: 'bg-blue-50' },
              ].map((item, idx) => (
                <Link 
                  key={idx}
                  to={item.to}
                  className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col items-center justify-center gap-3 h-32"
                >
                  <div className={`w-10 h-10 rounded-full ${item.bg} flex items-center justify-center`}>
                    <item.icon size={20} className={item.color} />
                  </div>
                  <span className="font-medium text-gray-700">{item.label}</span>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Column (Progress) */}
        <div className="space-y-6">
          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Jouw week voortgang</h3>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-green-600">{completedWeekly}</span>
              <span className="text-gray-500 mb-1">/ 7 kaarten</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div 
                className="bg-green-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Ga zo door! Je bent goed op weg deze week.
            </p>
          </section>

          {/* Mini Goals Preview */}
          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-4">
               <h3 className="font-bold text-gray-900">Mijn Doelen</h3>
               <Link to="/doelen" className="text-xs text-green-600 font-medium hover:underline">Bekijk alles</Link>
            </div>
            <div className="space-y-4">
              {Object.entries(goals).map(([key, d]) => {
                const data = (d || { goal: '', progress: 0 }) as GoalData;
                return (
                  <div key={key}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600 font-medium">{key}</span>
                      <span className="text-gray-400">{data.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div 
                        className="bg-blue-500 h-1.5 rounded-full"
                        style={{ width: `${data.progress}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;