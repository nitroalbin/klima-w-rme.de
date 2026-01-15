
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK, LOGO_URL } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass-effect border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img src={LOGO_URL} alt="Klima-Wärme Logo" className="h-16 w-auto object-contain py-2" />
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Startseite</Link>
            <Link to="/klimaanlagen" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Klimaanlagen</Link>
            <Link to="/waermepumpen" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Wärmepumpen</Link>
            <Link to="/kontakt" className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md">Kontakt</Link>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-green-600 font-semibold border-2 border-green-600 px-4 py-2 rounded-lg hover:bg-green-50 transition-all">
              <MessageCircle size={20} />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="px-4 pt-4 pb-6 space-y-2">
            <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-4 text-lg font-medium text-gray-700 hover:bg-gray-50 rounded-md">Startseite</Link>
            <Link to="/klimaanlagen" onClick={() => setIsOpen(false)} className="block px-3 py-4 text-lg font-medium text-gray-700 hover:bg-gray-50 rounded-md">Klimaanlagen</Link>
            <Link to="/waermepumpen" onClick={() => setIsOpen(false)} className="block px-3 py-4 text-lg font-medium text-gray-700 hover:bg-gray-50 rounded-md">Wärmepumpen</Link>
            <Link to="/kontakt" onClick={() => setIsOpen(false)} className="block px-3 py-4 text-lg font-bold text-blue-600 hover:bg-blue-50 rounded-md">Angebot anfordern</Link>
            <a href={WHATSAPP_LINK} className="block px-3 py-4 text-lg font-bold text-green-600 hover:bg-green-50 rounded-md">WhatsApp Kontakt</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
