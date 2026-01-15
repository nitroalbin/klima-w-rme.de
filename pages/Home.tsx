
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, MessageCircle, Star, ShieldCheck, Thermometer, Wind, Zap } from 'lucide-react';
import { TESTIMONIALS, USP_LIST, WHATSAPP_LINK } from '../constants';
import ContactForm from '../components/ContactForm';

const Home: React.FC = () => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative pt-20 pb-20 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="-" 
            alt="Modernes Zuhause mit Klimaanlage" 
            className="w-full h-full object-cover opacity-15 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 via-white to-blue-100 opacity-90"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-bold text-sm">
                <ShieldCheck size={16} />
                <span>Zertifizierter Fachbetrieb Rostock</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-[1.15]">
                Perfektes Klima für Ihr Zuhause – <span className="text-blue-600">Effizient & Nachhaltig.</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Profitieren Sie von modernster Klimatechnik und hocheffizienten Wärmepumpen. Wir beraten, installieren und warten Ihre Anlagen fachgerecht.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <Link to="/kontakt" className="bg-blue-600 text-white px-8 py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all flex items-center justify-center space-x-2">
                  <span>Angebot anfordern</span>
                  <ChevronRight size={20} />
                </Link>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-white text-green-600 border-2 border-green-600 px-8 py-5 rounded-2xl font-bold text-lg hover:bg-green-50 transition-all flex items-center justify-center space-x-2">
                  <MessageCircle size={22} />
                  <span>WhatsApp Beratung</span>
                </a>
              </div>

              <div className="flex items-center justify-center lg:justify-start space-x-6 pt-4">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <img key={i} className="w-10 h-10 rounded-full border-2 border-white" src={`https://picsum.photos/seed/face${i}/100/100`} alt="User" />
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex text-yellow-500 mb-1">
                    {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-gray-500 font-medium">Über 250+ zufriedene Kunden in MV</p>
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges / USP Section */}
      <section className="py-20 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-16">Warum klima-wärme.de Ihr richtiger Partner ist</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {USP_LIST.map((usp, i) => (
              <div key={i} className="flex flex-col items-center p-8 rounded-3xl bg-gray-50 hover:shadow-lg transition-all duration-300">
                <div className="mb-6 bg-white p-5 rounded-2xl shadow-sm">
                  {usp.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{usp.title}</h3>
                <p className="text-gray-600 leading-relaxed">{usp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Overview Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Unsere Expertise</span>
            <h2 className="text-4xl font-extrabold mt-4 mb-6">Wählen Sie Ihre Lösung für maximalen Komfort</h2>
            <p className="text-gray-600 text-lg">Egal ob sommerliche Hitze oder winterliche Kälte – wir haben die passende Antwort für Ihr Einfamilienhaus, Büro oder Gewerbe.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Klimaanlagen Card */}
            <div className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100">
              <div className="h-72 overflow-hidden">
                <img src="/assets/klimaW.webp" alt="Klimaanlagen" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-blue-50 p-4 rounded-2xl text-blue-600">
                    <Wind size={32} />
                  </div>
                  <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-bold">A+++ Effizienz</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">Moderne Klimaanlagen</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">Naitec Inverter-Klimaanlagen für lautlosen Betrieb, Luftreinigung und sparsame Kühlung sowie Heizung.</p>
                <Link to="/klimaanlagen" className="inline-flex items-center text-blue-600 font-bold hover:text-blue-800 space-x-2">
                  <span>Vorteile entdecken</span>
                  <ChevronRight size={18} />
                </Link>
              </div>
            </div>

            {/* Wärmepumpen Card */}
            <div className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100">
              <div className="h-72 overflow-hidden">
                <img src="/assets/wpS.webp" alt="Wärmepumpen" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-orange-50 p-4 rounded-2xl text-orange-600">
                    <Thermometer size={32} />
                  </div>
                  <span className="bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-sm font-bold">Heizkosten sparen</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">Hocheffiziente Wärmepumpen</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">Nachhaltige Wärme aus der Umwelt. Perfekt für Neubau und Sanierung. Unabhängig von Öl und Gas.</p>
                <Link to="/waermepumpen" className="inline-flex items-center text-orange-600 font-bold hover:text-orange-800 space-x-2">
                  <span>Mehr erfahren</span>
                  <ChevronRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-center mb-16">Das sagen unsere Kunden</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                <div className="flex text-yellow-500 mb-6">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 italic mb-8 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center space-x-4">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full grayscale" />
                  <div>
                    <div className="font-bold text-gray-900">{t.name}</div>
                    <div className="text-sm text-gray-500">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-700 rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center text-white">
            <div className="absolute top-0 right-0 p-20 opacity-10">
              <Zap size={300} strokeWidth={1} />
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 relative z-10">Bereit für Ihr Wohlfühlklima?</h2>
            <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto relative z-10">Starten Sie jetzt Ihre Anfrage und sichern Sie sich eine kostenlose Beratung vor Ort in Rostock & Umgebung.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
              <Link to="/kontakt" className="bg-white text-blue-700 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all shadow-xl">
                Angebot kostenlos anfordern
              </Link>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-green-600 transition-all shadow-xl flex items-center justify-center space-x-2">
                <MessageCircle size={22} />
                <span>WhatsApp Beratung</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
