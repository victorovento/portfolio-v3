import { Content } from './types';

export const el: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Προγραμματιστής λογισμικού',
    descriptions: {
      home: 'Ο Victor Vento είναι προγραμματιστής λογισμικού στο Μέλμπουρν της Φλόριντα και φτιάχνει γρήγορες εφαρμογές με Angular, TypeScript και Node.js στο Google Cloud.',
      experience:
        'Εμπειρία του Victor Vento: serverless microservices στο Google Cloud, Angular με SSR, πληρωμές Stripe και CI/CD, από το WELS Systems Foundation ως το freelance.',
      projects:
        'Έργα του Victor Vento: MyPetLogger, εγγενής εφαρμογή για κατοικίδια σε iOS και Android, Angular με SSR, στατικό site σε 15 γλώσσες, εργαλεία σε C#, Java, C++.',
      skills:
        'Τεχνολογίες του Victor Vento: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, serverless microservices, NoSQL, SQL, Docker και GitHub Actions.',
      travel: 'Όλα τα μέρη που έχει επισκεφθεί ο Victor Vento: 41 πολιτείες των ΗΠΑ και η Ουάσινγκτον DC, Μεξικό, Καναδάς, Κεντρική Αμερική και Καραϊβική.',
      links: 'Ιστότοποι που προτείνει ο Victor Vento: προσωπικά sites, κοινότητες και χρήσιμα εργαλεία. Γωνιές του διαδικτύου που αξίζει να επισκεφθείτε.',
      contact: 'Επικοινωνήστε με τον Victor Vento, προγραμματιστή λογισμικού στο Μέλμπουρν της Φλόριντα, μέσω email, GitHub, LinkedIn και άλλων προφίλ. Βιογραφικό σε PDF.',
      notFound: 'Αυτή η σελίδα δεν υπάρχει στο victorvento.net. Επιστρέψτε στην αρχική σελίδα του Victor Vento, προγραμματιστή λογισμικού στη Φλόριντα.',
    },
  },

  nav: {
    home: 'Αρχική',
    experience: 'Εμπειρία',
    projects: 'Έργα',
    skills: 'Δεξιότητες',
    travel: 'Ταξίδια',
    links: 'Σύνδεσμοι',
    contact: 'Επικοινωνία',
  },
  navLabel: 'Κύρια πλοήγηση',
  languagesLabel: 'Γλώσσες',
  moreLanguages: 'Περισσότερες γλώσσες',

  home: {
    bio: [
      'Είμαι ο Victor, προγραμματιστής λογισμικού στο Μέλμπουρν της Φλόριντα.',
      'Στο WELS Systems Foundation φτιάχνω το PreK.Club: το frontend σε Angular, τις υπηρεσίες Node.js που τρέχουν από πίσω στο Google Cloud και, ανάμεσά τους, τις πληρωμές μέσω Stripe.',
      'Παράλληλα, είμαι συνιδρυτής του MyPetLogger, μιας εφαρμογής για την υγεία των κατοικιδίων σε iPhone και Android που κρατά τα πάντα στο κινητό σας.',
      'Πριν από αυτό δούλευα ως freelancer, και ακόμη νωρίτερα έκανα πρακτική στην ETECSA, την εταιρεία τηλεφωνίας της Κούβας, όπου γεννήθηκα.',
    ],
    onThisSite: 'Σε αυτό το site',
    siteLinks: {
      experience: 'πού έχω δουλέψει.',
      projects: 'το MyPetLogger και άλλα πράγματα που έχω φτιάξει.',
      skills: 'γλώσσες, frameworks και εργαλεία.',
      travel: 'μέρη που έχω επισκεφθεί.',
      links: 'ιστότοποι που αξίζει να επισκεφθείτε.',
      contact: 'email και προφίλ.',
    },
    facts: 'Με μια ματιά',
    basedIn: 'Τοποθεσία',
    location: 'Μέλμπουρν, Φλόριντα',
    availableFor: 'Διαθέσιμος για',
    availability: 'Πλήρη απασχόληση και συνεργασίες ως freelancer',
    email: 'Email',
    resume: 'Βιογραφικό',
    resumeLink: 'PDF, στα αγγλικά',
    code: 'Κώδικας',
  },

  experience: {
    intro: 'Πρώτα τα πιο πρόσφατα.',
    present: 'Σήμερα',
    jobs: {
      wels: {
        role: 'Προγραμματιστής λογισμικού',
        company: 'WELS Systems Foundation',
        city: 'Μαϊάμι, Φλόριντα',
        description:
          'Σχεδιασμός και ανάπτυξη serverless microservices στο Google Cloud για την πλατφόρμα PreK.Club, με βελτιστοποίηση της απόδοσης και της κλιμακωσιμότητας της βάσης δεδομένων NoSQL. Ανάπτυξη εφαρμογών Angular υψηλών επιδόσεων με Server-Side Rendering (SSR), με άριστα αποτελέσματα σε μετρικές SEO και Core Web Vitals. Υλοποίηση ασφαλών ροών πληρωμών μέσω του Stripe API και webhooks σε TypeScript. Επιτάχυνση του κύκλου ανάπτυξης με αυτοματοποιημένα pipelines CI/CD σε GitHub Actions και Azure Pipelines.',
      },
      freelance: {
        role: 'Προγραμματιστής λογισμικού (freelancer)',
        company: 'Ελεύθερος επαγγελματίας',
        city: 'Μαϊάμι, Φλόριντα',
        description:
          'Παράδοση εξατομικευμένων full-stack λύσεων σε πελάτες διαφορετικών κλάδων, με έμφαση σε responsive web εφαρμογές και βελτιστοποίηση απόδοσης. Ανάπτυξη κλιμακώσιμων MVP με TypeScript, Angular και Node.js και ενσωμάτωση APIs τρίτων για επιπλέον λειτουργίες. Διαχείριση ολόκληρου του κύκλου ανάπτυξης λογισμικού, από τον σχεδιασμό UI/UX και το deployment στο cloud (GCP/AWS) έως την τεχνική συμβουλευτική, ώστε η αρχιτεκτονική του λογισμικού να εξυπηρετεί τους επιχειρηματικούς στόχους.',
      },
      etecsa: {
        role: 'Ασκούμενος προγραμματιστής λογισμικού',
        company: 'ETECSA',
        city: 'Πινάρ ντελ Ρίο, Κούβα',
        description:
          'Ανάπτυξη full-stack συστήματος διαχείρισης επισκευών σταθερής τηλεφωνίας με Node.js και MongoDB, που απλοποίησε σημαντικά τις εσωτερικές διαδικασίες και βελτίωσε την αποδοτικότητα της εξυπηρέτησης πελατών. Δημιουργία scripts αυτοματοποίησης για καλύτερη κατανομή του προσωπικού, που παρήγαγαν σε πραγματικό χρόνο λίστες εξόδων για τα συνεργεία επισκευής δικτύου σε όλο το Πινάρ ντελ Ρίο. Έμφαση στην απόδοση της βάσης δεδομένων και στην αυτοματοποίηση διαδικασιών, με στόχο τον εκσυγχρονισμό παρωχημένων εργασιών συντήρησης τηλεπικοινωνιών.',
      },
    },
  },

  projects: {
    introBefore:
      'Από sites σε παραγωγή μέχρι τις πανεπιστημιακές εργασίες απ’ όπου ξεκίνησαν όλα. Όλα εκτός από το MyPetLogger είναι ανοιχτού κώδικα στο ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Ιστότοπος',
    appStore: 'App Store',
    source: 'Κώδικας',
    status: { live: 'σε λειτουργία', wip: 'σε εξέλιξη', archived: 'αρχειοθετημένο' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'Ένα ιδιωτικό ημερολόγιο υγείας κατοικιδίων για iOS και Android, σχεδιασμένο offline-first. Το εκδίδει η LC&V Systems LLC, όπου είμαι συνιδρυτής και lead developer. Ένα χρονολόγιο για κάθε κατοικίδιο με επισκέψεις στον κτηνίατρο, εμβόλια, φάρμακα, βάρος, βόλτες, τάισμα και έγγραφα, όλα αποθηκευμένα στη συσκευή, χωρίς λογαριασμούς και χωρίς tracking.',
        highlights: [
          'Εγγενείς εφαρμογές: Swift και SwiftUI στο iOS, Kotlin και Jetpack Compose στο Android',
          'Offline-first σχεδιασμός: κάθε εγγραφή μένει στη συσκευή, χωρίς εγγραφή χρήστη και χωρίς analytics',
          'Καλύπτει ιατρικό ιστορικό, υπενθυμίσεις φαρμάκων, διαγράμματα βάρους, βόλτες με καταγραφή GPS, προγράμματα φροντίδας και έγγραφα',
          'Κυκλοφόρησε στο App Store τον Απρίλιο του 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Αυτό το site: ένας λιτός προσωπικός ιστότοπος με έμφαση στο κείμενο, σε 33 γλώσσες. Angular 21 με standalone components και signals, προ-αποδίδεται σε στατικό HTML κατά το build και φιλοξενείται στο Netlify.',
        highlights: [
          'Κάθε route είναι prerendered, οπότε οι σελίδες φορτώνουν ως απλό HTML και ευρετηριάζονται πλήρως από τις μηχανές αναζήτησης',
          'Τίτλος, περιγραφή, canonical URL, σύνδεσμοι hreflang και δομημένα δεδομένα για κάθε σελίδα· το sitemap δημιουργείται μετά από κάθε build',
          'Ένα μόνο stylesheet κάτω από 60 γραμμές, μόνο γραμματοσειρές συστήματος, κανένα script τρίτων',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Μια συλλογή ανοιχτού κώδικα με πάνω από 240 portfolios προγραμματιστών, που τη συντηρεί η κοινότητα. Ο καθένας μπορεί να προσθέσει το site του με ένα pull request μίας γραμμής· η εφαρμογή είναι σε Angular με server-side rendering για ταχύτητα και SEO.',
        highlights: [
          'Τα GitHub Actions ελέγχουν κάθε pull request (μορφή πεδίων, μόνο URLs με https, εντοπισμός διπλοεγγραφών) και τρέχουν τα unit tests',
          'Περιβάλλον με αναζήτηση και φίλτρα, φτιαγμένο από standalone components της Angular',
          'Το περιεχόμενο βρίσκεται σε ένα μόνο αρχείο Markdown, οπότε όλο το site λειτουργεί χωρίς βάση δεδομένων',
        ],
      },
      mypetloggerWeb: {
        name: 'Ιστότοπος MyPetLogger',
        description:
          'Ο ιστότοπος προβολής του MyPetLogger, μιας εφαρμογής-ημερολογίου για κατοικίδια σε iOS και Android με προτεραιότητα την ιδιωτικότητα. HTML, CSS και JavaScript χωρίς framework, μεταφρασμένο σε 15 γλώσσες με δικό μου generator σε Python.',
        highlights: [
          'Ένα build script σε Python παράγει κάθε σελίδα για κάθε γλώσσα, μαζί με τα αραβικά που γράφονται από δεξιά προς τα αριστερά',
          'Μεταδεδομένα Open Graph, sitemap και robots.txt ανά γλώσσα για διεθνές SEO',
          'Deployment στο Netlify με δικά του security headers και ανακατευθύνσεις',
        ],
      },
      airport: {
        name: 'Σύστημα διαχείρισης αεροδρομίου',
        description:
          'Εφαρμογή desktop για την καθημερινή λειτουργία ενός αεροδρομίου: προγραμματισμός πτήσεων, πώληση εισιτηρίων, διαχείριση επιβατών και αναφορές εσόδων. Φτιαγμένη με C# WinForms σε .NET και βάση δεδομένων SQLite.',
        highlights: [
          'Υλοποίηση από το μηδέν μιας generic συνδεδεμένης λίστας (ILista<E>) ως επίπεδο δεδομένων στη μνήμη',
          'Αναφορές εσόδων ανά πτήση και ανά χρονικό διάστημα, με έλεγχο εγκυρότητας μέσα στις φόρμες',
          'Κυκλοφόρησε σε εκδόσεις με αρίθμηση και τεκμηριωμένο changelog',
        ],
      },
      karnaugh: {
        name: 'Επιλυτής χαρτών Karnaugh',
        description:
          'Εργαλείο desktop που απλοποιεί λογικές συναρτήσεις: συμπληρώνετε έναν χάρτη Karnaugh 2, 3 ή 4 μεταβλητών και παίρνετε την ελαχιστοποιημένη έκφραση. Java με περιβάλλον Swing.',
        highlights: [
          'Ο αλγόριθμος ομαδοποίησης αναζητά πρώτα τις μεγαλύτερες έγκυρες ομάδες (16, 8, 4 και μετά 2 κελιά) για να βγάλει την απλούστερη έκφραση',
          'Ξεχωριστός επιλυτής για κάθε μέγεθος χάρτη, πίσω από ένα ενιαίο διαδραστικό GUI',
        ],
      },
      statistics: {
        name: 'Υπολογιστής στατιστικών μεταβλητών',
        description:
          'Εργαλείο γραμμής εντολών που μετατρέπει ακατέργαστα δεδομένα σε πίνακες συχνοτήτων ανά κλάσεις και υπολογίζει μέτρα κεντρικής τάσης (μέση τιμή, διάμεσο, επικρατούσα τιμή) και διασποράς. Ομαδική πανεπιστημιακή εργασία σε C++.',
        highlights: [
          'Χειρίζεται διακριτές και συνεχείς μεταβλητές, με απόλυτες, σχετικές και αθροιστικές συχνότητες',
          'Ο πίνακας συχνοτήτων αποθηκεύεται σε μια διπλά συνδεδεμένη λίστα γραμμένη από το μηδέν',
        ],
      },
    },
    terms: { Algorithms: 'Αλγόριθμοι', 'Data structures': 'Δομές δεδομένων', Statistics: 'Στατιστική' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (Server-Side Rendering)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Κινητές συσκευές',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Εφαρμογές offline-first'],
      },
      {
        category: 'Backend και cloud',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Serverless αρχιτεκτονική', 'Microservices', 'RESTful APIs', 'Ενσωμάτωση Stripe / webhooks'],
      },
      {
        category: 'Τεχνητή νοημοσύνη',
        skills: ['Prompt engineering', 'Βοηθοί προγραμματισμού με AI', 'Ενσωμάτωση API μεγάλων γλωσσικών μοντέλων (LLM)', 'Δομημένη έξοδος και function calling', 'AI agents και MCP', 'Αξιολόγηση LLM', 'Google Vertex AI / Gemini', 'Τοπικοποίηση με τη βοήθεια AI'],
      },
      {
        category: 'Βάσεις δεδομένων και DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Τεχνολογία λογισμικού',
        skills: ['Βελτιστοποίηση για μηχανές αναζήτησης (SEO)', 'Core Web Vitals', 'Ροές εργασίας CI/CD', 'Agile / Scrum', 'Unit testing', 'Επίλυση προβλημάτων'],
      },
    ],
  },

  travel: {
    intro: 'Μέρη που έχω επισκεφθεί. Γεννήθηκα στην Κούβα και ζω στο Μέλμπουρν της Φλόριντα.',
    summary: (n) =>
      `Μέχρι στιγμής: ${n.countries} ${n.countries === 1 ? 'χώρα' : 'χώρες'}, ${n.usStates} από τις 50 πολιτείες των ΗΠΑ συν την Ουάσινγκτον DC, ${n.mxStates} από τις 32 πολιτείες του Μεξικού και ${n.caProvinces} από τις 13 επαρχίες και επικράτειες του Καναδά.`,
    unitedStates: 'Ηνωμένες Πολιτείες',
    mexico: 'Μεξικό',
    canada: 'Καναδάς',
    caribbean: 'Καραϊβική και Κεντρική Αμερική',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states (Greek Wikipedia names)
      Texas: 'Τέξας',
      Florida: 'Φλόριντα',
      Georgia: 'Τζόρτζια',
      Maryland: 'Μέριλαντ',
      Virginia: 'Βιρτζίνια',
      'West Virginia': 'Δυτική Βιρτζίνια',
      Pennsylvania: 'Πενσυλβάνια',
      'North Carolina': 'Βόρεια Καρολίνα',
      'New Jersey': 'Νιου Τζέρσεϊ',
      Delaware: 'Ντέλαγουερ',
      'New York': 'Νέα Υόρκη',
      Connecticut: 'Κονέκτικατ',
      'South Carolina': 'Νότια Καρολίνα',
      Alabama: 'Αλαμπάμα',
      Mississippi: 'Μισισιπή',
      Louisiana: 'Λουιζιάνα',
      Oklahoma: 'Οκλαχόμα',
      Tennessee: 'Τενεσί',
      Kentucky: 'Κεντάκι',
      Massachusetts: 'Μασαχουσέτη',
      'New Hampshire': 'Νιου Χάμσαϊρ',
      Maine: 'Μέιν',
      'Rhode Island': 'Ρόουντ Άιλαντ',
      Vermont: 'Βερμόντ',
      Minnesota: 'Μινεσότα',
      Wisconsin: 'Ουισκόνσιν',
      Indiana: 'Ιντιάνα',
      Illinois: 'Ιλινόι',
      Missouri: 'Μιζούρι',
      Kansas: 'Κάνσας',
      Colorado: 'Κολοράντο',
      'New Mexico': 'Νέο Μεξικό',
      Arkansas: 'Άρκανσο',
      Nevada: 'Νεβάδα',
      Arizona: 'Αριζόνα',
      California: 'Καλιφόρνια',
      Oregon: 'Όρεγκον',
      Washington: 'Ουάσινγκτον',
      Idaho: 'Αϊντάχο',
      Montana: 'Μοντάνα',
      Utah: 'Γιούτα',
      'District of Columbia': 'Περιφέρεια της Κολούμπια',
      // Canada
      Ontario: 'Οντάριο',
      // Mexico: states and cities
      'Quintana Roo': 'Κιντάνα Ρόο',
      Cancún: 'Κανκούν',
      Chiapas: 'Τσιάπας',
      Tapachula: 'Ταπατσούλα',
      Oaxaca: 'Οαχάκα',
      'Ciudad de México': 'Πόλη του Μεξικού',
      'Mexico City': 'Πόλη του Μεξικού',
      'Nuevo León': 'Νουέβο Λεόν',
      Monterrey: 'Μοντερέι',
      Tamaulipas: 'Ταμαουλίπας',
      Reynosa: 'Ρεϊνόσα',
    },
  },

  links: {
    intro: 'Γωνιές του διαδικτύου που αξίζει να επισκεφθείτε.',
    items: {
      'https://dimden.dev/': 'Το προσωπικό site που ενέπνευσε μια παλαιότερη εκδοχή αυτού εδώ.',
      'https://neocities.org/': 'Δωρεάν φιλοξενία για τον προσωπικό ιστό. Κρατά ζωντανό το παλιό διαδίκτυο.',
      'https://32bit.cafe/': 'Μια κοινότητα λάτρεων των προσωπικών ιστοτόπων.',
      'https://angular.dev/': 'Το framework με το οποίο είναι φτιαγμένο αυτό το site.',
      'https://news.ycombinator.com/': 'Η καθημερινή μου δόση τεχνολογικών ειδήσεων.',
    },
  },

  contact: {
    beforeEmail: 'Έχετε μια ερώτηση, μια πρόταση συνεργασίας ή θέλετε απλώς να πείτε ένα γεια; Στείλτε μου email στο ',
    afterEmail: '. Διαβάζω κάθε μήνυμα.',
    elsewhere: 'Αλλού στο διαδίκτυο',
    resumeHeading: 'Βιογραφικό',
    resumeLink: 'Κατεβάστε το βιογραφικό μου (PDF, στα αγγλικά)',
  },

  notFound: {
    title: 'Η σελίδα δεν βρέθηκε',
    beforeLink: 'Δεν υπάρχει τίποτα σε αυτή τη διεύθυνση. Δοκιμάστε την ',
    homeLink: 'αρχική σελίδα',
    afterLink: '.',
  },
};
