// src/data/research.js
// ── Tipos: 'paper' | 'working-paper' | 'thesis' | 'report' ──
//
// El autor que coincida con SELF_AUTHOR se muestra en negrita en la cita.

export const SELF_AUTHOR = 'Cordero, John.'

export const RESEARCH = [
  {
    id: 1,
    type:     'thesis',
    title:    'Desigualdades en el crecimiento económico de los Departamentos de Bolivia, un análisis de convergencia, 1990-2024.',
    authors:  ['Cordero, John.'],
    journal:  'Tesis de Licenciatura — Universidad Mayor de San Andrés',
    year:     '2026',
    doi:      'https://repositorio.umsa.bo/xmlui/handle/123456789/47347',
    pdf:      null,
    tags:     ['Bolivia', 'Crecimiento Económico', 'GMM', 'Datos de Panel'],
    status:   'Tesis',
  },
  {
    id: 2,
    type:     'paper',
    title:    'Predicción de la pobreza en Bolivia usando Machine Learning.',
    authors:  ['Cordero, John.'],
    journal:  'Cuadernos de Investigación Económica Boliviana, 8(1), 3-20',
    year:     '2025',
    doi:      'https://www.economiayfinanzas.gob.bo/node/17446',
    pdf:      null,             // Reemplazar con: '/research/paper-crecimiento.pdf'
    tags:     ['Machine Learning', 'Pobreza', 'Bolivia'],
    status:   'Publicado',
  },
  {
    id: 3,
    type:     'working-paper',
    title:    'Brechas de asistencia escolar entre municipios de alta y baja pobreza: Una descomposición por etapa escolar.',
    authors:  ['Barba, Fabian.', 'Cordero, John.'],
    journal:  '',
    year:     '2026',
    doi:      null,
    pdf:      null,
    tags:     ['Educación', 'Política Pública', 'Oaxaca-Blinder', 'Pobreza'],
    status:   'Working Paper',
  },
  {
    id: 4,
    type:     'paper',
    title:    'Pobreza urbana y rural en Bolivia, un análisis de microdescomposición no lineal.',
    authors:  ['Cordero, John.'],
    journal:  '',
    year:     '2026',
    doi:      null,
    pdf:      null,
    tags:     ['Pobreza', 'Microdescomposición', 'Oaxaca-Blinder', 'Probit'],
    status:   'En revisión',
  },
  {
    id: 5,
    type:     'paper',
    title:    'Pass-Through del tipo de cambio en Sudamérica: Evidencia de un modelo de panel espacial dinámico.',
    authors:  ['Cordero, John.'],
    journal:  '',
    year:     '2026',
    doi:      null,
    pdf:      null,
    tags:     ['Econometría Espacial', 'Tipo de Cambio', 'Inflación', 'Datos de Panel'],
    status:   'En revisión',
  },
]
