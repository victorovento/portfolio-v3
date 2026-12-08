import { Content } from './types';

export const es: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Desarrollador de software',
    descriptions: {
      home: 'Victor Vento es desarrollador de software en Melbourne, Florida. Crea apps rápidas con Angular, TypeScript y Node.js en Google Cloud. Experiencia y proyectos.',
      experience:
        'Experiencia de Victor Vento: microservicios serverless en Google Cloud, Angular con SSR, pagos con Stripe y CI/CD en WELS Systems Foundation y como freelance.',
      projects:
        'Proyectos de Victor Vento: MyPetLogger, app nativa de salud de mascotas en iOS y Android; webs Angular con SSR; un sitio en 15 idiomas y apps en C#, Java y C++.',
      skills:
        'Tecnologías de Victor Vento: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, microservicios serverless, NoSQL, SQL, Docker y GitHub Actions.',
      travel:
        'Todos los lugares que ha visitado Victor Vento: 41 estados de EE. UU. y el D. C., México, Canadá, Centroamérica y el Caribe. Lista completa por país y estado.',
      links:
        'Sitios web que recomienda Victor Vento: páginas personales, comunidades y herramientas de la web independiente que vale la pena visitar.',
      contact:
        'Cómo contactar con Victor Vento, desarrollador de software en Melbourne, Florida: correo electrónico, GitHub, LinkedIn y otros perfiles. Leo todos los mensajes.',
      notFound:
        'Esta página no existe en victorvento.net, el sitio personal de Victor Vento. En la página de inicio están su experiencia, sus proyectos y su contacto.',
    },
  },

  nav: {
    home: 'Inicio',
    experience: 'Experiencia',
    projects: 'Proyectos',
    skills: 'Habilidades',
    travel: 'Viajes',
    links: 'Enlaces',
    contact: 'Contacto',
  },
  navLabel: 'Principal',
  languagesLabel: 'Idiomas',
  moreLanguages: 'Más idiomas',

  home: {
    bio: [
      'Soy Victor, desarrollador de software en Melbourne, Florida.',
      'En WELS Systems Foundation desarrollo PreK.Club: el frontend en Angular, los servicios en Node.js que lo sostienen en Google Cloud y los pagos con Stripe que los conectan.',
      'Por mi cuenta, cofundé MyPetLogger, una app de salud para mascotas para iPhone y Android que lo guarda todo en el teléfono.',
      'Antes trabajé como freelance, y antes de eso hice prácticas en ETECSA, la compañía telefónica de Cuba, donde nací.',
    ],
    onThisSite: 'En este sitio',
    siteLinks: {
      experience: 'dónde he trabajado.',
      projects: 'MyPetLogger y otras cosas que he hecho.',
      skills: 'lenguajes, frameworks y herramientas.',
      travel: 'lugares que he visitado.',
      links: 'sitios que vale la pena visitar.',
      contact: 'correo y perfiles.',
    },
    facts: 'Datos',
    basedIn: 'Vivo en',
    location: 'Melbourne, Florida',
    availableFor: 'Disponible para',
    availability: 'Puestos a tiempo completo y proyectos freelance',
    email: 'Correo',
    resume: 'Currículum',
    resumeLink: 'PDF, en inglés',
    code: 'Código',
  },

  experience: {
    intro: 'De lo más reciente a lo más antiguo.',
    present: 'actualidad',
    jobs: {
      wels: {
        role: 'Desarrollador de software',
        company: 'WELS Systems Foundation',
        city: 'Miami, Florida',
        description:
          'Diseñé y desplegué microservicios serverless en Google Cloud para la plataforma PreK.Club, optimizando el rendimiento y la escalabilidad de la base de datos NoSQL. Desarrollé aplicaciones Angular de alto rendimiento con renderizado del lado del servidor (SSR) para lograr excelentes métricas de SEO y Core Web Vitals. Implementé flujos de pago seguros con la API y los webhooks de Stripe en TypeScript. Agilicé el ciclo de desarrollo con pipelines de CI/CD automatizados en GitHub Actions y Azure Pipelines.',
      },
      freelance: {
        role: 'Desarrollador de software freelance',
        company: 'Freelance',
        city: 'Miami, Florida',
        description:
          'Desarrollé soluciones full-stack a medida para clientes de distintos sectores, con foco en aplicaciones web responsive y optimización del rendimiento. Usé TypeScript, Angular y Node.js para construir MVP escalables e integré API de terceros para ampliar su funcionalidad. Me encargué de todo el ciclo de desarrollo: diseño UI/UX, despliegue en la nube en GCP/AWS y consultoría técnica para alinear la arquitectura del software con los objetivos del negocio.',
      },
      etecsa: {
        role: 'Desarrollador de software en prácticas',
        company: 'ETECSA',
        city: 'Pinar del Río, Cuba',
        description:
          'Desarrollé un sistema full-stack de gestión de reparaciones de telefonía fija con Node.js y MongoDB, que simplificó notablemente los flujos de trabajo internos y mejoró la eficiencia de la atención al cliente. Creé scripts de automatización para optimizar la asignación del personal, generando en tiempo real las listas de despliegue de las brigadas de reparación de red en toda Pinar del Río. Me centré en el rendimiento de la base de datos y en la automatización de procesos para modernizar las operaciones heredadas de mantenimiento de telecomunicaciones.',
      },
    },
  },

  projects: {
    introBefore:
      'Desde sitios web en producción hasta los proyectos de la universidad donde empezó todo. Todo, excepto MyPetLogger, es de código abierto y está en ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Sitio web',
    appStore: 'App Store',
    source: 'Código fuente',
    status: { live: 'en línea', wip: 'en desarrollo', archived: 'archivado' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'Un diario de salud para mascotas privado y offline-first para iOS y Android, publicado por LC&V Systems LLC, donde soy cofundador y desarrollador principal. Una línea de tiempo por mascota para visitas al veterinario, vacunas, medicamentos, peso, paseos, alimentación y documentos, todo guardado en el dispositivo, sin cuentas y sin rastreo.',
        highlights: [
          'Apps nativas: Swift y SwiftUI en iOS, Kotlin y Jetpack Compose en Android',
          'Diseño offline-first: cada registro vive en el dispositivo, sin registro de usuario y sin analíticas',
          'Incluye historial médico, recordatorios de medicamentos, gráficas de peso, paseos con seguimiento GPS, rutinas de cuidado y documentos',
          'Publicada en el App Store en abril de 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Este sitio: una web personal sencilla, centrada en el texto y en 33 idiomas. Angular 21 con componentes standalone y signals, prerenderizado a HTML estático al compilar y servido desde Netlify.',
        highlights: [
          'Todas las rutas se prerenderizan, así que las páginas cargan como HTML simple y los buscadores pueden indexarlas por completo',
          'Títulos, descripciones, URL canónicas, enlaces hreflang y datos estructurados por página; el sitemap se genera tras cada compilación',
          'Una sola hoja de estilos de menos de 60 líneas, solo fuentes del sistema y ningún script de terceros',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Una galería de código abierto, mantenida por la comunidad, con más de 240 portafolios de desarrolladores. Cualquiera puede añadir su sitio con un pull request de una sola línea; la app está hecha en Angular con renderizado del lado del servidor para ganar velocidad y SEO.',
        highlights: [
          'GitHub Actions valida cada pull request (formato de los campos, URL solo https, detección de duplicados) y ejecuta las pruebas unitarias',
          'Interfaz con búsqueda y filtros, construida con componentes standalone de Angular',
          'El contenido está en un único archivo Markdown, así que el sitio entero funciona sin base de datos',
        ],
      },
      mypetloggerWeb: {
        name: 'Sitio web de MyPetLogger',
        description:
          'Sitio promocional de MyPetLogger, una app de diario para mascotas centrada en la privacidad, para iOS y Android. HTML, CSS y JavaScript sin frameworks, traducido a 15 idiomas con un generador de sitios propio en Python.',
        highlights: [
          'Un script de compilación en Python genera cada página para cada idioma, incluido el árabe de derecha a izquierda',
          'Metadatos Open Graph, sitemap y robots.txt por idioma para el SEO internacional',
          'Desplegado en Netlify con cabeceras de seguridad y redirecciones personalizadas',
        ],
      },
      airport: {
        name: 'Sistema de gestión de aeropuertos',
        description:
          'Aplicación de escritorio para la operación diaria de un aeropuerto: programar vuelos, vender boletos, gestionar pasajeros y generar informes de ingresos. Hecha con C# WinForms sobre .NET y una base de datos SQLite.',
        highlights: [
          'Implementé desde cero una lista enlazada genérica (ILista<E>) como capa de datos en memoria',
          'Informes de ingresos por vuelo y por rango de fechas, con validación de formularios en línea',
          'Publicada en versiones numeradas, con un registro de cambios documentado',
        ],
      },
      karnaugh: {
        name: 'Resolvedor de mapas de Karnaugh',
        description:
          'Herramienta de escritorio que simplifica funciones booleanas: se rellena un mapa de Karnaugh de 2, 3 o 4 variables y devuelve la expresión minimizada. Java con interfaz Swing.',
        highlights: [
          'El algoritmo de agrupación busca primero los grupos válidos más grandes (16, 8, 4 y luego 2 celdas) para obtener la expresión más simple',
          'Un resolvedor distinto para cada tamaño de mapa, detrás de una única interfaz gráfica interactiva',
        ],
      },
      statistics: {
        name: 'Calculadora de variables estadísticas',
        description:
          'Herramienta de línea de comandos que convierte datos en bruto en tablas de frecuencias agrupadas y calcula medidas de tendencia central (media, mediana y moda) y de dispersión. Un proyecto universitario en equipo hecho en C++.',
        highlights: [
          'Trabaja con variables discretas y continuas, con frecuencias absolutas, relativas y acumuladas',
          'La tabla de frecuencias se guarda en una lista doblemente enlazada escrita a mano',
        ],
      },
    },
    terms: { Algorithms: 'Algoritmos', 'Data structures': 'Estructuras de datos', Statistics: 'Estadística' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (renderizado del lado del servidor)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Móvil',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Apps offline-first'],
      },
      {
        category: 'Backend y nube',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Arquitectura serverless', 'Microservicios', 'API RESTful', 'Integración con Stripe / webhooks'],
      },
      {
        category: 'IA',
        skills: ['Ingeniería de prompts', 'Asistentes de programación con IA', 'Integración de API de LLM', 'Salida estructurada y function calling', 'Agentes de IA y MCP', 'Evaluación de LLM', 'Google Vertex AI / Gemini', 'Localización asistida por IA'],
      },
      {
        category: 'Bases de datos y DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Ingeniería de software',
        skills: ['Optimización SEO', 'Core Web Vitals', 'Flujos de CI/CD', 'Agile / Scrum', 'Pruebas unitarias', 'Resolución de problemas'],
      },
    ],
  },

  travel: {
    intro: 'Lugares que he visitado. Nací en Cuba y vivo en Melbourne, Florida.',
    summary: (n) =>
      `Hasta ahora: ${n.countries} ${n.countries === 1 ? 'país' : 'países'}, ${n.usStates} de los 50 estados de EE. UU. más el D. C., ${n.mxStates} de los 32 estados de México y ${n.caProvinces} de las 13 provincias y territorios de Canadá.`,
    unitedStates: 'Estados Unidos',
    mexico: 'México',
    canada: 'Canadá',
    caribbean: 'El Caribe y Centroamérica',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states
      Texas: 'Texas',
      Florida: 'Florida',
      Georgia: 'Georgia',
      Maryland: 'Maryland',
      Virginia: 'Virginia',
      'West Virginia': 'Virginia Occidental',
      Pennsylvania: 'Pensilvania',
      'North Carolina': 'Carolina del Norte',
      'New Jersey': 'Nueva Jersey',
      Delaware: 'Delaware',
      'New York': 'Nueva York',
      Connecticut: 'Connecticut',
      'South Carolina': 'Carolina del Sur',
      Alabama: 'Alabama',
      Mississippi: 'Misisipi',
      Louisiana: 'Luisiana',
      Oklahoma: 'Oklahoma',
      Tennessee: 'Tennessee',
      Kentucky: 'Kentucky',
      Massachusetts: 'Massachusetts',
      'New Hampshire': 'Nuevo Hampshire',
      Maine: 'Maine',
      'Rhode Island': 'Rhode Island',
      Vermont: 'Vermont',
      Minnesota: 'Minnesota',
      Wisconsin: 'Wisconsin',
      Indiana: 'Indiana',
      Illinois: 'Illinois',
      Missouri: 'Misuri',
      Kansas: 'Kansas',
      Colorado: 'Colorado',
      'New Mexico': 'Nuevo México',
      Arkansas: 'Arkansas',
      Nevada: 'Nevada',
      Arizona: 'Arizona',
      California: 'California',
      Oregon: 'Oregón',
      Washington: 'Washington',
      Idaho: 'Idaho',
      Montana: 'Montana',
      Utah: 'Utah',
      'District of Columbia': 'Distrito de Columbia',
      // Canada
      Ontario: 'Ontario',
      // Mexico: states and cities
      'Quintana Roo': 'Quintana Roo',
      'Cancún': 'Cancún',
      Chiapas: 'Chiapas',
      Tapachula: 'Tapachula',
      Oaxaca: 'Oaxaca',
      'Ciudad de México': 'Ciudad de México',
      'Mexico City': 'Ciudad de México',
      'Nuevo León': 'Nuevo León',
      Monterrey: 'Monterrey',
      Tamaulipas: 'Tamaulipas',
      Reynosa: 'Reynosa',
    },
  },

  links: {
    intro: 'Rincones de internet que vale la pena visitar.',
    items: {
      'https://dimden.dev/': 'El sitio personal que inspiró una versión anterior de este.',
      'https://neocities.org/': 'Hosting gratuito para la web personal. Mantiene viva la internet de antes.',
      'https://32bit.cafe/': 'Una comunidad de aficionados a las páginas web personales.',
      'https://angular.dev/': 'El framework con el que está hecho este sitio.',
      'https://news.ycombinator.com/': 'Mi dosis diaria de noticias de tecnología.',
    },
  },

  contact: {
    beforeEmail: '¿Alguna pregunta, una oportunidad o simplemente ganas de saludar? Mi correo es ',
    afterEmail: '. Leo todos los correos.',
    elsewhere: 'En otros sitios',
    resumeHeading: 'Currículum',
    resumeLink: 'Descargar mi currículum (PDF, en inglés)',
  },

  notFound: {
    title: 'Página no encontrada',
    beforeLink: 'No hay nada en esta dirección. Volver a la ',
    homeLink: 'página de inicio',
    afterLink: '.',
  },
};
