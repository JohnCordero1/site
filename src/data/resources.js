// src/data/resources.js
// ── Links a código, notebooks, scripts, gists, etc. ──
// Tipos: 'r-script' | 'python-notebook' | 'rmarkdown' | 'gist' | 'repo'

export const RESOURCES = [
  {
    id: 1,
    category: 'Econometría en R',
    items: [
      {
        id: 'r1',
        title:       'Modelos de series de tiempo: ARIMA, Suavizamiento y RNA en R',
        description: 'Script en R para ajuste y pronóstico de activos financieros (SPY y AMZN) mediante modelos ARIMA, suavizamiento exponencial (SES, Holt, Holt-Winters, ETS) y redes neuronales autorregresivas (NNAR), incluyendo evaluación con RMSE y MAPE.',
        type:        'r-script',
        url:         'https://github.com/JohnCordero1/Analitica_Financiera/blob/main/5.%20Arima%2C%20suavizamiento%2C%20RNA.R',
        tags:        ['R', 'ARIMA', 'Series de Tiempo', 'Redes Neuronales'],
        featured:    true,
      },
    ],
  },
  {
    id: 2,
    category: 'Python para Economistas',
    items: [
      {
        id: 'py2',
        title:       'Regresión lineal simple',
        description: 'Script completo para estimar un modelo mediante el estimador OLS en python',
        type:        'python-notebook',
        url:         'https://github.com/JohnCordero1/Econometria-con-Python/blob/main/2_Regresion%20Lineal%20Simple.ipynb',
        tags:        ['Python', 'OLS', 'Regresión'],
        featured:    true,
      },
      {
        id: 'py3',
        title:       'Redes neuroanles multicapa',
        description: 'Script completo donde se explica brevemente el funcionamiento de una red neuroanal multicapa y se programa el algoritmo de backpropagation en python.',
        type:        'python-notebook',
        url:         'https://github.com/JohnCordero1/Neurona-Artificial/blob/main/7.%20Redes_Neuronales_Multicapa.ipynb',
        tags:        ['Python', 'Redes neuroanles', 'Regresión', 'POO'],
        featured:    true,
      }
    ],
  },
  {
    id: 3,
    category: 'Plantillas & Templates',
    items: [
      {
        id: 't1',
        title:       'Template R Markdown para reportes económicos',
        description: 'Plantilla lista para reportes técnicos con tabla de contenidos, estilos CSS personalizados, y chunks de código bien configurados.',
        type:        'rmarkdown',
        url:         'https://github.com/juangarcia/templates/blob/main/reporte-economico.Rmd',
        tags:        ['R Markdown', 'Template', 'Reportes'],
        featured:    true,
      },
    ],
  },
]


