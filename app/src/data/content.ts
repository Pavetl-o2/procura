export type Lang = 'es' | 'en';

export interface Stat {
  value: string;
  label: string;
}

export interface ExpertiseItem {
  num: string;
  label: string;
  title: string;
  imgFile: string;
  bg: string;
  imgBg: string;
  body: string;
  points: string[];
}

export interface Translation {
  heroKicker: string;
  heroTitle: string;
  heroSub: string;
  scroll: string;
  aboutKicker: string;
  aboutTitle: string;
  aboutP1: string;
  aboutP2: string;
  contactKicker: string;
  contactTitle: string;
  contactCity: string;
  formName: string;
  formEmail: string;
  formMsg: string;
  formSend: string;
  footerTag: string;
  stats: Stat[];
  expertise: ExpertiseItem[];
}

export const BRAND_NAME = 'PROCURA';
export const CONTACT_EMAIL = 'hola@agencia.com';
export const CONTACT_PHONE = '+52 55 0000 0000';

export const translations: Record<Lang, Translation> = {
  es: {
    heroKicker: 'Procurement FF&E · OS&E',
    heroTitle: 'Equipamos los hoteles que el mundo recuerda.',
    heroSub:
      'Gestión integral de procurement de FF&E y OS&E para proyectos de hotelería: desde la especificación y compra hasta la logística e instalación final.',
    scroll: 'Desliza',
    aboutKicker: 'Nosotros',
    aboutTitle: 'Del concepto del diseñador a la apertura del hotel.',
    aboutP1:
      'Somos una agencia especializada en la gestión de compras para la industria hotelera. Actuamos como el puente entre diseñadores, operadores y fabricantes, asegurando que cada pieza — del mobiliario a la mantelería — llegue a tiempo, dentro de presupuesto y con la calidad especificada.',
    aboutP2:
      'Nuestro equipo administra el ciclo completo: presupuestación, licitación, negociación con proveedores globales, control de calidad, logística internacional e instalación en sitio.',
    contactKicker: 'Contacto',
    contactTitle: 'Hablemos de su próximo proyecto.',
    contactCity: 'Ciudad de México, MX',
    formName: 'Nombre',
    formEmail: 'Correo electrónico',
    formMsg: 'Cuéntenos sobre su proyecto',
    formSend: 'Enviar',
    footerTag: 'Procurement para hotelería',
    stats: [
      { value: '120+', label: 'Proyectos entregados' },
      { value: '18', label: 'Países' },
      { value: '400+', label: 'Proveedores auditados' },
    ],
    expertise: [
      {
        num: '01',
        label: 'Hospitalidad',
        title: 'Hospitalidad',
        imgFile: 'hospitalidad.png',
        bg: '#F1EDE5',
        imgBg: '#E4DCCC',
        body: 'Procurement completo de FF&E y OS&E para hoteles, resorts y spas. Coordinamos la compra de mobiliario, iluminación, textiles y equipamiento operativo alineados a los estándares de cada marca hotelera.',
        points: [
          'Mobiliario y acabados (FF&E)',
          'Equipamiento operativo (OS&E)',
          'Estándares de marca y model rooms',
        ],
      },
      {
        num: '02',
        label: 'Residencial',
        title: 'Residencial',
        imgFile: 'residencial.png',
        bg: '#E9E3D6',
        imgBg: '#DDD3BE',
        body: 'Para residencias de marca y desarrollos residenciales de lujo, traducimos las especificaciones del diseñador en órdenes de compra precisas, cuidando cada detalle desde la selección de materiales hasta el amueblado final.',
        points: [
          'Residencias de marca (branded residences)',
          'Paquetes de amueblado llave en mano',
          'Piezas a medida y ediciones especiales',
        ],
      },
      {
        num: '03',
        label: 'F&B',
        title: 'F&B',
        imgFile: 'fb.png',
        bg: '#F1EDE5',
        imgBg: '#E4DCCC',
        body: 'Restaurantes, bares y espacios gastronómicos exigen equipamiento tan funcional como bello. Gestionamos desde vajilla y cristalería hasta mobiliario de comedor y equipos especializados de cocina.',
        points: [
          'Vajilla, cristalería y cubertería',
          'Mobiliario de comedor y bar',
          'Equipos de cocina y back of house',
        ],
      },
    ],
  },
  en: {
    heroKicker: 'FF&E · OS&E Procurement',
    heroTitle: 'We furnish the hotels the world remembers.',
    heroSub:
      'End-to-end FF&E and OS&E procurement management for hospitality projects: from specification and purchasing to logistics and final installation.',
    scroll: 'Scroll',
    aboutKicker: 'About us',
    aboutTitle: 'From the designer’s concept to the hotel’s opening day.',
    aboutP1:
      'We are a procurement agency specialized in the hospitality industry. We act as the bridge between designers, operators and manufacturers, ensuring every piece — from furniture to linens — arrives on time, on budget and to the specified quality.',
    aboutP2:
      'Our team manages the full cycle: budgeting, tendering, negotiation with global suppliers, quality control, international logistics and on-site installation.',
    contactKicker: 'Contact',
    contactTitle: 'Let’s talk about your next project.',
    contactCity: 'Mexico City, MX',
    formName: 'Name',
    formEmail: 'Email',
    formMsg: 'Tell us about your project',
    formSend: 'Send',
    footerTag: 'Hospitality procurement',
    stats: [
      { value: '120+', label: 'Projects delivered' },
      { value: '18', label: 'Countries' },
      { value: '400+', label: 'Vetted suppliers' },
    ],
    expertise: [
      {
        num: '01',
        label: 'Hospitality',
        title: 'Hospitality',
        imgFile: 'hospitalidad.png',
        bg: '#F1EDE5',
        imgBg: '#E4DCCC',
        body: 'Complete FF&E and OS&E procurement for hotels, resorts and spas. We coordinate the purchase of furniture, lighting, textiles and operating equipment aligned to each hotel brand’s standards.',
        points: [
          'Furniture & finishes (FF&E)',
          'Operating supplies (OS&E)',
          'Brand standards & model rooms',
        ],
      },
      {
        num: '02',
        label: 'Residential',
        title: 'Residential',
        imgFile: 'residencial.png',
        bg: '#E9E3D6',
        imgBg: '#DDD3BE',
        body: 'For branded residences and luxury residential developments, we translate the designer’s specifications into precise purchase orders, caring for every detail from material selection to final furnishing.',
        points: [
          'Branded residences',
          'Turnkey furnishing packages',
          'Bespoke pieces & special editions',
        ],
      },
      {
        num: '03',
        label: 'F&B',
        title: 'F&B',
        imgFile: 'fb.png',
        bg: '#F1EDE5',
        imgBg: '#E4DCCC',
        body: 'Restaurants, bars and dining spaces demand equipment as functional as it is beautiful. We manage everything from tableware and glassware to dining furniture and specialized kitchen equipment.',
        points: [
          'Tableware, glassware & flatware',
          'Dining & bar furniture',
          'Kitchen & back-of-house equipment',
        ],
      },
    ],
  },
};
