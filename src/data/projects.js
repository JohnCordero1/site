// src/data/projects.js
// Los primeros 3 aparecen en Home. El resto solo en /projects

export const PROJECTS = [
  {
    id: 1,
    title:       'Dashboard de Indicadores de Inflación',
    description: 'Panel interactivo para monitorear el Índice de Precios al Consumidor (IPC) de Bolivia, desagregado por divisiones y por producto. El tablero permite explorar la inflación mensual, acumulada y a 12 meses, mapas de calor y contribuciones a la inflación general y por división',
    longDescription: 'Panel interactivo para monitorear el Índice de Precios al Consumidor (IPC) de Bolivia, desagregado por divisiones y por producto. El tablero permite explorar la inflación mensual, acumulada y a 12 meses, mapas de calor y contribuciones a la inflación general y por división',
    image:       '/images/awards/Inflacion_Bolivia.jpeg',
    tags:        ['R', 'ggplot2', 'Series de tiempo', 'dplyr'],
    github:      'https://github.com/JohnCordero1/Contribucion-Inflacion',
    demo:        'https://johncordero1.github.io/Contribucion-Inflacion',
    demoType:    'github-pages',
    year:        '2026',
    featured:    true,
  },
    {
    id: 2,
    title:       'Dashboard de balances del SPNF',
    description: 'Panel interactivo para monitorear los balances del Sector Público No Financiero (SPNF) de Bolivia, permitiendo visualizar el balance global, primario y corriente, así como también, los ingresos y egresos del SPNF, participación de sus componentes, crecimiento, entre otros.',
    longDescription: 'Panel interactivo para monitorear los balances del Sector Público No Financiero (SPNF) de Bolivia, permitiendo visualizar el balance global, primario y corriente, así como también los ingresos y egresos del SPNF, participación de sus componentes, crecimiento, entre otros.',
    image:       '/images/awards/Deficit_Bolivia.jpeg',
    tags:        ['R', 'Plotly', 'Shiny', 'Series de tiempo'],
    github:      'https://github.com/JohnCordero1/Monitor-Balance-SPNF',
    demo:        'https://johncordero1.github.io/Monitor-Balance-SPNF/',
    demoType:    'github-pages', // 'github-pages' | null
    year:        '2026',
    featured:    true,
  },
]

// Cuántos proyectos mostrar en Home antes de paginar
export const PROJECTS_HOME_LIMIT = 3
