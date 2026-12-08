import { Content } from './types';

export const id: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Pengembang Perangkat Lunak',
    descriptions: {
      home: 'Victor Vento, pengembang perangkat lunak di Melbourne, Florida, membangun aplikasi Angular, TypeScript, dan Node.js di Google Cloud. Pengalaman dan proyek.',
      experience:
        'Pengalaman Victor Vento: microservice serverless di Google Cloud, Angular SSR, pembayaran Stripe, dan CI/CD di WELS Systems Foundation serta sebagai freelancer.',
      projects:
        'Proyek Victor Vento: MyPetLogger, aplikasi native kesehatan hewan peliharaan untuk iOS dan Android; web Angular SSR; situs 15 bahasa; aplikasi C#, Java, C++.',
      skills:
        'Keahlian teknis Victor Vento: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, microservice serverless, NoSQL, SQL, Docker, dan GitHub Actions.',
      travel:
        'Semua tempat yang pernah dikunjungi Victor Vento: 41 negara bagian AS ditambah DC, Meksiko, Kanada, Amerika Tengah, dan Karibia.',
      links:
        'Situs web yang direkomendasikan Victor Vento: situs pribadi, komunitas, dan alat dari web independen yang layak dikunjungi.',
      contact:
        'Hubungi Victor Vento, pengembang perangkat lunak di Melbourne, Florida, lewat email, GitHub, LinkedIn, dan profil lainnya. Setiap email pasti dibaca.',
      notFound:
        'Halaman ini tidak ada di victorvento.net, situs pribadi Victor Vento. Pengalaman, proyek, dan kontaknya ada di beranda.',
    },
  },

  nav: {
    home: 'Beranda',
    experience: 'Pengalaman',
    projects: 'Proyek',
    skills: 'Keahlian',
    travel: 'Perjalanan',
    links: 'Tautan',
    contact: 'Kontak',
  },
  navLabel: 'Utama',
  languagesLabel: 'Bahasa',
  moreLanguages: 'Bahasa lainnya',

  home: {
    bio: [
      'Saya Victor, pengembang perangkat lunak di Melbourne, Florida.',
      'Di WELS Systems Foundation, saya membangun PreK.Club: frontend Angular-nya, layanan Node.js di baliknya yang berjalan di Google Cloud, dan pembayaran Stripe yang menghubungkan keduanya.',
      'Di luar itu, saya ikut mendirikan MyPetLogger, aplikasi kesehatan hewan peliharaan untuk iPhone dan Android yang menyimpan semua data di ponsel Anda sendiri.',
      'Sebelumnya saya bekerja sebagai freelancer, dan sebelum itu saya magang di ETECSA, perusahaan telepon Kuba, negara tempat saya lahir.',
    ],
    onThisSite: 'Di situs ini',
    siteLinks: {
      experience: 'tempat saya pernah bekerja.',
      projects: 'MyPetLogger dan hal lain yang pernah saya buat.',
      skills: 'bahasa pemrograman, framework, dan alat.',
      travel: 'tempat yang pernah saya kunjungi.',
      links: 'situs yang layak dikunjungi.',
      contact: 'email dan profil.',
    },
    facts: 'Sekilas',
    basedIn: 'Domisili',
    location: 'Melbourne, Florida',
    availableFor: 'Terbuka untuk',
    availability: 'Pekerjaan penuh waktu dan proyek freelance',
    email: 'Email',
    resume: 'CV',
    resumeLink: 'PDF, dalam bahasa Inggris',
    code: 'Kode',
  },

  experience: {
    intro: 'Dari yang terbaru.',
    present: 'sekarang',
    jobs: {
      wels: {
        role: 'Pengembang Perangkat Lunak',
        company: 'WELS Systems Foundation',
        city: 'Miami, Florida',
        description:
          'Merancang dan men-deploy microservice serverless di Google Cloud untuk platform PreK.Club, serta mengoptimalkan performa dan skalabilitas basis data NoSQL. Mengembangkan aplikasi Angular berperforma tinggi dengan Server-Side Rendering (SSR) untuk mencapai skor SEO dan Core Web Vitals yang sangat baik. Membangun alur pembayaran yang aman melalui API dan webhook Stripe menggunakan TypeScript. Mempercepat siklus pengembangan dengan menerapkan pipeline CI/CD otomatis di GitHub Actions dan Azure Pipelines.',
      },
      freelance: {
        role: 'Pengembang Perangkat Lunak Freelance',
        company: 'Freelance',
        city: 'Miami, Florida',
        description:
          'Menghadirkan solusi full-stack khusus untuk beragam klien, dengan fokus pada aplikasi web responsif dan optimasi performa. Menggunakan TypeScript, Angular, dan Node.js untuk membangun MVP yang skalabel serta mengintegrasikan API pihak ketiga untuk memperluas fungsionalitas. Mengelola seluruh siklus pengembangan perangkat lunak, termasuk desain UI/UX, deployment cloud di GCP/AWS, dan konsultasi teknis untuk menyelaraskan arsitektur perangkat lunak dengan tujuan bisnis.',
      },
      etecsa: {
        role: 'Pengembang Perangkat Lunak (Magang)',
        company: 'ETECSA',
        city: 'Pinar del Río, Kuba',
        description:
          'Membangun sistem full-stack untuk mengelola perbaikan telepon rumah menggunakan Node.js dan MongoDB, yang secara signifikan menyederhanakan alur kerja internal dan meningkatkan efisiensi layanan pelanggan. Mengembangkan skrip otomatisasi untuk mengoptimalkan alokasi tenaga kerja, yang menghasilkan daftar penugasan secara real-time bagi tim perbaikan jaringan di seluruh Pinar del Río. Berfokus pada performa basis data dan otomatisasi proses untuk memodernisasi operasi pemeliharaan telekomunikasi yang masih menggunakan sistem lama.',
      },
    },
  },

  projects: {
    introBefore:
      'Dari situs web produksi hingga proyek kuliah tempat semuanya bermula. Semuanya, kecuali MyPetLogger, open source di ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Situs web',
    appStore: 'App Store',
    source: 'Kode sumber',
    status: { live: 'aktif', wip: 'dalam pengerjaan', archived: 'diarsipkan' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'Jurnal kesehatan hewan peliharaan yang privat dan offline-first untuk iOS dan Android, diterbitkan oleh LC&V Systems LLC, tempat saya menjadi salah satu pendiri dan lead developer. Satu linimasa untuk setiap hewan: kunjungan ke dokter hewan, vaksinasi, obat, berat badan, jalan-jalan, makanan, dan dokumen, semuanya tersimpan di perangkat tanpa akun dan tanpa pelacakan.',
        highlights: [
          'Aplikasi native: Swift dan SwiftUI di iOS, Kotlin dan Jetpack Compose di Android',
          'Desain offline-first: setiap catatan tersimpan di perangkat, tanpa pendaftaran dan tanpa analitik',
          'Mencakup rekam medis, pengingat obat, grafik berat badan, jalan-jalan yang dilacak dengan GPS, jadwal perawatan, dan dokumen',
          'Dirilis di App Store pada April 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Situs ini: situs pribadi sederhana yang mengutamakan teks, dalam 33 bahasa. Angular 21 dengan standalone component dan signal, di-prerender menjadi HTML statis saat build, dan di-host di Netlify.',
        highlights: [
          'Setiap rute di-prerender, sehingga halaman dimuat sebagai HTML biasa dan dapat diindeks sepenuhnya oleh mesin pencari',
          'Judul, deskripsi, URL kanonis, tautan hreflang, dan structured data untuk setiap halaman; sitemap dibuat setelah setiap build',
          'Satu stylesheet kurang dari 60 baris, hanya font sistem, tanpa skrip pihak ketiga',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Galeri open source berbasis komunitas yang berisi lebih dari 240 portofolio developer. Siapa pun bisa menambahkan situsnya lewat pull request satu baris; aplikasinya dibuat dengan Angular dan server-side rendering demi kecepatan dan SEO.',
        highlights: [
          'GitHub Actions memvalidasi setiap pull request (format kolom, URL khusus https, deteksi duplikat) dan menjalankan unit test',
          'Antarmuka dengan pencarian dan filter, dibangun dari standalone component Angular',
          'Seluruh konten ada dalam satu file Markdown, sehingga situs ini berjalan tanpa basis data',
        ],
      },
      mypetloggerWeb: {
        name: 'Situs Web MyPetLogger',
        description:
          'Situs pemasaran untuk MyPetLogger, aplikasi jurnal hewan peliharaan yang mengutamakan privasi untuk iOS dan Android. HTML, CSS, dan JavaScript tanpa framework, dilokalkan ke 15 bahasa dengan generator situs buatan sendiri berbasis Python.',
        highlights: [
          'Skrip build Python menghasilkan setiap halaman untuk tiap bahasa, termasuk bahasa Arab yang ditulis dari kanan ke kiri',
          'Metadata Open Graph, sitemap, dan robots.txt per bahasa untuk SEO internasional',
          'Di-deploy ke Netlify dengan header keamanan dan pengalihan khusus',
        ],
      },
      airport: {
        name: 'Sistem Manajemen Bandara',
        description:
          'Aplikasi desktop untuk operasional bandara sehari-hari: menjadwalkan penerbangan, menjual tiket, mengelola penumpang, dan membuat laporan pendapatan. Dibuat dengan C# WinForms di .NET dan basis data SQLite.',
        highlights: [
          'Mengimplementasikan linked list generik (ILista<E>) dari nol sebagai lapisan data di memori',
          'Laporan pendapatan per penerbangan dan per rentang tanggal, dengan validasi formulir langsung',
          'Dirilis dalam versi bernomor dengan changelog yang terdokumentasi',
        ],
      },
      karnaugh: {
        name: 'Penyelesai Peta Karnaugh',
        description:
          'Alat desktop untuk menyederhanakan fungsi Boolean: isi peta Karnaugh 2, 3, atau 4 variabel, lalu alat ini menghasilkan ekspresi yang paling sederhana. Java dengan antarmuka Swing.',
        highlights: [
          'Algoritma pengelompokan mencari kelompok valid terbesar lebih dulu (16, 8, 4, lalu 2 sel) untuk menghasilkan ekspresi paling sederhana',
          'Penyelesai terpisah untuk setiap ukuran peta di balik satu GUI interaktif',
        ],
      },
      statistics: {
        name: 'Kalkulator Variabel Statistik',
        description:
          'Alat baris perintah yang mengubah data mentah menjadi tabel distribusi frekuensi berkelompok dan menghitung ukuran pemusatan (rata-rata, median, modus) serta ukuran penyebaran. Proyek kelompok kuliah dalam C++.',
        highlights: [
          'Mendukung variabel diskrit dan kontinu, dengan frekuensi absolut, relatif, dan kumulatif',
          'Tabel frekuensi disimpan dalam doubly linked list yang ditulis sendiri',
        ],
      },
    },
    terms: { Algorithms: 'Algoritma', 'Data structures': 'Struktur data', Statistics: 'Statistika' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (Server-Side Rendering)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Mobile',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Aplikasi offline-first'],
      },
      {
        category: 'Backend & Cloud',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Arsitektur serverless', 'Microservice', 'RESTful API', 'Integrasi Stripe / webhook'],
      },
      {
        category: 'AI',
        skills: ['Prompt engineering', 'Asisten coding AI', 'Integrasi API LLM', 'Output terstruktur dan function calling', 'Agen AI dan MCP', 'Evaluasi LLM', 'Google Vertex AI / Gemini', 'Lokalisasi berbantuan AI'],
      },
      {
        category: 'Basis Data & DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Rekayasa Perangkat Lunak',
        skills: ['Optimasi SEO', 'Core Web Vitals', 'Alur kerja CI/CD', 'Agile / Scrum', 'Unit testing', 'Pemecahan masalah'],
      },
    ],
  },

  travel: {
    intro: 'Tempat yang pernah saya kunjungi. Lahir di Kuba, tinggal di Melbourne, Florida.',
    summary: (n) =>
      `Sejauh ini: ${n.countries} negara, ${n.usStates} dari 50 negara bagian AS ditambah DC, ${n.mxStates} dari 32 negara bagian Meksiko, dan ${n.caProvinces} dari 13 provinsi dan teritori Kanada.`,
    unitedStates: 'Amerika Serikat',
    mexico: 'Meksiko',
    canada: 'Kanada',
    caribbean: 'Karibia dan Amerika Tengah',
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
      'Ciudad de México': 'Kota Meksiko',
      'Mexico City': 'Kota Meksiko',
      'Nuevo León': 'Nuevo León',
      Monterrey: 'Monterrey',
      Tamaulipas: 'Tamaulipas',
      Reynosa: 'Reynosa',
    },
  },

  links: {
    intro: 'Sudut-sudut internet yang layak dikunjungi.',
    items: {
      'https://dimden.dev/': 'Situs pribadi yang menginspirasi versi lama situs ini.',
      'https://neocities.org/': 'Hosting gratis untuk web pribadi. Menjaga internet lama tetap hidup.',
      'https://32bit.cafe/': 'Komunitas para penggemar situs web pribadi.',
      'https://angular.dev/': 'Framework yang dipakai untuk membangun situs ini.',
      'https://news.ycombinator.com/': 'Bacaan harian saya untuk berita teknologi.',
    },
  },

  contact: {
    beforeEmail: 'Punya pertanyaan, tawaran kerja, atau sekadar ingin menyapa? Kirim email ke ',
    afterEmail: '. Saya membaca setiap email yang masuk.',
    elsewhere: 'Di tempat lain',
    resumeHeading: 'CV',
    resumeLink: 'Unduh CV saya (PDF, dalam bahasa Inggris)',
  },

  notFound: {
    title: 'Halaman tidak ditemukan',
    beforeLink: 'Tidak ada apa pun di alamat ini. Coba kembali ke ',
    homeLink: 'beranda',
    afterLink: '.',
  },
};
