
import React from 'react';
import { OWNER, ADDRESS, EMAIL, PHONE, BRAND_NAME } from '../constants';

const Impressum: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-24">
      <h1 className="text-3xl font-extrabold mb-10">Impressum</h1>
      
      <div className="prose prose-blue max-w-none space-y-8">
        <section>
          <h2 className="text-xl font-bold mb-2">Angaben gemäß § 5 TMG</h2>
          <p>
            {BRAND_NAME}<br />
            {OWNER}<br />
            {ADDRESS}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-2">Kontakt</h2>
          <p>
            Telefon: {PHONE}<br />
            E-Mail: {EMAIL}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-2">Zuständige Aufsichtsbehörde</h2>
          <p>Handwerkskammer Ostmecklenburg-Vorpommern</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-2">Berufsbezeichnung und berufsrechtliche Regelungen</h2>
          <p>Zertifizierter Fachbetrieb nach der Verordnung (EU) Nr. 517/2014 über fluorierte Treibhausgase (F-Gas-Verordnung).</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-2">EU-Streitschlichtung</h2>
          <p>Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">https://ec.europa.eu/consumers/odr/</a>.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-2">Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
          <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
        </section>
      </div>
    </div>
  );
};

export default Impressum;
