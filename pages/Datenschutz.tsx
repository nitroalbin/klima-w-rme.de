
import React from 'react';
import { DOMAIN, ADDRESS, OWNER, EMAIL } from '../constants';

const Datenschutz: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-24">
      <h1 className="text-3xl font-extrabold mb-10">Datenschutzerklärung</h1>
      
      <div className="prose prose-blue max-w-none space-y-10 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">1. Datenschutz auf einen Blick</h2>
          <h3 className="font-bold mb-2">Allgemeine Hinweise</h3>
          <p>Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.</p>
          <h3 className="font-bold mt-4 mb-2">Datenerfassung auf dieser Website</h3>
          <p>Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">2. Allgemeine Hinweise und Pflichtinformationen</h2>
          <p>Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.</p>
          <h3 className="font-bold mt-4 mb-2">Widerruf Ihrer Einwilligung zur Datenverarbeitung</h3>
          <p>Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Dazu reicht eine formlose Mitteilung per E-Mail an uns.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">3. Verantwortliche Stelle</h2>
          <p>Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:</p>
          <p className="mt-2">
            {OWNER}<br />
            {ADDRESS}<br />
            E-Mail: {EMAIL}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">4. Datenerfassung auf unserer Website</h2>
          <h3 className="font-bold mb-2">Kontaktformular</h3>
          <p>Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.</p>
          
          <h3 className="font-bold mt-4 mb-2">WhatsApp</h3>
          <p>Wenn Sie uns über WhatsApp kontaktieren, erfassen wir Ihre Telefonnummer und den Inhalt Ihrer Nachricht. WhatsApp ist ein Dienst der WhatsApp Ireland Limited (Irland). Bitte beachten Sie, dass die Kommunikation bei WhatsApp verschlüsselt ist, aber Metadaten verarbeitet werden können.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">5. Cookies</h2>
          <p>Unsere Webseite verwendet Cookies. Das sind kleine Textdateien, die Ihr Webbrowser auf Ihrem Endgerät speichert. Wir nutzen notwendige Cookies für den Betrieb der Seite und (nach Ihrer Einwilligung) Cookies für Statistiken.</p>
        </section>
      </div>
    </div>
  );
};

export default Datenschutz;
