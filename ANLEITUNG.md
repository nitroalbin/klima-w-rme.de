
# Anleitung für klima-wärme.de

Diese Webseite wurde für maximale Conversion und Rechtssicherheit (DSGVO) optimiert.

## 1. Kontaktformular & E-Mails
Das Kontaktformular in `components/ContactForm.tsx` ist aktuell eine Frontend-Simulation. Um echte E-Mails zu erhalten, gibt es zwei Wege:
- **Statische Integration:** Nutzen Sie einen Dienst wie Formspree.io oder Getform.io. Ersetzen Sie dazu das `handleSubmit` durch einen `fetch` Call an die API-URL des Dienstes.
- **Backend-Integration:** Falls Sie einen PHP-Server haben, können Sie einen kleinen Endpunkt (mail.php) erstellen, der die Daten via `mail()` oder PHPMailer an `info@klima-wärme.de` sendet.

## 2. Rechtliche Texte ändern
- **Impressum:** Änderungen nehmen Sie direkt in `pages/Impressum.tsx` oder über die Variablen in `constants.tsx` vor.
- **Datenschutz:** Der Text befindet sich in `pages/Datenschutz.tsx`. Er entspricht einem Standard-Template für Handwerksbetriebe.

## 3. SEO & Google
Die Meta-Tags (Title/Description) sind in der `index.html` definiert. Für jede Unterseite können Sie diese mit dem `react-helmet` Paket oder manuell über `useEffect` anpassen, um die Sichtbarkeit in Rostock zu erhöhen.

## 4. Hosting
Laden Sie den Inhalt des `dist` Ordners (nach dem Build) auf Ihren Webspace hoch. Da es sich um eine Single-Page-App (HashRouter) handelt, funktioniert sie auf jedem Standard-Webserver ohne spezielle Konfiguration.

## 5. Rechtliche Hinweise (F-Gas-Verordnung)
Der Pflichttext zur Installation durch Fachbetriebe ist fest in den Produktseiten (`Klimaanlagen.tsx`) und in den `constants.tsx` hinterlegt. Dieser darf laut EU-Verordnung 517/2014 nicht entfernt werden.
