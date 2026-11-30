// ============================================================
//  DATOS DEL NEGOCIO — edita aquí y se actualiza toda la web
// ============================================================
// ⚠️ DEMO: precios y horario son de ejemplo (NO REALES).

export const BUSINESS = {
  name: 'Jimmy Peluqueros',
  phone: '+34 600 000 000',          // DEMO — poner el número real
  whatsapp: '34600000000',           // DEMO — mismo número sin '+' ni espacios
  email: '',                         // no se muestra en la web
  address: 'La Cala de Mijas, 29649 Mijas (Málaga)',
  mapsQuery: 'Jimmy Peluqueros La Cala de Mijas',
  instagram: 'https://www.instagram.com/jimmypeluqueros/',
  since: 2014,
  currency: '€',
};

// Horario (0 = domingo … 6 = sábado). null = cerrado — DEMO
export const HOURS = {
  1: ['09:30', '20:00'],
  2: ['09:30', '20:00'],
  3: ['09:30', '20:00'],
  4: ['09:30', '20:00'],
  5: ['09:30', '20:30'],
  6: ['09:30', '14:00'],
  0: null,
};

// Precios — DEMO (NO REALES)
export const PRICE_GROUPS = [
  { es: 'Cortes', en: 'Haircuts', items: [
    { es: 'Corte clásico', en: 'Classic cut', price: 15 },
    { es: 'Degradado / fade', en: 'Fade', price: 17 },
    { es: 'Rapado a máquina', en: 'Buzz cut', price: 10 },
    { es: 'Corte infantil (hasta 12 años)', en: 'Kids cut (under 12)', price: 12 },
    { es: 'Corte jubilados', en: 'Senior cut', price: 12 },
  ]},
  { es: 'Barba', en: 'Beard', items: [
    { es: 'Arreglo de barba', en: 'Beard trim', price: 8 },
    { es: 'Afeitado a navaja', en: 'Straight-razor shave', price: 12 },
    { es: 'Corte + barba', en: 'Cut + beard', price: 22 },
  ]},
  { es: 'Extras', en: 'Extras', items: [
    { es: 'Rayas / diseño', en: 'Lines / design', price: 5, from: true },
    { es: 'Decoloración / color', en: 'Bleach / colour', price: 30, from: true },
    { es: 'Cejas', en: 'Eyebrows', price: 5 },
  ]},
];

// Fotos propias (Instagram @jimmypeluqueros)
export const GALLERY = [
  { img: 'img/taper-flequillo.jpg',   es: 'Low taper texturizado',              en: 'Textured low taper' },
  { img: 'img/low-taper-volumen.jpg', es: 'Taper con volumen hacia atrás',      en: 'Taper with swept-back volume' },
  { img: 'img/jimmy-cortando.jpg',    es: 'Degradado y barba',                  en: 'Fade and beard' },
  { img: 'img/corte-infantil.jpg',    es: 'Corte infantil',                     en: 'Kids cut' },
  { img: 'img/decoloracion.jpg',      es: 'Decoloración platino',               en: 'Platinum bleach' },
  { img: 'img/infantil-peinado.jpg',  es: 'Raya al lado infantil',              en: 'Kids side part' },
];
