import React from 'react';
import PublicNavbar from '../components/PublicNavbar';
import { Moon, Utensils, Activity, Brain, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Method: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      
      <div className="bg-green-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Onze 4 Pijlers Methode</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Gezondheid is niet één ding. Het is een balans tussen verschillende elementen. 
                Bij FLO2 focussen we op de vier essentiële pijlers die samen zorgen voor duurzame verandering.
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="space-y-20">
              {/* Slaap */}
              <div className="flex flex-col md:flex-row gap-12 items-center">
                  <div className="flex-1">
                      <div className="bg-indigo-100 w-16 h-16 rounded-2xl flex items-center justify-center text-indigo-600 mb-6">
                          <Moon size={32} />
                      </div>
                      <h2 className="text-3xl font-bold text-gray-900 mb-4">Slaap: Het Fundament</h2>
                      <p className="text-gray-600 text-lg leading-relaxed mb-6">
                          Slaap is de basis van alles. Zonder goed herstel kan je lichaam niet presteren en je geest niet focussen. 
                          We leren je technieken om niet alleen langer, maar vooral kwalitatiever te slapen.
                          Van slaaphygiëne tot het begrijpen van je circadiaans ritme.
                      </p>
                      <ul className="space-y-3 mb-6">
                          <li className="flex items-center gap-2 text-gray-700">
                              <span className="w-2 h-2 bg-indigo-500 rounded-full"></span> Sneller in slaap vallen
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                              <span className="w-2 h-2 bg-indigo-500 rounded-full"></span> Diepere herstelfases
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                              <span className="w-2 h-2 bg-indigo-500 rounded-full"></span> Uitgerust wakker worden
                          </li>
                      </ul>
                  </div>
                  <div className="flex-1 bg-indigo-50 rounded-3xl h-64 md:h-96 w-full flex items-center justify-center">
                      <Moon size={80} className="text-indigo-200" />
                  </div>
              </div>

              {/* Voeding */}
              <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
                  <div className="flex-1">
                      <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center text-green-600 mb-6">
                          <Utensils size={32} />
                      </div>
                      <h2 className="text-3xl font-bold text-gray-900 mb-4">Voeding: Je Brandstof</h2>
                      <p className="text-gray-600 text-lg leading-relaxed mb-6">
                          Geen streng dieet, maar slimme keuzes. Wij geloven in voeding die je energie geeft in plaats van kost.
                          Leer hoe je bloedsuikerspiegel stabiel houdt, welke macronutriënten je nodig hebt en hoe je
                          gezond eten makkelijk en lekker maakt.
                      </p>
                       <ul className="space-y-3 mb-6">
                          <li className="flex items-center gap-2 text-gray-700">
                              <span className="w-2 h-2 bg-green-500 rounded-full"></span> Stabiele energie gedurende de dag
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                              <span className="w-2 h-2 bg-green-500 rounded-full"></span> Geen hongergevoel of cravings
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                              <span className="w-2 h-2 bg-green-500 rounded-full"></span> Praktische maaltijdplanning
                          </li>
                      </ul>
                  </div>
                  <div className="flex-1 bg-green-50 rounded-3xl h-64 md:h-96 w-full flex items-center justify-center">
                      <Utensils size={80} className="text-green-200" />
                  </div>
              </div>

              {/* Beweging */}
              <div className="flex flex-col md:flex-row gap-12 items-center">
                  <div className="flex-1">
                      <div className="bg-orange-100 w-16 h-16 rounded-2xl flex items-center justify-center text-orange-600 mb-6">
                          <Activity size={32} />
                      </div>
                      <h2 className="text-3xl font-bold text-gray-900 mb-4">Beweging: Vier je Lichaam</h2>
                      <p className="text-gray-600 text-lg leading-relaxed mb-6">
                          Je hoeft geen topsporter te zijn om de voordelen van beweging te ervaren. 
                          Het gaat om consistentie en plezier. Wij helpen je beweging te integreren in je dagelijks leven,
                          of dat nu wandelen, krachttraining of yoga is.
                      </p>
                      <ul className="space-y-3 mb-6">
                          <li className="flex items-center gap-2 text-gray-700">
                              <span className="w-2 h-2 bg-orange-500 rounded-full"></span> Sterker en fitter voelen
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                              <span className="w-2 h-2 bg-orange-500 rounded-full"></span> Betere houding en minder pijn
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                              <span className="w-2 h-2 bg-orange-500 rounded-full"></span> Beweging als stress-release
                          </li>
                      </ul>
                  </div>
                  <div className="flex-1 bg-orange-50 rounded-3xl h-64 md:h-96 w-full flex items-center justify-center">
                      <Activity size={80} className="text-orange-200" />
                  </div>
              </div>

               {/* Mindset */}
               <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
                  <div className="flex-1">
                      <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                          <Brain size={32} />
                      </div>
                      <h2 className="text-3xl font-bold text-gray-900 mb-4">Mindset: De Sleutel</h2>
                      <p className="text-gray-600 text-lg leading-relaxed mb-6">
                          Gedragsverandering begint in je hoofd. Oude patronen doorbreken, omgaan met stress en
                          lief zijn voor jezelf zijn essentieel voor succes op de lange termijn. 
                          Met FLO2 train je ook je mentale spieren.
                      </p>
                       <ul className="space-y-3 mb-6">
                          <li className="flex items-center gap-2 text-gray-700">
                              <span className="w-2 h-2 bg-blue-500 rounded-full"></span> Stressmanagement en rust
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                              <span className="w-2 h-2 bg-blue-500 rounded-full"></span> Positieve zelfspraak
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                              <span className="w-2 h-2 bg-blue-500 rounded-full"></span> Omgaan met tegenslagen
                          </li>
                      </ul>
                  </div>
                  <div className="flex-1 bg-blue-50 rounded-3xl h-64 md:h-96 w-full flex items-center justify-center">
                      <Brain size={80} className="text-blue-200" />
                  </div>
              </div>
          </div>
      </div>

      <section className="bg-gray-50 py-16 text-center">
          <div className="max-w-3xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Klaar om deze methode toe te passen?</h2>
              <p className="text-gray-600 mb-8 text-lg">
                  Start vandaag nog met het FLO2 programma en ontdek wat deze 4 pijlers voor jou kunnen doen.
              </p>
              <Link to="/register" className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-full font-bold hover:bg-green-700 transition shadow-lg">
                  Start Je Programma <ArrowRight size={20} />
              </Link>
          </div>
      </section>

      <footer className="bg-white border-t border-gray-200 py-12 text-center">
        <p className="text-gray-500">© 2025 FLO2. Alle rechten voorbehouden.</p>
      </footer>
    </div>
  );
};

export default Method;