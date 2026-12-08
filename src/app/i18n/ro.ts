import { Content } from './types';

/** "1 țară", "5 țări", "20 de țări": Romanian adds "de" for 0, 20–99, 100… */
const tari = (n: number): string => {
  const form = new Intl.PluralRules('ro').select(n);
  return form === 'one' ? `${n} țară` : form === 'few' ? `${n} țări` : `${n} de țări`;
};

export const ro: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Dezvoltator software',
    descriptions: {
      home: 'Victor Vento este dezvoltator software în Melbourne, Florida. Creează aplicații rapide cu Angular, TypeScript și Node.js pe Google Cloud. Experiență, proiecte.',
      experience:
        'Experiența lui Victor Vento: microservicii serverless pe Google Cloud, Angular cu SSR, plăți Stripe și CI/CD, la WELS Systems Foundation și ca freelancer.',
      projects:
        'Proiectele lui Victor Vento: MyPetLogger, aplicație nativă iOS și Android pentru animale; aplicații Angular cu SSR; un site în 15 limbi; C#, Java, C++.',
      skills:
        'Tehnologiile lui Victor Vento: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, microservicii serverless, NoSQL, SQL, Docker și GitHub Actions.',
      travel:
        'Toate locurile în care a fost Victor Vento: 41 de state ale SUA plus DC, Mexic, Canada, America Centrală și Caraibe, grupate pe țări și pe state.',
      links:
        'Site-uri recomandate de Victor Vento: site-uri personale, comunități și unelte din webul independent. Colțuri ale internetului care merită vizitate.',
      contact:
        'Cum îl contactați pe Victor Vento, dezvoltator software în Melbourne, Florida: e-mail, GitHub, LinkedIn și alte profiluri. CV în format PDF.',
      notFound:
        'Această pagină nu există pe victorvento.net, site-ul personal al lui Victor Vento. Pe pagina principală găsiți experiența, proiectele și datele de contact.',
    },
  },

  nav: {
    home: 'Acasă',
    experience: 'Experiență',
    projects: 'Proiecte',
    skills: 'Competențe',
    travel: 'Călătorii',
    links: 'Linkuri',
    contact: 'Contact',
  },
  navLabel: 'Principală',
  languagesLabel: 'Limbi',
  moreLanguages: 'Alte limbi',

  home: {
    bio: [
      'Sunt Victor, dezvoltator software în Melbourne, Florida.',
      'La WELS Systems Foundation lucrez la PreK.Club: frontendul în Angular, serviciile Node.js de pe Google Cloud care îl susțin și plățile prin Stripe care le leagă.',
      'În paralel, am cofondat MyPetLogger, o aplicație pentru sănătatea animalelor de companie, pentru iPhone și Android, care păstrează totul pe telefon.',
      'Înainte de asta am lucrat ca freelancer, iar și mai înainte am făcut un stagiu la ETECSA, compania de telefonie din Cuba, unde m-am născut.',
    ],
    onThisSite: 'Pe acest site',
    siteLinks: {
      experience: 'unde am lucrat.',
      projects: 'MyPetLogger și alte lucruri pe care le-am construit.',
      skills: 'limbaje, framework-uri și unelte.',
      travel: 'locuri prin care am fost.',
      links: 'site-uri care merită vizitate.',
      contact: 'e-mail și profiluri.',
    },
    facts: 'Pe scurt',
    basedIn: 'Locuiesc în',
    location: 'Melbourne, Florida',
    availableFor: 'Disponibil pentru',
    availability: 'Posturi full-time și proiecte freelance',
    email: 'E-mail',
    resume: 'CV',
    resumeLink: 'PDF, în engleză',
    code: 'Cod',
  },

  experience: {
    intro: 'De la cel mai recent.',
    present: 'prezent',
    jobs: {
      wels: {
        role: 'Dezvoltator software',
        company: 'WELS Systems Foundation',
        city: 'Miami, Florida',
        description:
          'Am proiectat și implementat microservicii serverless pe Google Cloud pentru platforma PreK.Club, optimizând performanța și scalabilitatea bazei de date NoSQL. Am dezvoltat aplicații Angular de înaltă performanță cu randare pe server (SSR), obținând rezultate excelente la metricile SEO și Core Web Vitals. Am construit fluxuri de plată securizate cu API-ul și webhook-urile Stripe, în TypeScript. Am eficientizat ciclul de dezvoltare prin pipeline-uri CI/CD automatizate cu GitHub Actions și Azure Pipelines.',
      },
      freelance: {
        role: 'Dezvoltator software freelancer',
        company: 'Freelance',
        city: 'Miami, Florida',
        description:
          'Am livrat soluții full-stack personalizate pentru clienți din domenii diverse, cu accent pe aplicații web responsive și optimizarea performanței. Am folosit TypeScript, Angular și Node.js pentru a construi MVP-uri scalabile și am integrat API-uri terțe pentru funcționalități suplimentare. Am gestionat întregul ciclu de dezvoltare software, inclusiv designul UI/UX, implementarea în cloud pe GCP/AWS și consultanța tehnică pentru alinierea arhitecturii software la obiectivele de business.',
      },
      etecsa: {
        role: 'Stagiar dezvoltator software',
        company: 'ETECSA',
        city: 'Pinar del Río, Cuba',
        description:
          'Am dezvoltat un sistem full-stack de gestionare a reparațiilor pentru telefonia fixă, cu Node.js și MongoDB, care a simplificat semnificativ fluxurile de lucru interne și a crescut eficiența serviciului pentru clienți. Am creat scripturi de automatizare pentru optimizarea alocării personalului, care generau în timp real listele de intervenții pentru echipele de reparații ale rețelei din toată provincia Pinar del Río. M-am concentrat pe performanța bazei de date și pe automatizarea proceselor, pentru a moderniza operațiunile vechi de mentenanță din telecomunicații.',
      },
    },
  },

  projects: {
    introBefore:
      'De la site-uri aflate în producție până la proiectele din facultate cu care a început totul. Tot, în afară de MyPetLogger, este open source pe ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Site',
    appStore: 'App Store',
    source: 'Cod sursă',
    status: { live: 'online', wip: 'în lucru', archived: 'arhivat' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'Un jurnal de sănătate privat și offline-first pentru animalele de companie, pe iOS și Android, publicat de LC&V Systems LLC, unde sunt cofondator și lead developer. Câte o cronologie pentru fiecare animal, cu vizite la veterinar, vaccinuri, medicamente, greutate, plimbări, hrănire și documente, totul stocat pe dispozitiv, fără conturi și fără urmărire.',
        highlights: [
          'Aplicații native: Swift și SwiftUI pe iOS, Kotlin și Jetpack Compose pe Android',
          'Design offline-first: fiecare înregistrare rămâne pe dispozitiv, fără cont și fără analytics',
          'Include fișe medicale, mementouri pentru medicamente, grafice de greutate, plimbări urmărite prin GPS, programe de îngrijire și documente',
          'Lansată în App Store în aprilie 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Acest site: un site personal simplu, axat pe text, în 33 de limbi. Angular 21 cu componente standalone și signals, prerandat în HTML static la build și servit de Netlify.',
        highlights: [
          'Fiecare rută este prerandată, așa că paginile se încarcă drept HTML simplu și pot fi indexate complet de motoarele de căutare',
          'Titluri, descrieri, URL-uri canonice, linkuri hreflang și date structurate pentru fiecare pagină; sitemap generat după fiecare build',
          'O singură foaie de stil sub 60 de linii, doar fonturi de sistem, niciun script terț',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'O galerie open source, întreținută de comunitate, cu peste 240 de portofolii de dezvoltatori. Oricine își poate adăuga site-ul printr-un pull request de un singur rând; aplicația este în Angular, cu randare pe server pentru viteză și SEO.',
        highlights: [
          'GitHub Actions validează fiecare pull request (formatul câmpurilor, URL-uri doar https, detectarea duplicatelor) și rulează suita de teste unitare',
          'Interfață cu căutare și filtre, construită din componente Angular standalone',
          'Conținutul se află într-un singur fișier Markdown, așa că întregul site funcționează fără bază de date',
        ],
      },
      mypetloggerWeb: {
        name: 'Site-ul MyPetLogger',
        description:
          'Site-ul de prezentare al MyPetLogger, o aplicație-jurnal pentru animale de companie care pune confidențialitatea pe primul loc, pentru iOS și Android. HTML, CSS și JavaScript fără framework, localizat în 15 limbi cu un generator de site-uri propriu, scris în Python.',
        highlights: [
          'Un script de build în Python generează fiecare pagină pentru fiecare limbă, inclusiv araba, scrisă de la dreapta la stânga',
          'Metadate Open Graph, sitemap și robots.txt pentru fiecare limbă, pentru SEO internațional',
          'Publicat pe Netlify, cu headere de securitate și redirecționări personalizate',
        ],
      },
      airport: {
        name: 'Sistem de gestionare a aeroportului',
        description:
          'Aplicație desktop pentru activitatea zilnică a unui aeroport: programarea zborurilor, vânzarea biletelor, gestionarea pasagerilor și rapoarte de venituri. Realizată în C# WinForms pe .NET, cu o bază de date SQLite.',
        highlights: [
          'O listă înlănțuită generică (ILista<E>) implementată de la zero ca strat de date în memorie',
          'Rapoarte de venituri pe zbor și pe interval de date, cu validarea formularelor în timp real',
          'Publicată în versiuni numerotate, cu un changelog documentat',
        ],
      },
      karnaugh: {
        name: 'Rezolvator de diagrame Karnaugh',
        description:
          'Utilitar desktop care simplifică funcții booleene: completați o diagramă Karnaugh cu 2, 3 sau 4 variabile și primiți expresia minimizată. Java, cu interfață Swing.',
        highlights: [
          'Algoritmul de grupare caută mai întâi cele mai mari grupuri valide (16, 8, 4, apoi 2 celule) pentru a obține cea mai simplă expresie',
          'Câte un rezolvator separat pentru fiecare dimensiune a diagramei, în spatele unei singure interfețe grafice interactive',
        ],
      },
      statistics: {
        name: 'Calculator de variabile statistice',
        description:
          'Utilitar în linie de comandă care transformă datele brute în tabele de frecvențe pe intervale și calculează indicatorii tendinței centrale (media, mediana, modul) și ai dispersiei. Un proiect de echipă din facultate, scris în C++.',
        highlights: [
          'Lucrează cu variabile discrete și continue, cu frecvențe absolute, relative și cumulate',
          'Tabelul de frecvențe este stocat într-o listă dublu înlănțuită scrisă de mână',
        ],
      },
    },
    terms: { Algorithms: 'Algoritmi', 'Data structures': 'Structuri de date', Statistics: 'Statistică' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (randare pe server)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Mobil',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Aplicații offline-first'],
      },
      {
        category: 'Backend și cloud',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Arhitectură serverless', 'Microservicii', 'API-uri RESTful', 'Integrare Stripe / webhook-uri'],
      },
      {
        category: 'IA',
        skills: ['Prompt engineering', 'Asistenți de programare cu IA', 'Integrarea API-urilor LLM', 'Output structurat și function calling', 'Agenți IA și MCP', 'Evaluarea LLM-urilor', 'Google Vertex AI / Gemini', 'Localizare asistată de IA'],
      },
      {
        category: 'Baze de date și DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Inginerie software',
        skills: ['Optimizare SEO', 'Core Web Vitals', 'Fluxuri CI/CD', 'Agile / Scrum', 'Testare unitară', 'Rezolvarea problemelor'],
      },
    ],
  },

  travel: {
    intro: 'Locuri prin care am fost. M-am născut în Cuba și locuiesc în Melbourne, Florida.',
    summary: (n) =>
      `Până acum: ${tari(n.countries)}, ${n.usStates} din cele 50 de state ale SUA plus DC, ${n.mxStates} din cele 32 de state ale Mexicului și ${n.caProvinces} din cele 13 provincii și teritorii ale Canadei.`,
    unitedStates: 'Statele Unite',
    mexico: 'Mexic',
    canada: 'Canada',
    caribbean: 'Caraibe și America Centrală',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states (Romanian Wikipedia names)
      Texas: 'Texas',
      Florida: 'Florida',
      Georgia: 'Georgia',
      Maryland: 'Maryland',
      Virginia: 'Virginia',
      'West Virginia': 'Virginia de Vest',
      Pennsylvania: 'Pennsylvania',
      'North Carolina': 'Carolina de Nord',
      'New Jersey': 'New Jersey',
      Delaware: 'Delaware',
      'New York': 'Statul New York',
      Connecticut: 'Connecticut',
      'South Carolina': 'Carolina de Sud',
      Alabama: 'Alabama',
      Mississippi: 'Mississippi',
      Louisiana: 'Louisiana',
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
      'New Mexico': 'New Mexico',
      Arkansas: 'Arkansas',
      Nevada: 'Nevada',
      Arizona: 'Arizona',
      California: 'California',
      Oregon: 'Oregon',
      Washington: 'Statul Washington',
      Idaho: 'Idaho',
      Montana: 'Montana',
      Utah: 'Utah',
      'District of Columbia': 'Districtul Columbia',
      // Canada
      Ontario: 'Ontario',
      // Mexico: states and cities
      'Quintana Roo': 'Quintana Roo',
      Cancún: 'Cancún',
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
    intro: 'Colțuri ale internetului care merită vizitate.',
    items: {
      'https://dimden.dev/': 'Site-ul personal care a inspirat o versiune mai veche a acestuia.',
      'https://neocities.org/': 'Găzduire gratuită pentru webul personal. Ține în viață internetul de altădată.',
      'https://32bit.cafe/': 'O comunitate de pasionați de site-uri personale.',
      'https://angular.dev/': 'Framework-ul cu care este construit acest site.',
      'https://news.ycombinator.com/': 'Doza mea zilnică de știri din tech.',
    },
  },

  contact: {
    beforeEmail: 'Aveți o întrebare, o oportunitate sau vreți doar să mă salutați? Îmi puteți scrie la ',
    afterEmail: '. Citesc fiecare e-mail.',
    elsewhere: 'În altă parte',
    resumeHeading: 'CV',
    resumeLink: 'Descărcați CV-ul meu (PDF, în engleză)',
  },

  notFound: {
    title: 'Pagina nu a fost găsită',
    beforeLink: 'La această adresă nu există nimic. Încercați ',
    homeLink: 'pagina principală',
    afterLink: '.',
  },
};
