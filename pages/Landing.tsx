import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Brain, Activity } from 'lucide-react';
import PublicNavbar from '../components/PublicNavbar';

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-green-50 to-white pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
            Transformeer je leefstijl in <span className="text-green-600">4 of 8 weken</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            FLO2 begeleidt je stap voor stap naar betere slaap, meer beweging, gezondere voeding en een sterker mindset.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/register" className="bg-green-600 text-white text-lg px-8 py-4 rounded-full font-semibold hover:bg-green-700 transition shadow-lg hover:shadow-xl flex items-center gap-2">
              Start Nu <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why FLO2 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Persoonlijk Programma", icon: Activity, text: "Kies tussen een 4-weken kickstart of een volledig 8-weken transformatieprogramma, afgestemd op jouw tempo." },
              { title: "Dagelijkse Kenniskaarten", icon: Brain, text: "Elke dag ontvang je hapklare kennis over slaap, voeding, beweging en mindset. Geen overwhelm, wel resultaat." },
              { title: "Doelen & Voortgang", icon: CheckCircle, text: "Stel persoonlijke doelen en volg je groei. FLO2 neemt je stapsgewijs mee naar duurzame verandering." }
            ].map((card, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition">
                <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center text-green-600 mb-6">
                  <card.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{card.title}</h3>
                <p className="text-gray-600 leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Hoe het werkt</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", text: "Maak je account aan" },
              { step: "02", text: "Kies je programma" },
              { step: "03", text: "Volg dagelijkse tips" },
              { step: "04", text: "Bereik je doelen" }
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="text-6xl font-bold text-green-100 mb-4">{item.step}</div>
                <h3 className="text-lg font-semibold text-gray-800 absolute top-8 left-0 right-0">{item.text}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Kies jouw startpunt</h2>
           <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
             {/* 4 Weeks */}
             <div className="border border-gray-200 rounded-3xl p-8 hover:border-green-300 transition relative">
               <h3 className="text-2xl font-bold text-gray-900">4 Weken Kickstart</h3>
               <p className="text-gray-500 mt-2">Perfect om te starten</p>
               <div className="my-6">
                 <span className="text-4xl font-bold text-gray-900">€29,99</span>
               </div>
               <ul className="space-y-4 mb-8">
                 <li className="flex gap-3 text-gray-600"><CheckCircle size={20} className="text-green-500" /> 4 weken content</li>
                 <li className="flex gap-3 text-gray-600"><CheckCircle size={20} className="text-green-500" /> Dagelijkse tips</li>
                 <li className="flex gap-3 text-gray-600"><CheckCircle size={20} className="text-green-500" /> Basis doelen tracker</li>
               </ul>
               <Link to="/register" className="block w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 rounded-xl transition">
                 Kies Kickstart
               </Link>
             </div>

             {/* 8 Weeks */}
             <div className="border-2 border-green-500 rounded-3xl p-8 shadow-xl relative bg-white">
               <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-2xl">
                 MEEST GEKOZEN
               </div>
               <h3 className="text-2xl font-bold text-gray-900">8 Weken Transformatie</h3>
               <p className="text-gray-500 mt-2">Volledige transformatie</p>
               <div className="my-6">
                 <span className="text-4xl font-bold text-gray-900">€49,99</span>
               </div>
               <ul className="space-y-4 mb-8">
                 <li className="flex gap-3 text-gray-600"><CheckCircle size={20} className="text-green-500" /> 8 weken content</li>
                 <li className="flex gap-3 text-gray-600"><CheckCircle size={20} className="text-green-500" /> Uitgebreide analyses</li>
                 <li className="flex gap-3 text-gray-600"><CheckCircle size={20} className="text-green-500" /> Persoonlijk dashboard</li>
               </ul>
               <Link to="/register" className="block w-full text-center bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition">
                 Start Transformatie
               </Link>
             </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 py-12 text-center">
        <p className="text-gray-500">© 2025 FLO2. Alle rechten voorbehouden.</p>
      </footer>
    </div>
  );
};

export default Landing;