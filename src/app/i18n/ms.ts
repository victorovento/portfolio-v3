import { Content } from './types';

export const ms: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Pembangun Perisian',
    descriptions: {
      home: 'Victor Vento ialah pembangun perisian di Melbourne, Florida yang membina aplikasi Angular, TypeScript dan Node.js di Google Cloud. Pengalaman dan projek.',
      experience:
        'Pengalaman Victor Vento: mikroperkhidmatan serverless di Google Cloud, Angular SSR, pembayaran Stripe dan CI/CD di WELS Systems Foundation dan secara bebas.',
      projects:
        'Projek Victor Vento: MyPetLogger, aplikasi kesihatan haiwan peliharaan asli untuk iOS dan Android; web Angular SSR; laman 15 bahasa; dan aplikasi C#, Java, C++.',
      skills:
        'Teknologi Victor Vento: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, mikroperkhidmatan serverless, NoSQL, SQL, Docker dan GitHub Actions.',
      travel:
        'Semua tempat yang pernah dikunjungi Victor Vento: 41 negeri di Amerika Syarikat serta DC, Mexico, Kanada, Amerika Tengah dan Caribbean.',
      links:
        'Laman web yang disyorkan oleh Victor Vento: laman peribadi, komuniti dan alatan dari web bebas yang berbaloi untuk dilawati.',
      contact:
        'Hubungi Victor Vento, pembangun perisian di Melbourne, Florida, melalui e-mel, GitHub, LinkedIn dan profil lain. Setiap e-mel akan dibaca.',
      notFound:
        'Halaman ini tidak wujud di victorvento.net, laman peribadi Victor Vento. Pengalaman, projek dan maklumat hubungannya ada di laman utama.',
    },
  },

  nav: {
    home: 'Utama',
    experience: 'Pengalaman',
    projects: 'Projek',
    skills: 'Kemahiran',
    travel: 'Pengembaraan',
    links: 'Pautan',
    contact: 'Hubungi',
  },
  navLabel: 'Utama',
  languagesLabel: 'Bahasa',
  moreLanguages: 'Bahasa lain',

  home: {
    bio: [
      'Saya Victor, seorang pembangun perisian di Melbourne, Florida.',
      'Di WELS Systems Foundation, saya membina PreK.Club: bahagian front end dengan Angular, perkhidmatan Node.js di belakangnya di Google Cloud, dan pembayaran Stripe yang menghubungkan kedua-duanya.',
      'Selain itu, saya turut mengasaskan MyPetLogger, aplikasi kesihatan haiwan peliharaan untuk iPhone dan Android yang menyimpan segala-galanya dalam telefon anda sendiri.',
      'Sebelum ini saya bekerja secara bebas, dan sebelum itu saya menjalani latihan industri di ETECSA, syarikat telefon di Cuba, negara kelahiran saya.',
    ],
    onThisSite: 'Di laman ini',
    siteLinks: {
      experience: 'tempat saya pernah bekerja.',
      projects: 'MyPetLogger dan perkara lain yang pernah saya bina.',
      skills: 'bahasa pengaturcaraan, rangka kerja dan alatan.',
      travel: 'tempat yang pernah saya lawati.',
      links: 'laman yang berbaloi untuk dilawati.',
      contact: 'e-mel dan profil.',
    },
    facts: 'Ringkasan',
    basedIn: 'Berpangkalan di',
    location: 'Melbourne, Florida',
    availableFor: 'Terbuka untuk',
    availability: 'Jawatan sepenuh masa dan kerja bebas',
    email: 'E-mel',
    resume: 'Resume',
    resumeLink: 'PDF, dalam bahasa Inggeris',
    code: 'Kod',
  },

  experience: {
    intro: 'Bermula dengan yang terkini.',
    present: 'kini',
    jobs: {
      wels: {
        role: 'Pembangun Perisian',
        company: 'WELS Systems Foundation',
        city: 'Miami, Florida',
        description:
          'Mereka bentuk dan melancarkan mikroperkhidmatan serverless di Google Cloud untuk platform PreK.Club, serta mengoptimumkan prestasi dan kebolehskalaan pangkalan data NoSQL. Membangunkan aplikasi Angular berprestasi tinggi menggunakan Server-Side Rendering (SSR) untuk mencapai skor SEO dan Core Web Vitals yang cemerlang. Membina aliran pembayaran yang selamat melalui API dan webhook Stripe menggunakan TypeScript. Memperkemas kitaran pembangunan dengan melaksanakan saluran CI/CD automatik menggunakan GitHub Actions dan Azure Pipelines.',
      },
      freelance: {
        role: 'Pembangun Perisian Bebas',
        company: 'Kerja bebas',
        city: 'Miami, Florida',
        description:
          'Menyediakan penyelesaian full-stack tersuai untuk pelbagai pelanggan, dengan tumpuan pada aplikasi web responsif dan pengoptimuman prestasi. Menggunakan TypeScript, Angular dan Node.js untuk membina MVP yang boleh diskalakan serta mengintegrasikan API pihak ketiga untuk menambah fungsi. Mengurus keseluruhan kitaran hayat pembangunan perisian, termasuk reka bentuk UI/UX, pelancaran awan di GCP/AWS dan perundingan teknikal bagi menyelaraskan seni bina perisian dengan matlamat perniagaan.',
      },
      etecsa: {
        role: 'Pelatih Industri, Pembangunan Perisian',
        company: 'ETECSA',
        city: 'Pinar del Río, Cuba',
        description:
          'Membangunkan sistem full-stack untuk mengurus pembaikan talian telefon tetap menggunakan Node.js dan MongoDB, yang memperkemas aliran kerja dalaman dengan ketara dan meningkatkan kecekapan perkhidmatan pelanggan. Membangunkan skrip automasi tersuai untuk mengoptimumkan agihan tenaga kerja, dengan menjana senarai penugasan masa nyata bagi pasukan pembaikan rangkaian di seluruh Pinar del Río. Memberi tumpuan kepada prestasi pangkalan data dan automasi proses bagi memodenkan operasi penyelenggaraan telekomunikasi yang menggunakan sistem lama.',
      },
    },
  },

  projects: {
    introBefore:
      'Daripada laman web yang sedang beroperasi hinggalah projek universiti tempat semuanya bermula. Semuanya, kecuali MyPetLogger, ialah sumber terbuka di ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Laman web',
    appStore: 'App Store',
    source: 'Kod sumber',
    status: { live: 'aktif', wip: 'dalam pembangunan', archived: 'diarkibkan' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'Jurnal kesihatan haiwan peliharaan yang peribadi dan mengutamakan luar talian untuk iOS dan Android, diterbitkan oleh LC&V Systems LLC, tempat saya menjadi pengasas bersama dan ketua pembangun. Satu garis masa bagi setiap haiwan untuk lawatan ke doktor haiwan, vaksinasi, ubat, berat badan, aktiviti berjalan, pemakanan dan dokumen, semuanya disimpan dalam peranti tanpa akaun dan tanpa penjejakan.',
        highlights: [
          'Aplikasi asli: Swift dan SwiftUI pada iOS, Kotlin dan Jetpack Compose pada Android',
          'Reka bentuk yang mengutamakan luar talian: setiap rekod disimpan dalam peranti, tanpa pendaftaran dan tanpa analitik',
          'Merangkumi rekod perubatan, peringatan ubat, carta berat badan, aktiviti berjalan yang dijejak dengan GPS, jadual penjagaan dan dokumen',
          'Dilancarkan di App Store pada April 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Laman ini: laman peribadi yang ringkas dan mengutamakan teks, dalam 33 bahasa. Angular 21 dengan komponen standalone dan signals, dipra-render menjadi HTML statik semasa build dan dihoskan di Netlify.',
        highlights: [
          'Setiap laluan dipra-render, jadi halaman dimuatkan sebagai HTML biasa dan boleh diindeks sepenuhnya oleh enjin carian',
          'Tajuk, penerangan, URL kanonik, pautan hreflang dan data berstruktur bagi setiap halaman; peta laman dijana selepas setiap build',
          'Satu helaian gaya kurang daripada 60 baris, fon sistem sahaja, tanpa skrip pihak ketiga',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Galeri sumber terbuka yang dikendalikan oleh komuniti, mengandungi lebih daripada 240 portfolio pembangun. Sesiapa sahaja boleh menambah laman mereka dengan pull request satu baris; aplikasinya dibina dengan Angular dan server-side rendering untuk kelajuan dan SEO.',
        highlights: [
          'GitHub Actions mengesahkan setiap pull request (format medan, URL https sahaja, pengesanan pendua) dan menjalankan ujian unit',
          'Antara muka yang boleh dicari dan ditapis, dibina daripada komponen Angular standalone',
          'Semua kandungan disimpan dalam satu fail Markdown, jadi seluruh laman berfungsi tanpa pangkalan data',
        ],
      },
      mypetloggerWeb: {
        name: 'Laman Web MyPetLogger',
        description:
          'Laman pemasaran untuk MyPetLogger, aplikasi jurnal haiwan peliharaan yang mengutamakan privasi untuk iOS dan Android. HTML, CSS dan JavaScript tanpa rangka kerja, diterjemahkan ke dalam 15 bahasa oleh penjana laman Python yang dibina sendiri.',
        highlights: [
          'Skrip build Python menjana setiap halaman bagi setiap bahasa, termasuk bahasa Arab yang ditulis dari kanan ke kiri',
          'Metadata Open Graph, peta laman dan robots.txt bagi setiap bahasa untuk SEO antarabangsa',
          'Dilancarkan di Netlify dengan pengepala keselamatan dan ubah hala tersuai',
        ],
      },
      airport: {
        name: 'Sistem Pengurusan Lapangan Terbang',
        description:
          'Aplikasi desktop untuk operasi harian lapangan terbang: menjadualkan penerbangan, menjual tiket, mengurus penumpang dan menyediakan laporan hasil. Dibina dengan C# WinForms di atas .NET dan pangkalan data SQLite.',
        highlights: [
          'Melaksanakan linked list generik (ILista<E>) dari awal sebagai lapisan data dalam memori',
          'Laporan hasil mengikut penerbangan dan julat tarikh, dengan pengesahan borang secara terus',
          'Dikeluarkan dalam versi bernombor dengan log perubahan yang didokumenkan',
        ],
      },
      karnaugh: {
        name: 'Penyelesai Peta Karnaugh',
        description:
          'Alat desktop yang meringkaskan fungsi Boolean: isi peta Karnaugh 2, 3 atau 4 pemboleh ubah dan alat ini akan memberikan ungkapan yang paling ringkas. Java dengan antara muka Swing.',
        highlights: [
          'Algoritma pengumpulan mencari kumpulan sah yang terbesar dahulu (16, 8, 4, kemudian 2 sel) untuk menghasilkan ungkapan yang paling ringkas',
          'Penyelesai berasingan bagi setiap saiz peta di sebalik satu GUI interaktif',
        ],
      },
      statistics: {
        name: 'Kalkulator Pemboleh Ubah Statistik',
        description:
          'Alat baris arahan yang menukar data mentah kepada jadual kekerapan terkumpul dan mengira sukatan kecenderungan memusat (min, median, mod) dan serakan. Projek berkumpulan universiti dalam C++.',
        highlights: [
          'Menyokong pemboleh ubah diskret dan selanjar, dengan kekerapan mutlak, relatif dan longgokan',
          'Jadual kekerapan disimpan dalam doubly linked list yang ditulis sendiri',
        ],
      },
    },
    terms: { Algorithms: 'Algoritma', 'Data structures': 'Struktur data', Statistics: 'Statistik' },
  },

  skills: {
    groups: [
      {
        category: 'Front End',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (Server-Side Rendering)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Mudah Alih',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Aplikasi offline-first'],
      },
      {
        category: 'Back End & Awan',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Seni bina serverless', 'Mikroperkhidmatan', 'API RESTful', 'Integrasi Stripe / webhook'],
      },
      {
        category: 'AI',
        skills: ['Kejuruteraan prompt', 'Pembantu pengekodan AI', 'Integrasi API LLM', 'Output berstruktur dan function calling', 'Ejen AI dan MCP', 'Penilaian LLM', 'Google Vertex AI / Gemini', 'Penyetempatan dengan bantuan AI'],
      },
      {
        category: 'Pangkalan Data & DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Kejuruteraan Perisian',
        skills: ['Pengoptimuman SEO', 'Core Web Vitals', 'Aliran kerja CI/CD', 'Agile / Scrum', 'Ujian unit', 'Penyelesaian masalah'],
      },
    ],
  },

  travel: {
    intro: 'Tempat yang pernah saya lawati. Lahir di Cuba, kini menetap di Melbourne, Florida.',
    summary: (n) =>
      `Setakat ini: ${n.countries} negara, ${n.usStates} daripada 50 negeri di Amerika Syarikat serta DC, ${n.mxStates} daripada 32 negeri di Mexico dan ${n.caProvinces} daripada 13 wilayah dan wilayah persekutuan Kanada.`,
    unitedStates: 'Amerika Syarikat',
    mexico: 'Mexico',
    canada: 'Kanada',
    caribbean: 'Caribbean dan Amerika Tengah',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states
      Texas: 'Texas',
      Florida: 'Florida',
      Georgia: 'Georgia',
      Maryland: 'Maryland',
      Virginia: 'Virginia',
      'West Virginia': 'Virginia Barat',
      Pennsylvania: 'Pennsylvania',
      'North Carolina': 'Carolina Utara',
      'New Jersey': 'New Jersey',
      Delaware: 'Delaware',
      'New York': 'New York',
      Connecticut: 'Connecticut',
      'South Carolina': 'Carolina Selatan',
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
      Washington: 'Washington',
      Idaho: 'Idaho',
      Montana: 'Montana',
      Utah: 'Utah',
      'District of Columbia': 'Washington, D.C.',
      // Canada
      Ontario: 'Ontario',
      // Mexico: states and cities
      'Quintana Roo': 'Quintana Roo',
      'Cancún': 'Cancún',
      Chiapas: 'Chiapas',
      Tapachula: 'Tapachula',
      Oaxaca: 'Oaxaca',
      'Ciudad de México': 'Bandar Raya Mexico',
      'Mexico City': 'Bandar Raya Mexico',
      'Nuevo León': 'Nuevo León',
      Monterrey: 'Monterrey',
      Tamaulipas: 'Tamaulipas',
      Reynosa: 'Reynosa',
    },
  },

  links: {
    intro: 'Sudut-sudut internet yang berbaloi untuk dilawati.',
    items: {
      'https://dimden.dev/': 'Laman peribadi yang menjadi inspirasi bagi versi awal laman ini.',
      'https://neocities.org/': 'Pengehosan percuma untuk web peribadi. Memastikan internet lama terus hidup.',
      'https://32bit.cafe/': 'Komuniti peminat laman web peribadi.',
      'https://angular.dev/': 'Rangka kerja yang digunakan untuk membina laman ini.',
      'https://news.ycombinator.com/': 'Bacaan harian saya untuk berita teknologi.',
    },
  },

  contact: {
    beforeEmail: 'Ada soalan, peluang kerja atau sekadar ingin bertegur sapa? Hantarkan e-mel kepada saya di ',
    afterEmail: '. Saya membaca setiap e-mel.',
    elsewhere: 'Di tempat lain',
    resumeHeading: 'Resume',
    resumeLink: 'Muat turun resume saya (PDF, dalam bahasa Inggeris)',
  },

  notFound: {
    title: 'Halaman tidak ditemui',
    beforeLink: 'Tiada apa-apa di alamat ini. Cuba kembali ke ',
    homeLink: 'laman utama',
    afterLink: '.',
  },
};
