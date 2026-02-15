import React from 'react';
import PublicNavbar from '../components/PublicNavbar';
import { Battery, Shield, Smile, Brain, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const WhyLifestyle: React.FC = () => {
  const benefits = [
      {
          icon: Battery,
          color: "text-yellow-600",
          bg: "bg-yellow-100",
          title: "Meer Energie",
          text: "Voel je je vaak moe in de middag? Een gezonde leefstijl stabiliseert je energieniveau. Door de juiste voeding en voldoende slaap sta je 's ochtends fit op en heb je energie voor de hele dag."
      },
      {
          icon: Shield,
          color: "text-green-600",
          bg: "bg-green-100",
          title: "Sterker Immuunsysteem",
          text: "Goede voeding en beweging versterken je weerstand. Je bent minder vatbaar voor ziektes, herstelt sneller en bouwt een sterk en weerbaar lichaam op voor de toekomst."
      },
      {
          icon: Brain,
          color: "text-purple-600",
          bg: "bg-purple-100",
          title: "Scherpe Focus",
          text: "Brain fog? Gezonde gewoontes verbeteren je cognitieve functies. Je kunt je beter concentreren, onthoudt dingen makkelijker en bent productiever op je werk of studie."
      },
      {
          icon: Smile,
          color: "text-orange-600",
          bg: "bg-orange-100",
          title: "Mentaal Welzijn",
          text: "Er is een directe link tussen je darmen, beweging en je brein. Een gezonde leefstijl vermindert stresshormonen en stimuleert geluksstofjes zoals dopamine en serotonine."
      }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6">
                Waarom kiezen voor een <span className="text-green-600">gezonde leefstijl?</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                Het gaat niet om 'moeten' of om er perfect uitzien. Het gaat om hoe je je voelt.
                Ontdek wat een investering in jezelf je oplevert.
            </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                  {benefits.map((item, idx) => (
                      <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
                          <div className={`${item.bg} w-14 h-14 rounded-2xl flex items-center justify-center ${item.color} mb-6`}>
                              <item.icon size={28} />
                          </div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                          <p className="text-gray-600 leading-relaxed text-lg">
                              {item.text}
                          </p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Scientific Note */}
      <section className="bg-gray-900 py-16 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
              <h2 className="text-2xl font-bold mb-4">Wetenschappelijk Onderbouwd</h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                  Onderzoek toont aan dat 80% van de chronische ziektes voorkomen kan worden door leefstijlveranderingen.
                  Kleine aanpassingen in je dagelijkse routine hebben een cumulatief effect. 
                  Het is nooit te laat om te beginnen.
              </p>
          </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
          <div className="max-w-3xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Investeer in je toekomst</h2>
              <p className="text-gray-600 mb-8 text-lg">
                  Je hebt maar één lichaam. Zorg er goed voor met FLO2.
              </p>
              <Link to="/register" className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-full font-bold hover:bg-green-700 transition shadow-lg">
                  Start Nu <ArrowRight size={20} />
              </Link>
          </div>
      </section>

      <footer className="bg-gray-50 border-t border-gray-200 py-12 text-center">
        <p className="text-gray-500">© 2025 FLO2. Alle rechten voorbehouden.</p>
      </footer>
    </div>
  );
};

export default WhyLifestyle;