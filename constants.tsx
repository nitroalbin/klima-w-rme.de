
import React from 'react';
import { ShieldCheck, Zap, Thermometer, Wind, Star, Headphones } from 'lucide-react';
import { Testimonial } from './types';

export const BRAND_NAME = "Klima-Wärme";
export const DOMAIN = "klima-wärme.de";
export const OWNER = "Peter Roggelin";
export const ADDRESS = "Schwentnerstraße 3, 18069 Rostock";
export const PHONE = "+49 155 65466749";
export const PHONE_RAW = "+4915565466749";
export const EMAIL = "info@klima-wärme.de";

// Pfad zum hochgeladenen Logo
export const LOGO_URL = "/assets/logo.webp"; 

export const WHATSAPP_LINK = `https://wa.me/${PHONE_RAW.replace(/\s+/g, '')}`;

export const FGAS_NOTICE = `Wichtiger Hinweis nach EU-Verordnung 517/2014 (F-Gas-Verordnung): Die Installation, Wartung und Reparatur von Klimaanlagen und Wärmepumpen darf nur von zertifizierten Fachbetrieben und Personen durchgeführt werden. Anlagen, die fluorierte Treibhausgase enthalten (z. B. R32 mit GWP 675), unterliegen strengen Sicherheitsauflagen. Durch Ihren Kauf bestätigen Sie, dass die Installation durch einen qualifizierten Fachbetrieb erfolgt.`;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Michael Schmidt",
    location: "Rostock",
    text: "Hervorragende Beratung und saubere Installation unserer neuen Wärmepumpe. Die Heizkostenersparnis ist bereits nach dem ersten Monat spürbar!",
    rating: 5,
    image: "https://picsum.photos/seed/user1/100/100"
  },
  {
    id: 2,
    name: "Sarah Kröger",
    location: "Warnemünde",
    text: "Wir haben uns für eine Naitec Klimaanlage entschieden. Das Team von klima-wärme.de war pünktlich, freundlich und hat alles perfekt erklärt.",
    rating: 5,
    image: "https://picsum.photos/seed/user2/100/100"
  },
  {
    id: 3,
    name: "Thomas Lemke",
    location: "Bentwisch",
    text: "Kompetenter Ansprechpartner für moderne Heiztechnik. Von der Planung bis zur Inbetriebnahme hat alles reibungslos funktioniert.",
    rating: 5,
    image: "https://picsum.photos/seed/user3/100/100"
  }
];

export const USP_LIST = [
  {
    title: "Höchste Energieeffizienz",
    description: "Sparen Sie bares Geld durch modernste Inverter-Technologie und A+++ Klassifizierungen.",
    icon: <Zap className="w-8 h-8 text-blue-600" />
  },
  {
    title: "Fachgerechte Installation",
    description: "Zertifizierter Fachbetrieb nach F-Gas-Verordnung. Sicher, sauber und zuverlässig.",
    icon: <ShieldCheck className="w-8 h-8 text-blue-600" />
  },
  {
    title: "Beratung vor Ort",
    description: "Wir analysieren Ihre Gegebenheiten in Rostock und Umgebung für die optimale Lösung.",
    icon: <Headphones className="w-8 h-8 text-blue-600" />
  }
];
