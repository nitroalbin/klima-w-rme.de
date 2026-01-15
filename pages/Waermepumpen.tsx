
import React from 'react';
import { Link } from 'react-router-dom';
import { Thermometer, Leaf, Check, ShieldAlert, Award, ShieldCheck, Euro } from 'lucide-react';
import { FGAS_NOTICE } from '../constants';

const Waermepumpen: React.FC = () => {
  return (
    <div className="bg-white pb-20">
      {/* Product Hero */}
      <section className="bg-gray-900 text-white py-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-10">
          <Thermometer size={500} strokeWidth={1} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-extrabold mb-6 leading-tight">Hocheffiziente <span className="text-blue-400">Wärmepumpen</span></h1>
              <p className="text-xl text-gray-300 mb-8 max-w-xl">Nachhaltige Heizlösungen für Ihr Zuhause. Nutzen Sie Umweltenergie und sparen Sie bis zu 70% Ihrer Heizkosten.</p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg flex items-center space-x-2 border border-white/20">
                  <Leaf className="text-green-400" size={18} /> <span>100% Ökologisch</span>
                </div>
                <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg flex items-center space-x-2 border border-white/20">
                  <Euro className="text-blue-400" size={18} /> <span>Staatliche Förderung</span>
                </div>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-4 rounded-3xl border border-white/10">
              <img src="assets/wpW.webp" alt="Moderne Wärmepumpe im Einsatz" className="rounded-2xl w-full shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Product Details - Exakt gleiches Layout wie Klimaanlagen */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Zukunftssicher Heizen & Kühlen</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">Wärmepumpen sind die Antwort auf steigende Energiepreise. Sie wandeln Umgebungswärme hocheffizient in Heizenergie um und können im Sommer sogar kühlen.</p>
              
              {/* Zweites Produktbild */}
              <div className="rounded-[2rem] overflow-hidden shadow-lg border border-gray-100">
                <img src="/assets/wpS.webp" alt="Installation einer Wärmepumpe durch Fachpersonal" className="w-full h-auto" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { title: "Förderfähig", desc: "Bis zu 70% staatliche Zuschüsse möglich.", icon: <Euro className="text-blue-600" /> },
                { title: "Hoher Wirkungsgrad", desc: "COP-Werte von bis zu 5,0+ sparen bares Geld.", icon: <Award className="text-blue-600" /> },
                { title: "Umweltfreundlich", desc: "Kein CO2-Ausstoß vor Ort durch Verbrennung.", icon: <Leaf className="text-blue-600" /> },
                { title: "Langlebig", desc: "Wartungsarme Technik für Jahrzehnte.", icon: <ShieldCheck className="text-blue-600" /> }
              ].map((item, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="p-3 bg-blue-50 w-fit rounded-xl">{item.icon}</div>
                  <h4 className="font-bold text-lg">{item.title}</h4>
                  <p className="text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Karte wie bei Klimaanlagen */}
          <div className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 flex flex-col justify-between h-fit lg:sticky lg:top-24">
            <div>
              <h3 className="text-2xl font-bold mb-8">Ihre Vorteile im Überblick</h3>
              <ul className="space-y-4 mb-12">
                {["Kostenlose Vor-Ort-Analyse", "Beratung zu Fördermitteln", "Fachgerechte Installation", "Wertsteigerung Ihrer Immobilie", "Alles aus einer Hand"].map((point, i) => (
                  <li key={i} className="flex items-center space-x-3 text-gray-700">
                    <Check className="text-green-500" size={20} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm mb-8 text-center">
                <div className="text-sm text-gray-400 uppercase font-bold mb-1">Angebot erhalten</div>
                <div className="text-3xl font-bold text-blue-600">Auf Anfrage</div>
                <p className="text-xs text-gray-500 mt-2">Inklusive Fördermittel-Check.</p>
              </div>
            </div>
            <Link to="/kontakt" className="w-full bg-blue-600 text-white py-5 rounded-2xl text-center font-bold text-lg hover:bg-blue-700 transition-all shadow-lg">
              Jetzt Beratungstermin sichern
            </Link>
          </div>
        </div>

        {/* Legal Notice */}
        <div className="mt-24 p-8 bg-orange-50 rounded-3xl border border-orange-100">
          <div className="flex items-start space-x-4">
            <ShieldAlert className="text-orange-600 shrink-0 mt-1" size={24} />
            <div className="text-sm text-orange-800 leading-relaxed italic">
              <span className="font-bold block mb-1 uppercase tracking-wider">Wichtiger Hinweis:</span>
              {FGAS_NOTICE}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Waermepumpen;
