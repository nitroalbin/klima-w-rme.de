
export interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  rating: number;
  image: string;
}

export interface ProductFeature {
  title: string;
  description: string;
  icon: string;
}

export enum ProductInterest {
  KLIMA = 'Klimaanlage',
  PUMPE = 'Wärmepumpe',
  SERVICE = 'Wartung & Service',
  SONSTIGES = 'Sonstiges'
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  plz: string;
  interest: ProductInterest;
  message: string;
  gdpr: boolean;
}
