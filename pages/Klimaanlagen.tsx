
import React from 'react';
import { Link } from 'react-router-dom';
import { Wind, Snowflake, Check, ShieldAlert, Award, CloudLightning } from 'lucide-react';
import { FGAS_NOTICE } from '../constants';

const Klimaanlagen: React.FC = () => {
  return (
    <div className="bg-white pb-20">
      {/* Product Hero */}
      <section className="bg-blue-600 text-white py-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-10">
          <Wind size={500} strokeWidth={1} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-extrabold mb-6 leading-tight">Inverter-Klimaanlagen von <span className="text-blue-300">Naitec</span></h1>
              <p className="text-xl text-blue-100 mb-8 max-w-xl">Hocheffiziente Kühlung und Heizung für Ihr Zuhause. Erleben Sie flüsterleisen Komfort mit Smart-Home Steuerung.</p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <div className="bg-blue-500/30 backdrop-blur-md px-4 py-2 rounded-lg flex items-center space-x-2 border border-blue-400/30">
                  <Check size={18} /> <span>A+++ Effizienz</span>
                </div>
                <div className="bg-blue-500/30 backdrop-blur-md px-4 py-2 rounded-lg flex items-center space-x-2 border border-blue-400/30">
                  <Award size={18} /> <span>Top Qualität</span>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-3xl border border-white/20">
              <img src="assets/klimaW.webp" alt="Naitec AC Unit" className="rounded-2xl w-full shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Modernste Technik für Ihr Wohlbefinden</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">Unsere Klimasysteme basieren auf modernster Technik von Naitec, die speziell für maximale Energieeffizienz und Benutzerfreundlichkeit entwickelt wurde.</p>
              
              {/* Second Image added here */}
              <div className="rounded-[2rem] overflow-hidden shadow-lg border border-gray-100">
                <img src="assets/klimaS.webp" alt="Klimaanlage im Wohnraum" className="w-full h-auto" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { title: "Smart-Steuerung", desc: "Per App von überall steuerbar.", icon: <CloudLightning className="text-blue-600" /> },
                { title: "Flüsterleise", desc: "Nur 19dB(A) – ideal fürs Schlafzimmer.", icon: <Snowflake className="text-blue-600" /> },
                { title: "Luftreinigung", desc: "Integriertes Filtersystem & Ionisator.", icon: <Wind className="text-blue-600" /> },
                { title: "Inverter-Technik", desc: "Stufenlose Leistung für weniger Verbrauch.", icon: <Award className="text-blue-600" /> }
              ].map((item, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="p-3 bg-blue-50 w-fit rounded-xl">{item.icon}</div>
                  <h4 className="font-bold text-lg">{item.title}</h4>
                  <p className="text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 flex flex-col justify-between h-fit lg:sticky lg:top-24">
            <div>
              <h3 className="text-2xl font-bold mb-8">Vorteile & Einsatzgebiete</h3>
              <ul className="space-y-4 mb-12">
                {["Dachgeschosswohnungen (Kühl halten)", "Schlafzimmer (Besser schlafen)", "Serverräume (Konstante Temperatur)", "Büros (Konzentration fördern)", "Allergiker (Pollenschutz)"].map((point, i) => (
                  <li key={i} className="flex items-center space-x-3 text-gray-700">
                    <Check className="text-green-500" size={20} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm mb-8 text-center">
                <div className="text-sm text-gray-400 uppercase font-bold mb-1">Preis-Indikation</div>
                <div className="text-3xl font-bold text-blue-600">Auf Anfrage</div>
                <p className="text-xs text-gray-500 mt-2">Individuelle Planung & Montage inkl.</p>
              </div>
            </div>
            <Link to="/kontakt" className="w-full bg-blue-600 text-white py-5 rounded-2xl text-center font-bold text-lg hover:bg-blue-700 transition-all shadow-lg">
              Jetzt Angebot anfordern
            </Link>
          </div>
        </div>

        {/* Legal Notice */}
        <div className="mt-24 p-8 bg-orange-50 rounded-3xl border border-orange-100">
          <div className="flex items-start space-x-4">
            <ShieldAlert className="text-orange-600 shrink-0 mt-1" size={24} />
            <div className="text-sm text-orange-800 leading-relaxed italic">
              <span className="font-bold block mb-1 uppercase tracking-wider">Rechtlicher Hinweis:</span>
              {FGAS_NOTICE}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Klimaanlagen;
