
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { ADDRESS, PHONE, EMAIL, BRAND_NAME, LOGO_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center">
              <div className="bg-white p-2 rounded-xl inline-block">
                <img src={LOGO_URL} alt="Logo" className="h-16 w-auto" />
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Ihr kompetenter Partner in Rostock für hocheffiziente Klimasysteme und nachhaltige Wärmepumpen. Wir bringen Wohlfühlklima in Ihr Zuhause.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Leistungen</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/klimaanlagen" className="hover:text-white transition-colors">Klimaanlagen</Link></li>
              <li><Link to="/waermepumpen" className="hover:text-white transition-colors">Wärmepumpen</Link></li>
              <li><Link to="/kontakt" className="hover:text-white transition-colors">Wartung & Service</Link></li>
              <li><Link to="/kontakt" className="hover:text-white transition-colors">Beratung</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Rechtliches</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/impressum" className="hover:text-white transition-colors">Impressum</Link></li>
              <li><Link to="/datenschutz" className="hover:text-white transition-colors">Datenschutz</Link></li>
              <li><Link to="/kontakt" className="hover:text-white transition-colors">Kontakt</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Direktkontakt</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin className="text-blue-400 shrink-0" size={18} />
                <span>{ADDRESS}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-blue-400 shrink-0" size={18} />
                <a href={`tel:${PHONE.replace(/\s+/g, '')}`} className="hover:text-white">{PHONE}</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-blue-400 shrink-0" size={18} />
                <a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} {BRAND_NAME}. Alle Rechte vorbehalten.</p>
          <div className="mt-4 md:mt-0 italic">
            Experten für Klima & Wärme.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
