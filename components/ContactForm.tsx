
import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { ProductInterest } from '../types';

const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center animate-in zoom-in-95 duration-500">
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 p-4 rounded-full text-green-600">
            <CheckCircle2 size={48} />
          </div>
        </div>
        <h3 className="text-2xl font-bold mb-2">Vielen Dank!</h3>
        <p className="text-gray-600 mb-6">Ihre Anfrage ist bei uns eingegangen. Wir werden uns innerhalb von 24 Stunden bei Ihnen melden.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="text-blue-600 font-semibold hover:underline"
        >
          Ein weiteres Formular senden
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Vollständiger Name *</label>
          <input required type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" placeholder="Max Mustermann" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Telefonnummer *</label>
          <input required type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" placeholder="+49 123 456789" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">E-Mail Adresse *</label>
          <input required type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" placeholder="ihre@mail.de" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Postleitzahl *</label>
          <input required type="text" pattern="[0-9]{5}" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" placeholder="18069" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Interesse an *</label>
        <select required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none bg-white">
          <option value="">Bitte wählen...</option>
          <option value={ProductInterest.KLIMA}>Klimaanlage</option>
          <option value={ProductInterest.PUMPE}>Wärmepumpe</option>
          <option value={ProductInterest.SERVICE}>Wartung & Service</option>
          <option value={ProductInterest.SONSTIGES}>Allgemeine Anfrage</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Ihre Nachricht (optional)</label>
        <textarea rows={3} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" placeholder="Wie können wir Ihnen helfen?"></textarea>
      </div>

      <div className="flex items-start space-x-3 py-2">
        <input required type="checkbox" className="mt-1 w-4 h-4 text-blue-600 rounded" id="gdpr" />
        <label htmlFor="gdpr" className="text-xs text-gray-500">
          Ich willige ein, dass meine Angaben zur Kontaktaufnahme und Zuordnung für eventuelle Rückfragen gespeichert werden. (Siehe <a href="#/datenschutz" className="text-blue-600 underline">Datenschutzerklärung</a>)
        </label>
      </div>

      <button 
        disabled={loading}
        type="submit" 
        className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all flex items-center justify-center space-x-2"
      >
        {loading ? (
          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
        ) : (
          <>
            <Send size={20} />
            <span>Jetzt unverbindliches Angebot anfordern</span>
          </>
        )}
      </button>
      <p className="text-center text-xs text-gray-400 mt-4">Keine Sorge: Ihre Daten werden SSL-verschlüsselt übertragen.</p>
    </form>
  );
};

export default ContactForm;
