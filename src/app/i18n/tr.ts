import { Content } from './types';

/**
 * Number + third-person possessive suffix ("41'i", "6'sı"), following vowel
 * harmony of how the number is read aloud (its last non-zero part).
 */
const ones = ['', "'i", "'si", "'ü", "'ü", "'i", "'sı", "'si", "'i", "'u"];
const tens = ['', "'u", "'si", "'u", "'ı", "'si", "'ı", "'i", "'i", "'ı"];
const possessive = (n: number) => {
  let suffix: string;
  if (n === 0) suffix = "'ı";
  else if (n % 10) suffix = ones[n % 10];
  else if (n % 100) suffix = tens[(n % 100) / 10];
  else if (n % 1000) suffix = "'ü";
  else suffix = "'i";
  return `${n}${suffix}`;
};

export const tr: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Yazılım Geliştirici',
    descriptions: {
      home: "Victor Vento, Melbourne, Florida'da yaşayan bir yazılım geliştirici. Google Cloud üzerinde Angular, TypeScript ve Node.js ile hızlı uygulamalar geliştiriyor.",
      experience:
        "Victor Vento'nun deneyimi: Google Cloud'da serverless mikroservisler, SSR'lı Angular, Stripe ödemeleri ve CI/CD, WELS Systems Foundation'dan serbest çalışmaya.",
      projects:
        "Victor Vento'nun projeleri: iOS ve Android için native evcil hayvan uygulaması MyPetLogger, SSR'lı Angular uygulamaları, 15 dilli bir site, C#, Java ve C++ araçları.",
      skills:
        "Victor Vento'nun teknolojileri: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, serverless mikroservisler, NoSQL, SQL, Docker ve GitHub Actions.",
      travel: "Victor Vento'nun gittiği tüm yerler: ABD'nin 41 eyaleti ve Washington DC, Meksika, Kanada, Orta Amerika ve Karayipler, ülke ve bölgelere göre sıralı.",
      links: "Victor Vento'nun önerdiği siteler: kişisel web siteleri, topluluklar ve kullanışlı araçlar. İnternetin ziyaret etmeye değer köşeleri.",
      contact: "Melbourne, Florida'da yazılım geliştirici Victor Vento ile iletişime geçin: e-posta, GitHub, LinkedIn ve diğer profiller. PDF özgeçmiş de burada.",
      notFound: "Bu sayfa victorvento.net'te yok. Yazılım geliştirici Victor Vento'nun projeleri ve deneyimiyle ilgili bilgiler için ana sayfaya dönebilirsiniz.",
    },
  },

  nav: {
    home: 'Ana Sayfa',
    experience: 'Deneyim',
    projects: 'Projeler',
    skills: 'Yetenekler',
    travel: 'Seyahat',
    links: 'Bağlantılar',
    contact: 'İletişim',
  },
  navLabel: 'Ana menü',
  languagesLabel: 'Diller',
  moreLanguages: 'Diğer diller',

  home: {
    bio: [
      "Merhaba, ben Victor. Florida'nın Melbourne şehrinde yazılım geliştiriciyim.",
      "WELS Systems Foundation'da PreK.Club'ı geliştiriyorum: Angular ile yazılan frontend'i, arkasında Google Cloud üzerinde çalışan Node.js servislerini ve ikisinin arasındaki Stripe ödemelerini.",
      "Bunun yanında MyPetLogger'ın kurucu ortaklarından biriyim: iPhone ve Android için, her şeyi telefonunuzda saklayan bir evcil hayvan sağlığı uygulaması.",
      "Öncesinde serbest çalıştım, ondan da önce doğduğum ülke Küba'nın telefon şirketi ETECSA'da stajyerdim.",
    ],
    onThisSite: 'Bu sitede',
    siteLinks: {
      experience: 'çalıştığım yerler.',
      projects: 'MyPetLogger ve geliştirdiğim diğer şeyler.',
      skills: "diller, framework'ler ve araçlar.",
      travel: 'gittiğim yerler.',
      links: 'ziyaret etmeye değer siteler.',
      contact: 'e-posta ve profiller.',
    },
    facts: 'Kısaca',
    basedIn: 'Konum',
    location: 'Melbourne, Florida',
    availableFor: 'Çalışma şekli',
    availability: 'Tam zamanlı ve serbest projelere açığım',
    email: 'E-posta',
    resume: 'Özgeçmiş',
    resumeLink: 'PDF, İngilizce',
    code: 'Kod',
  },

  experience: {
    intro: 'En yeniden en eskiye.',
    present: 'Günümüz',
    jobs: {
      wels: {
        role: 'Yazılım Geliştirici',
        company: 'WELS Systems Foundation',
        city: 'Miami, Florida',
        description:
          "PreK.Club platformu için Google Cloud üzerinde serverless mikroservisler tasarlayıp devreye aldım; NoSQL veritabanının performansını ve ölçeklenebilirliğini iyileştirdim. Server-Side Rendering (SSR) kullanan yüksek performanslı Angular uygulamaları geliştirerek SEO metriklerinde ve Core Web Vitals'ta üst düzey sonuçlar elde ettim. TypeScript ile Stripe API ve webhook'lar üzerinden güvenli ödeme akışları oluşturdum. GitHub Actions ve Azure Pipelines ile otomatik CI/CD pipeline'ları kurarak geliştirme süreçlerini hızlandırdım.",
      },
      freelance: {
        role: 'Serbest Yazılım Geliştirici',
        company: 'Serbest çalışma',
        city: 'Miami, Florida',
        description:
          "Farklı sektörlerden müşterilere, responsive web uygulamalarına ve performans optimizasyonuna odaklanan özel full-stack çözümler sundum. TypeScript, Angular ve Node.js ile ölçeklenebilir MVP'ler geliştirdim ve işlevselliği artırmak için üçüncü taraf API'leri entegre ettim. UI/UX tasarımı, GCP/AWS üzerinde bulut dağıtımı ve yazılım mimarisini iş hedefleriyle uyumlu hâle getirmek için teknik danışmanlık dahil olmak üzere yazılım geliştirme yaşam döngüsünün tamamını yönettim.",
      },
      etecsa: {
        role: 'Stajyer Yazılım Geliştirici',
        company: 'ETECSA',
        city: 'Pinar del Río, Küba',
        description:
          "Node.js ve MongoDB ile sabit hat arızalarının onarımını yöneten full-stack bir sistem geliştirdim; bu sistem şirket içi iş akışlarını önemli ölçüde sadeleştirdi ve müşteri hizmetlerinin verimliliğini artırdı. Personel dağılımını iyileştirmek için özel otomasyon betikleri yazdım; bu betikler Pinar del Río genelindeki şebeke onarım ekipleri için gerçek zamanlı görev listeleri oluşturuyordu. Eski telekomünikasyon bakım süreçlerini modernleştirmek amacıyla veritabanı performansına ve süreç otomasyonuna odaklandım.",
      },
    },
  },

  projects: {
    introBefore:
      'Yayındaki web sitelerinden her şeyin başladığı üniversite projelerine kadar. MyPetLogger dışındaki tüm projeler açık kaynak ve ',
    githubLinkText: 'GitHub',
    introAfter: ' üzerinde yayında.',
    website: 'Web sitesi',
    appStore: 'App Store',
    source: 'Kaynak kod',
    status: { live: 'yayında', wip: 'geliştiriliyor', archived: 'arşivlendi' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          "iOS ve Android için gizliliği ön planda tutan, offline-first bir evcil hayvan sağlık günlüğü. Kurucu ortağı ve baş geliştiricisi olduğum LC&V Systems LLC tarafından yayımlanıyor. Her evcil hayvan için veteriner ziyaretleri, aşılar, ilaçlar, kilo, yürüyüşler, beslenme ve belgeleri içeren ayrı bir zaman çizelgesi var; tüm veriler cihazda saklanıyor, hesap ve izleme yok.",
        highlights: [
          "Yerel uygulamalar: iOS'ta Swift ve SwiftUI, Android'de Kotlin ve Jetpack Compose",
          'Offline-first tasarım: tüm kayıtlar cihazda kalır, kayıt olma ve analitik yok',
          'Sağlık kayıtları, ilaç hatırlatıcıları, kilo grafikleri, GPS ile kaydedilen yürüyüşler, bakım takvimleri ve belgeler',
          "Nisan 2026'da App Store'da yayımlandı",
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          "Bu site: 33 dilde, sade ve metin odaklı bir kişisel site. Standalone bileşenler ve signal'larla Angular 21; build sırasında statik HTML olarak önceden render ediliyor ve Netlify üzerinden sunuluyor.",
        highlights: [
          'Her route önceden render edildiği için sayfalar düz HTML olarak yükleniyor ve arama motorlarınca tamamen indekslenebiliyor',
          "Sayfa başına başlık, açıklama, canonical URL, hreflang bağlantıları ve yapılandırılmış veri; sitemap her build'den sonra oluşturuluyor",
          '60 satırın altında tek bir stil dosyası, yalnızca sistem yazı tipleri, üçüncü taraf script yok',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          "240'tan fazla geliştirici portfolyosunu bir araya getiren, topluluk tarafından büyütülen açık kaynak bir galeri. Herkes tek satırlık bir pull request ile kendi sitesini ekleyebiliyor; uygulama, hız ve SEO için server-side rendering kullanan Angular ile yazıldı.",
        highlights: [
          "GitHub Actions her pull request'i doğruluyor (alan formatı, yalnızca https URL'ler, mükerrer kayıt tespiti) ve unit testleri çalıştırıyor",
          'Standalone Angular bileşenleriyle oluşturulmuş, aranabilir ve filtrelenebilir arayüz',
          'İçerik tek bir Markdown dosyasında duruyor; bu yüzden site hiç veritabanı olmadan yayınlanıyor',
        ],
      },
      mypetloggerWeb: {
        name: 'MyPetLogger Web Sitesi',
        description:
          "iOS ve Android için gizlilik odaklı evcil hayvan günlüğü uygulaması MyPetLogger'ın tanıtım sitesi. Framework kullanmadan HTML, CSS ve JavaScript ile yazıldı; özel bir Python site üreticisiyle 15 dile yerelleştirildi.",
        highlights: [
          'Python build betiği, sağdan sola yazılan Arapça da dahil olmak üzere her dil için tüm sayfaları üretiyor',
          "Uluslararası SEO için dile göre Open Graph meta verileri, sitemap ve robots.txt",
          "Özel güvenlik başlıkları ve yönlendirmelerle Netlify'da yayında",
        ],
      },
      airport: {
        name: 'Havalimanı Yönetim Sistemi',
        description:
          'Havalimanının günlük işleyişi için masaüstü uygulaması: uçuş planlama, bilet satışı, yolcu yönetimi ve gelir raporları. .NET üzerinde C# WinForms ve SQLite veritabanıyla geliştirildi.',
        highlights: [
          'Bellek içi veri katmanı olarak generic bir bağlı liste (ILista<E>) sıfırdan yazıldı',
          'Uçuşa ve tarih aralığına göre gelir raporları, form içinde anlık doğrulama',
          'Belgelenmiş bir changelog ile sürüm numaralı olarak yayımlandı',
        ],
      },
      karnaugh: {
        name: 'Karnaugh Haritası Çözücü',
        description:
          'Boole fonksiyonlarını sadeleştiren masaüstü aracı: 2, 3 veya 4 değişkenli bir Karnaugh haritasını doldurursunuz, araç size sadeleştirilmiş ifadeyi verir. Swing arayüzlü Java uygulaması.',
        highlights: [
          'Gruplama algoritması en sade ifadeyi bulmak için önce en büyük geçerli grupları arar (16, 8, 4, ardından 2 hücre)',
          'Her harita boyutu için ayrı bir çözücü, tek bir etkileşimli arayüzün arkasında',
        ],
      },
      statistics: {
        name: 'İstatistiksel Değişken Hesaplayıcı',
        description:
          'Ham verileri gruplanmış frekans tablolarına dönüştüren, merkezi eğilim (ortalama, medyan, mod) ve dağılım ölçülerini hesaplayan bir komut satırı aracı. C++ ile yapılmış bir üniversite ekip projesi.',
        highlights: [
          'Kesikli ve sürekli değişkenlerle çalışır; mutlak, göreli ve birikimli frekansları hesaplar',
          'Frekans tablosu elle yazılmış bir çift yönlü bağlı listede tutulur',
        ],
      },
    },
    terms: { Algorithms: 'Algoritmalar', 'Data structures': 'Veri yapıları', Statistics: 'İstatistik' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (Server-Side Rendering)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Mobil',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Offline-first uygulamalar'],
      },
      {
        category: 'Backend ve Bulut',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Serverless mimari', 'Mikroservisler', "RESTful API'ler", "Stripe entegrasyonu / Webhook'lar"],
      },
      {
        category: 'Yapay zekâ',
        skills: ['Prompt mühendisliği', 'Yapay zekâ kodlama asistanları', 'LLM API entegrasyonu', 'Yapılandırılmış çıktı ve function calling', 'Yapay zekâ ajanları ve MCP', 'LLM değerlendirme', 'Google Vertex AI / Gemini', 'Yapay zekâ destekli yerelleştirme'],
      },
      {
        category: 'Veritabanı ve DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Yazılım Mühendisliği',
        skills: ['Arama motoru optimizasyonu (SEO)', 'Core Web Vitals', 'CI/CD süreçleri', 'Agile / Scrum', 'Birim testleri', 'Problem çözme'],
      },
    ],
  },

  travel: {
    intro: "Gittiğim yerler. Küba'da doğdum, Florida'nın Melbourne şehrinde yaşıyorum.",
    summary: (n) =>
      `Şimdiye kadar: ${n.countries} ülke, ABD'nin 50 eyaletinden ${possessive(n.usStates)} ile Washington DC, Meksika'nın 32 eyaletinden ${possessive(n.mxStates)} ve Kanada'nın 13 eyalet ve bölgesinden ${possessive(n.caProvinces)}.`,
    unitedStates: 'Amerika Birleşik Devletleri',
    mexico: 'Meksika',
    canada: 'Kanada',
    caribbean: 'Karayipler ve Orta Amerika',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states (Turkish Wikipedia names)
      Texas: 'Teksas',
      Florida: 'Florida',
      Georgia: 'Georgia',
      Maryland: 'Maryland',
      Virginia: 'Virginia',
      'West Virginia': 'Batı Virginia',
      Pennsylvania: 'Pensilvanya',
      'North Carolina': 'Kuzey Carolina',
      'New Jersey': 'New Jersey',
      Delaware: 'Delaware',
      'New York': 'New York',
      Connecticut: 'Connecticut',
      'South Carolina': 'Güney Carolina',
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
      California: 'Kaliforniya',
      Oregon: 'Oregon',
      Washington: 'Washington',
      Idaho: 'Idaho',
      Montana: 'Montana',
      Utah: 'Utah',
      'District of Columbia': 'Washington DC',
      // Canada
      Ontario: 'Ontario',
      // Mexico: states and cities
      'Quintana Roo': 'Quintana Roo',
      Cancún: 'Cancún',
      Chiapas: 'Chiapas',
      Tapachula: 'Tapachula',
      Oaxaca: 'Oaxaca',
      'Ciudad de México': 'Meksiko',
      'Mexico City': 'Meksiko',
      'Nuevo León': 'Nuevo León',
      Monterrey: 'Monterrey',
      Tamaulipas: 'Tamaulipas',
      Reynosa: 'Reynosa',
    },
  },

  links: {
    intro: 'İnternetin ziyaret etmeye değer köşeleri.',
    items: {
      'https://dimden.dev/': 'Bu sitenin önceki bir sürümüne ilham veren kişisel site.',
      'https://neocities.org/': 'Kişisel web için ücretsiz hosting. Eski interneti yaşatıyor.',
      'https://32bit.cafe/': 'Kişisel web sitesi meraklılarından oluşan bir topluluk.',
      'https://angular.dev/': 'Bu sitenin yapıldığı framework.',
      'https://news.ycombinator.com/': 'Günlük teknoloji haberi dozum.',
    },
  },

  contact: {
    beforeEmail: 'Bir sorunuz ya da iş teklifiniz mi var, yoksa sadece merhaba mı demek istiyorsunuz? Bana ',
    afterEmail: ' adresinden yazabilirsiniz. Her e-postayı okurum.',
    elsewhere: 'Diğer hesaplarım',
    resumeHeading: 'Özgeçmiş',
    resumeLink: 'Özgeçmişimi indirin (PDF, İngilizce)',
  },

  notFound: {
    title: 'Sayfa bulunamadı',
    beforeLink: 'Bu adreste bir şey yok. ',
    homeLink: 'Ana sayfaya',
    afterLink: ' dönebilirsiniz.',
  },
};
