
import React, { useState, useEffect } from 'react';

const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setTimeout(() => setIsVisible(true), 1500);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem('cookie-consent', 'all');
    setIsVisible(false);
  };

  const acceptNecessary = () => {
    localStorage.setItem('cookie-consent', 'necessary');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6 flex justify-center">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl border border-gray-200 p-6 md:p-8 animate-in slide-in-from-bottom-full duration-500">
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-8">
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-2">Cookie-Einstellungen</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Wir verwenden Cookies, um Ihnen das beste Webseiten-Erlebnis zu bieten. Dazu zählen Cookies, die für den Betrieb der Seite notwendig sind, sowie solche, die lediglich zu anonymen Statistikzwecken oder zur Anzeige personalisierter Inhalte genutzt werden. Sie können selbst entscheiden, welche Kategorien Sie zulassen möchten.
            </p>
          </div>
          <div className="flex flex-col space-y-3 shrink-0">
            <button 
              onClick={acceptAll}
              className="bg-blue-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-blue-700 transition-all text-sm"
            >
              Alle akzeptieren
            </button>
            <button 
              onClick={acceptNecessary}
              className="bg-gray-100 text-gray-700 font-semibold py-3 px-8 rounded-xl hover:bg-gray-200 transition-all text-sm"
            >
              Nur notwendige
            </button>
            <a href="#/datenschutz" className="text-center text-xs text-gray-400 hover:underline">Details & Datenschutzerklärung</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
