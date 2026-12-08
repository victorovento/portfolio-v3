import { Content } from './types';

export const fr: Content = {
  punct: { colon: ' : ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Développeur logiciel',
    descriptions: {
      home: 'Victor Vento, développeur logiciel à Melbourne (Floride) : applications Angular, TypeScript et Node.js sur Google Cloud, expérience et projets open source.',
      experience:
        'Parcours de Victor Vento : microservices serverless sur Google Cloud, applis Angular SSR, paiements Stripe et CI/CD, de WELS Systems Foundation au freelance.',
      projects:
        'Projets de Victor Vento : MyPetLogger, appli iOS et Android de santé animale, applis web Angular SSR, un site en 15 langues et des outils en C#, Java et C++.',
      skills:
        'Compétences de Victor Vento : Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, microservices serverless, NoSQL, SQL, Docker et GitHub Actions.',
      travel:
        'Tous les endroits où Victor Vento est allé : 41 États américains plus DC, le Mexique, le Canada, l’Amérique centrale et les Caraïbes.',
      links:
        'Les sites que recommande Victor Vento : sites personnels, communautés et outils qui valent le détour, pour les développeurs comme pour les curieux du web.',
      contact:
        'Contactez Victor Vento, développeur logiciel à Melbourne, en Floride : par e-mail, sur GitHub, LinkedIn et ailleurs. Il lit tous les messages qu’il reçoit.',
      notFound:
        'Cette page n’existe pas sur victorvento.net, le site de Victor Vento. Revenez à la page d’accueil pour retrouver son parcours, ses projets et ses contacts.',
    },
  },

  nav: {
    home: 'Accueil',
    experience: 'Expérience',
    projects: 'Projets',
    skills: 'Compétences',
    travel: 'Voyages',
    links: 'Liens',
    contact: 'Contact',
  },
  navLabel: 'Principale',
  languagesLabel: 'Langues',
  moreLanguages: 'Autres langues',

  home: {
    bio: [
      'Je m’appelle Victor, je suis développeur logiciel à Melbourne, en Floride.',
      'Chez WELS Systems Foundation, je développe PreK.Club : le frontend en Angular, les services Node.js qui tournent derrière sur Google Cloud, et les paiements Stripe entre les deux.',
      'À côté, j’ai cofondé MyPetLogger, une appli de suivi de santé pour animaux sur iPhone et Android, qui garde tout sur votre téléphone.',
      'Avant ça, j’étais freelance, et encore avant, stagiaire chez ETECSA, l’opérateur téléphonique de Cuba, où je suis né.',
    ],
    onThisSite: 'Sur ce site',
    siteLinks: {
      experience: 'là où j’ai travaillé.',
      projects: 'MyPetLogger et d’autres choses que j’ai réalisées.',
      skills: 'langages, frameworks et outils.',
      travel: 'les endroits où je suis allé.',
      links: 'des sites qui valent le détour.',
      contact: 'e-mail et profils.',
    },
    facts: 'En bref',
    basedIn: 'Basé à',
    location: 'Melbourne, Floride',
    availableFor: 'Disponible pour',
    availability: 'Postes à temps plein et missions en freelance',
    email: 'E-mail',
    resume: 'CV',
    resumeLink: 'PDF, en anglais',
    code: 'Code',
  },

  experience: {
    intro: 'Du plus récent au plus ancien.',
    present: 'Aujourd’hui',
    jobs: {
      wels: {
        role: 'Développeur logiciel',
        company: 'WELS Systems Foundation',
        city: 'Miami, Floride',
        description:
          'Conception et déploiement de microservices serverless sur Google Cloud pour la plateforme PreK.Club, avec optimisation des performances et de la scalabilité de la base de données NoSQL. Développement d’applications Angular performantes en rendu côté serveur (SSR) pour d’excellents résultats SEO et Core Web Vitals. Mise en place de flux de paiement sécurisés avec l’API Stripe et ses webhooks, en TypeScript. Accélération du cycle de développement grâce à des pipelines CI/CD automatisés avec GitHub Actions et Azure Pipelines.',
      },
      freelance: {
        role: 'Développeur logiciel freelance',
        company: 'Freelance',
        city: 'Miami, Floride',
        description:
          'Réalisation de solutions full-stack sur mesure pour des clients variés, centrées sur les applications web responsives et l’optimisation des performances. Développement de MVP évolutifs en TypeScript, Angular et Node.js, et intégration d’API tierces pour enrichir les fonctionnalités. Prise en charge de tout le cycle de développement logiciel : design UI/UX, déploiement cloud sur GCP/AWS et conseil technique pour aligner l’architecture logicielle sur les objectifs métier.',
      },
      etecsa: {
        role: 'Stagiaire développeur logiciel',
        company: 'ETECSA',
        city: 'Pinar del Río, Cuba',
        description:
          'Développement d’un système full-stack de gestion des réparations de lignes fixes avec Node.js et MongoDB, qui a nettement simplifié les processus internes et amélioré l’efficacité du service client. Création de scripts d’automatisation pour optimiser l’affectation du personnel, générant en temps réel les listes d’intervention des équipes de réparation du réseau dans toute la province de Pinar del Río. Travail axé sur les performances de la base de données et l’automatisation des processus, pour moderniser des opérations de maintenance télécom vieillissantes.',
      },
    },
  },

  projects: {
    introBefore:
      'Des sites en production aux projets universitaires par lesquels tout a commencé. Tout, sauf MyPetLogger, est open source sur ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Site web',
    appStore: 'App Store',
    source: 'Code source',
    status: { live: 'en ligne', wip: 'en cours', archived: 'archivé' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'Un carnet de santé pour animaux, privé et offline-first, pour iOS et Android, publié par LC&V Systems LLC, dont je suis cofondateur et développeur principal. Une chronologie par animal pour les visites chez le vétérinaire, les vaccins, les médicaments, le poids, les promenades, les repas et les documents, le tout stocké sur l’appareil, sans compte et sans pistage.',
        highlights: [
          'Applications natives : Swift et SwiftUI sur iOS, Kotlin et Jetpack Compose sur Android',
          'Conception offline-first : chaque donnée reste sur l’appareil, sans inscription ni outil d’analyse',
          'Dossiers médicaux, rappels de médicaments, courbes de poids, promenades suivies par GPS, plannings de soins et documents',
          'Sortie sur l’App Store en avril 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Ce site : un site personnel sobre, centré sur le texte, en 33 langues. Angular 21 avec composants standalone et signals, prérendu en HTML statique au build et hébergé sur Netlify.',
        highlights: [
          'Toutes les routes sont prérendues : les pages se chargent en HTML simple et sont entièrement indexables par les moteurs de recherche',
          'Titres, descriptions, URL canoniques, liens hreflang et données structurées par page ; sitemap généré après chaque build',
          'Une seule feuille de style de moins de 60 lignes, uniquement des polices système, aucun script tiers',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Une galerie open source et communautaire de plus de 240 portfolios de développeurs. Chacun peut y ajouter son site avec une pull request d’une seule ligne ; l’application est en Angular avec rendu côté serveur, pour la vitesse et le SEO.',
        highlights: [
          'GitHub Actions valide chaque pull request (format des champs, URL en https uniquement, détection des doublons) et lance les tests unitaires',
          'Interface avec recherche et filtres, construite avec des composants Angular standalone',
          'Le contenu tient dans un seul fichier Markdown : le site entier fonctionne sans base de données',
        ],
      },
      mypetloggerWeb: {
        name: 'Site web de MyPetLogger',
        description:
          'Site vitrine de MyPetLogger, une appli de carnet de santé pour animaux pour iOS et Android, pensée pour la confidentialité. HTML, CSS et JavaScript sans framework, traduit en 15 langues par un générateur de site sur mesure écrit en Python.',
        highlights: [
          'Un script de build en Python génère chaque page pour chaque langue, y compris l’arabe, de droite à gauche',
          'Métadonnées Open Graph, sitemap et robots.txt par langue pour le SEO international',
          'Déployé sur Netlify avec des en-têtes de sécurité et des redirections personnalisés',
        ],
      },
      airport: {
        name: 'Système de gestion d’aéroport',
        description:
          'Application de bureau pour la gestion quotidienne d’un aéroport : planification des vols, vente de billets, gestion des passagers et suivi des recettes. Développée en C# WinForms sur .NET avec une base de données SQLite.',
        highlights: [
          'Liste chaînée générique (ILista<E>) implémentée de zéro comme couche de données en mémoire',
          'Rapports de recettes par vol et par période, avec validation des formulaires en direct',
          'Publiée sous forme de versions numérotées, avec un journal des modifications',
        ],
      },
      karnaugh: {
        name: 'Solveur de tableaux de Karnaugh',
        description:
          'Outil de bureau qui simplifie les fonctions booléennes : on remplit un tableau de Karnaugh à 2, 3 ou 4 variables et il renvoie l’expression minimale. En Java, avec une interface Swing.',
        highlights: [
          'L’algorithme de regroupement cherche d’abord les plus grands groupes valides (16, 8, 4, puis 2 cases) pour obtenir l’expression la plus simple',
          'Un solveur distinct pour chaque taille de tableau, derrière une seule interface graphique interactive',
        ],
      },
      statistics: {
        name: 'Calculateur de variables statistiques',
        description:
          'Outil en ligne de commande qui transforme des données brutes en tableaux de fréquences par classes et calcule les indicateurs de tendance centrale (moyenne, médiane, mode) et de dispersion. Projet universitaire réalisé en équipe, en C++.',
        highlights: [
          'Gère les variables discrètes et continues, avec fréquences absolues, relatives et cumulées',
          'Tableau de fréquences stocké dans une liste doublement chaînée écrite à la main',
        ],
      },
    },
    terms: { Algorithms: 'Algorithmique', 'Data structures': 'Structures de données', Statistics: 'Statistiques' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (rendu côté serveur)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Mobile',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Applications offline-first'],
      },
      {
        category: 'Backend et cloud',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Architecture serverless', 'Microservices', 'API REST', 'Intégration Stripe / webhooks'],
      },
      {
        category: 'IA',
        skills: ['Prompt engineering', 'Assistants de code IA', 'Intégration d’API de LLM', 'Sortie structurée et function calling', 'Agents IA et MCP', 'Évaluation de LLM', 'Google Vertex AI / Gemini', 'Localisation assistée par IA'],
      },
      {
        category: 'Bases de données et DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Génie logiciel',
        skills: ['Optimisation SEO', 'Core Web Vitals', 'Workflows CI/CD', 'Agile / Scrum', 'Tests unitaires', 'Résolution de problèmes'],
      },
    ],
  },

  travel: {
    intro: 'Les endroits où je suis allé. Né à Cuba, je vis à Melbourne, en Floride.',
    summary: (n) =>
      `Pour l’instant : ${n.countries} pays, ${n.usStates} des 50 États américains plus DC, ${n.mxStates} des 32 États mexicains et ${n.caProvinces} des 13 provinces et territoires canadiens.`,
    unitedStates: 'États-Unis',
    mexico: 'Mexique',
    canada: 'Canada',
    caribbean: 'Caraïbes et Amérique centrale',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // États-Unis
      Texas: 'Texas',
      Florida: 'Floride',
      Georgia: 'Géorgie',
      Maryland: 'Maryland',
      Virginia: 'Virginie',
      'West Virginia': 'Virginie-Occidentale',
      Pennsylvania: 'Pennsylvanie',
      'North Carolina': 'Caroline du Nord',
      'New Jersey': 'New Jersey',
      Delaware: 'Delaware',
      'New York': 'État de New York',
      Connecticut: 'Connecticut',
      'South Carolina': 'Caroline du Sud',
      Alabama: 'Alabama',
      Mississippi: 'Mississippi',
      Louisiana: 'Louisiane',
      Oklahoma: 'Oklahoma',
      Tennessee: 'Tennessee',
      Kentucky: 'Kentucky',
      Massachusetts: 'Massachusetts',
      'New Hampshire': 'New Hampshire',
      Maine: 'Maine',
      'Rhode Island': 'Rhode Island',
      Vermont: 'Vermont',
      Minnesota: 'Minnesota',
      Wisconsin: 'Wisconsin',
      Indiana: 'Indiana',
      Illinois: 'Illinois',
      Missouri: 'Missouri',
      Kansas: 'Kansas',
      Colorado: 'Colorado',
      'New Mexico': 'Nouveau-Mexique',
      Arkansas: 'Arkansas',
      Nevada: 'Nevada',
      Arizona: 'Arizona',
      California: 'Californie',
      Oregon: 'Oregon',
      Washington: 'État de Washington',
      Idaho: 'Idaho',
      Montana: 'Montana',
      Utah: 'Utah',
      'District of Columbia': 'District de Columbia',
      // Canada
      Ontario: 'Ontario',
      // Mexique
      'Quintana Roo': 'Quintana Roo',
      Chiapas: 'Chiapas',
      Oaxaca: 'Oaxaca',
      'Ciudad de México': 'Mexico',
      'Nuevo León': 'Nuevo León',
      Tamaulipas: 'Tamaulipas',
      Cancún: 'Cancún',
      Tapachula: 'Tapachula',
      'Mexico City': 'Mexico',
      Monterrey: 'Monterrey',
      Reynosa: 'Reynosa',
    },
  },

  links: {
    intro: 'Des coins d’Internet qui valent le détour.',
    items: {
      'https://dimden.dev/': 'Le site personnel qui a inspiré une version précédente de celui-ci.',
      'https://neocities.org/': 'Un hébergement gratuit pour les sites personnels. Pour que l’Internet d’antan reste vivant.',
      'https://32bit.cafe/': 'Une communauté de passionnés de sites personnels.',
      'https://angular.dev/': 'Le framework avec lequel ce site est construit.',
      'https://news.ycombinator.com/': 'Ma dose quotidienne d’actualité tech.',
    },
  },

  contact: {
    beforeEmail: 'Une question, une opportunité, ou simplement envie de dire bonjour ? Écrivez-moi à ',
    afterEmail: '. Je lis tous mes e-mails.',
    elsewhere: 'Ailleurs',
    resumeHeading: 'CV',
    resumeLink: 'Télécharger mon CV (PDF, en anglais)',
  },

  notFound: {
    title: 'Page introuvable',
    beforeLink: 'Il n’y a rien à cette adresse. Revenez à la ',
    homeLink: 'page d’accueil',
    afterLink: '.',
  },
};
