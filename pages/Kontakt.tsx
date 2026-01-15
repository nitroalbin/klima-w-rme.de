
import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { ADDRESS, PHONE, EMAIL, WHATSAPP_LINK } from '../constants';

const Kontakt: React.FC = () => {
  return (
    <div className="bg-gray-50 pt-16 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Nehmen Sie Kontakt auf</h1>
          <p className="text-xl text-gray-600">Wir beraten Sie gerne unverbindlich zu Ihrem Projekt.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Details */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-8">Kontaktdaten</h3>
              <ul className="space-y-6">
                <li className="flex items-start space-x-4">
                  <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="font-bold">Standort</div>
                    <div className="text-gray-600">{ADDRESS}</div>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="font-bold">Telefon</div>
                    <a href={`tel:${PHONE.replace(/\s+/g, '')}`} className="text-gray-600 hover:text-blue-600 transition-colors">{PHONE}</a>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                    <Mail size={24} />
                  </div>
                  <div>
                    <div className="font-bold">E-Mail</div>
                    <a href={`mailto:${EMAIL}`} className="text-gray-600 hover:text-blue-600 transition-colors">{EMAIL}</a>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                    <Clock size={24} />
                  </div>
                  <div>
                    <div className="font-bold">Erreichbarkeit</div>
                    <div className="text-gray-600">Mo - Fr: 08:00 - 18:00 Uhr</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-green-600 text-white p-8 rounded-3xl shadow-xl space-y-4">
              <MessageCircle size={40} />
              <h3 className="text-xl font-bold">Direkte WhatsApp Hilfe</h3>
              <p className="opacity-90">Schicken Sie uns einfach Fotos Ihrer Räumlichkeiten für eine schnelle erste Einschätzung.</p>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-green-600 px-6 py-3 rounded-xl font-bold hover:bg-green-50 transition-all">
                Chat starten
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Kontakt;
