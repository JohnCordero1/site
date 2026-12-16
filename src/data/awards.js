// src/data/awards.js
// ── Logros y reconocimientos ──
// Cada tarjeta muestra: imagen → lugar/premio → título → organización · año.

export const AWARDS = [
  {
    id: 1,
    image:       '/images/awards/PBC_CEMLA.jpg',
    place:       'Mención Honorífica',
    title:       'Premio de Banca Central CEMLA',
    organization:'Centro de Estudios Monetarios Latinoamericanos (CEMLA)',
    year:        '2026',
    description: 'Reconocimiento por la investigación sobre el Pass-Through del Tipo de Cambio.',
  },
  {
    id: 2,
    image:       '/images/awards/CIEB_MEFP.jpg',
    place:       'Segundo Lugar',
    title:       'Número Especial de los Cuadernos de Investigación Económica Boliviana',
    organization:'Ministerio de Economía y Finanzas Públicas (MEFP) y el Banco Interamericano de Desarrollo (BID)',
    year:        '2025',
    description: 'Reconocimiento por la investigación sobre Machine Learning y Pobreza.',
  },
  {
    id: 3,
    image:       '/images/awards/18EEB_BCB.jpg',
    place:       'Primer Lugar',
    title:       'Decimoctavo Encuentro de Economistas de Bolivia - Pregrado',
    organization:'Banco Central de Bolivia (BCB)',
    year:        '2025',
    description: 'Reconocimiento por la investigación sobre el umbral de la Deuda Pública.',
  },
]
