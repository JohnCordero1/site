// src/data/documents.js
// ── Descargas: guías, notebooks, plantillas y material didáctico ──
// Para agregar un documento:
//   1. Colocar el archivo en  public/docs/  (ej: public/docs/mi-paper.pdf)
//   2. Añadir una entrada a la lista respetando el formato:
//        { id, title, description, type, file, year, tags }
//
// El formato (PDF, RMD, IPYNB…) se deduce del archivo y se muestra una sola vez.
// Si el archivo todavía no existe en public/docs/, la fila se muestra
// automáticamente como "Próximamente" en el sitio (no se rompe nada).

export const DOCUMENTS = [
  {
    id: 1,
    title:       'Guía práctica de modelos ARIMA en R',
    description: 'Pipeline completo en R: test de estacionariedad, identificación del modelo, estimación y evaluación de pronósticos fuera de muestra.',
    type:        'Guía',
    file:        '/docs/arima-guia-practica.pdf',
    year:        '2024',
    tags:        ['R', 'ARIMA', 'Serie de tiempo'],
  },
]
