import { Content } from './types';

export const fi: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Ohjelmistokehittäjä',
    descriptions: {
      home: 'Victor Vento on ohjelmistokehittäjä Melbournessa Floridassa ja tekee nopeita Angular-, TypeScript- ja Node.js-sovelluksia Google Cloudiin. Työkokemus ja projektit.',
      experience:
        'Victor Venton työkokemus: serverless-mikropalvelut Google Cloudissa, Angular ja SSR, Stripe-maksut ja CI/CD, WELS Systems Foundationista freelance-töihin.',
      projects:
        'Victor Venton projektit: lemmikkien terveyssovellus MyPetLogger (iOS, Android), Angular ja SSR, 15-kielinen sivusto ja työpöytätyökaluja C#:lla, Javalla ja C++:lla.',
      skills:
        'Victor Venton osaaminen: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, serverless-mikropalvelut, NoSQL, SQL, Docker ja GitHub Actions.',
      travel: 'Kaikki paikat, joissa Victor Vento on käynyt: 41 Yhdysvaltain osavaltiota ja DC, Meksiko, Kanada, Keski-Amerikka ja Karibia maittain ja alueittain.',
      links: 'Victor Venton suosittelemat sivustot: henkilökohtaisia sivuja, yhteisöjä ja hyödyllisiä työkaluja. Internetin kolkkia, joissa kannattaa käydä.',
      contact: 'Ota yhteyttä Victor Ventoon, ohjelmistokehittäjään Melbournessa Floridassa: sähköposti, GitHub, LinkedIn ja muut profiilit sekä ansioluettelo PDF:nä.',
      notFound: 'Tätä sivua ei ole victorvento.netissä. Siirry Victor Venton etusivulle, josta löydät hänen projektinsa ja työkokemuksensa.',
    },
  },

  nav: {
    home: 'Etusivu',
    experience: 'Työkokemus',
    projects: 'Projektit',
    skills: 'Osaaminen',
    travel: 'Matkat',
    links: 'Linkit',
    contact: 'Yhteystiedot',
  },
  navLabel: 'Päävalikko',
  languagesLabel: 'Kielet',
  moreLanguages: 'Lisää kieliä',

  home: {
    bio: [
      'Olen Victor, ohjelmistokehittäjä Melbournessa Floridassa.',
      'WELS Systems Foundationissa teen PreK.Clubia: Angular-frontendiä, sen taustalla Google Cloudissa pyöriviä Node.js-palveluita ja niiden välissä Stripe-maksuja.',
      'Sivussa olen yksi MyPetLoggerin perustajista. Se on iPhonelle ja Androidille tehty lemmikkien terveyssovellus, joka pitää kaiken puhelimessasi.',
      'Sitä ennen tein freelance-töitä ja vielä sitä ennen olin harjoittelijana ETECSAssa, puhelinyhtiössä Kuubassa, jossa olen syntynyt.',
    ],
    onThisSite: 'Tällä sivustolla',
    siteLinks: {
      experience: 'missä olen ollut töissä.',
      projects: 'MyPetLogger ja muuta, mitä olen tehnyt.',
      skills: 'kielet, sovelluskehykset ja työkalut.',
      travel: 'paikat, joissa olen käynyt.',
      links: 'sivustoja, joilla kannattaa käydä.',
      contact: 'sähköposti ja profiilit.',
    },
    facts: 'Perustiedot',
    basedIn: 'Asuinpaikka',
    location: 'Melbourne, Florida',
    availableFor: 'Käytettävissä',
    availability: 'Kokoaikaisiin ja freelance-tehtäviin',
    email: 'Sähköposti',
    resume: 'Ansioluettelo',
    resumeLink: 'PDF, englanniksi',
    code: 'Koodi',
  },

  experience: {
    intro: 'Uusin ensin.',
    present: 'nyt',
    jobs: {
      wels: {
        role: 'Ohjelmistokehittäjä',
        company: 'WELS Systems Foundation',
        city: 'Miami, Florida',
        description:
          'Suunnittelin ja otin käyttöön serverless-mikropalveluita Google Cloudissa PreK.Club-alustalle sekä optimoin NoSQL-tietokannan suorituskykyä ja skaalautuvuutta. Kehitin suorituskykyisiä Angular-sovelluksia palvelinpuolen renderöinnillä (SSR) ja saavutin erinomaiset tulokset SEO-mittareissa ja Core Web Vitals -arvoissa. Toteutin turvalliset maksuprosessit Stripe API:n ja webhookien avulla TypeScriptillä. Tehostin kehitysprosessia automatisoiduilla CI/CD-putkilla GitHub Actionsissa ja Azure Pipelinesissa.',
      },
      freelance: {
        role: 'Freelance-ohjelmistokehittäjä',
        company: 'Freelance',
        city: 'Miami, Florida',
        description:
          'Toteutin räätälöityjä full stack -ratkaisuja eri asiakkaille keskittyen responsiivisiin verkkosovelluksiin ja suorituskyvyn optimointiin. Rakensin skaalautuvia MVP-tuotteita TypeScriptillä, Angularilla ja Node.js:llä ja integroin kolmansien osapuolten rajapintoja lisätoimintoja varten. Vastasin koko ohjelmistokehityksen elinkaaresta UI/UX-suunnittelusta pilvijulkaisuun GCP:ssä ja AWS:ssä sekä teknisestä konsultoinnista, jolla ohjelmistoarkkitehtuuri sovitettiin liiketoiminnan tavoitteisiin.',
      },
      etecsa: {
        role: 'Ohjelmistokehittäjäharjoittelija',
        company: 'ETECSA',
        city: 'Pinar del Río, Kuuba',
        description:
          'Kehitin Node.js:llä ja MongoDB:llä full stack -järjestelmän lankapuhelinlinjojen korjausten hallintaan. Järjestelmä sujuvoitti merkittävästi sisäisiä työnkulkuja ja tehosti asiakaspalvelua. Tein omia automaatioskriptejä henkilöstön kohdentamiseen; ne tuottivat reaaliaikaisia työlistoja verkon korjausryhmille koko Pinar del Ríon alueella. Keskityin tietokannan suorituskykyyn ja prosessien automatisointiin vanhentuneiden tietoliikenteen ylläpitotoimintojen nykyaikaistamiseksi.',
      },
    },
  },

  projects: {
    introBefore:
      'Tuotannossa olevista verkkosivustoista yliopistoprojekteihin, joista kaikki alkoi. Kaikki paitsi MyPetLogger on avointa lähdekoodia ',
    githubLinkText: 'GitHubissa',
    introAfter: '.',
    website: 'Sivusto',
    appStore: 'App Store',
    source: 'Lähdekoodi',
    status: { live: 'käytössä', wip: 'työn alla', archived: 'arkistoitu' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'Yksityinen, offline-first-periaatteella toimiva lemmikkien terveyspäiväkirja iOS:lle ja Androidille. Sen julkaisee LC&V Systems LLC, jonka toinen perustaja ja pääkehittäjä olen. Jokaisella lemmikillä on oma aikajana eläinlääkärikäynneille, rokotuksille, lääkkeille, painolle, lenkeille, ruokinnalle ja asiakirjoille. Kaikki tallentuu laitteelle, ilman käyttäjätilejä ja ilman seurantaa.',
        highlights: [
          'Natiivisovellukset: Swift ja SwiftUI iOS:llä, Kotlin ja Jetpack Compose Androidilla',
          'Offline-first: jokainen merkintä pysyy laitteella, ei rekisteröitymistä eikä analytiikkaa',
          'Terveystiedot, lääkemuistutukset, painokäyrät, GPS:llä tallennetut lenkit, hoitoaikataulut ja asiakirjat',
          'Julkaistu App Storessa huhtikuussa 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Tämä sivusto: yksinkertainen, tekstikeskeinen henkilökohtainen sivusto 33 kielellä. Angular 21, standalone-komponentit ja signaalit. Sivut esirenderöidään staattiseksi HTML:ksi buildin aikana ja julkaistaan Netlifyssä.',
        highlights: [
          'Jokainen reitti on esirenderöity, joten sivut latautuvat pelkkänä HTML:nä ja hakukoneet voivat indeksoida ne kokonaan',
          'Sivukohtaiset otsikot, kuvaukset, kanoniset URL-osoitteet, hreflang-linkit ja rakenteinen data; sivukartta luodaan jokaisen buildin jälkeen',
          'Yksi alle 60-rivinen tyylitiedosto, vain järjestelmäfontit, ei kolmansien osapuolten skriptejä',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Avoimen lähdekoodin yhteisövetoinen galleria, jossa on yli 240 kehittäjien portfoliota. Kuka tahansa voi lisätä oman sivustonsa yhden rivin pull requestilla. Sovellus on tehty Angularilla, ja palvelinpuolen renderöinti tuo nopeutta ja parantaa hakukonenäkyvyyttä.',
        highlights: [
          'GitHub Actions tarkistaa jokaisen pull requestin (kenttien muoto, vain https-osoitteet, kaksoiskappaleiden tunnistus) ja ajaa yksikkötestit',
          'Haettava ja suodatettava käyttöliittymä, joka on rakennettu standalone-Angular-komponenteista',
          'Sisältö on yhdessä Markdown-tiedostossa, joten koko sivusto toimii ilman tietokantaa',
        ],
      },
      mypetloggerWeb: {
        name: 'MyPetLoggerin verkkosivusto',
        description:
          'Markkinointisivusto MyPetLoggerille, yksityisyyttä korostavalle lemmikkipäiväkirjasovellukselle iOS:lle ja Androidille. Tehty HTML:llä, CSS:llä ja JavaScriptillä ilman sovelluskehystä ja lokalisoitu 15 kielelle omalla Python-sivugeneraattorilla.',
        highlights: [
          'Python-buildiskripti tuottaa jokaisen sivun jokaiselle kielelle, myös oikealta vasemmalle kirjoitettavalle arabialle',
          'Kielikohtaiset Open Graph -metatiedot, sivukartta ja robots.txt kansainvälistä hakukoneoptimointia varten',
          'Julkaistu Netlifyssä omilla tietoturvaotsakkeilla ja uudelleenohjauksilla',
        ],
      },
      airport: {
        name: 'Lentokentän hallintajärjestelmä',
        description:
          'Työpöytäsovellus lentokentän päivittäiseen toimintaan: lentojen aikataulutus, lippujen myynti, matkustajien hallinta ja tuloraportit. Toteutettu C#:lla ja WinFormsilla .NETin päälle, tietokantana SQLite.',
        highlights: [
          'Geneerinen linkitetty lista (ILista<E>) toteutettu alusta asti itse muistinvaraiseksi tietokerrokseksi',
          'Tuloraportit lennoittain ja aikaväleittäin, lomakkeissa suora syötteiden tarkistus',
          'Julkaistu versioituina julkaisuina, joilla on dokumentoitu muutosloki',
        ],
      },
      karnaugh: {
        name: "Karnaugh'n kartan ratkaisija",
        description:
          "Työpöytätyökalu Boolen funktioiden sieventämiseen: täytä 2, 3 tai 4 muuttujan Karnaugh'n kartta, niin saat sievennetyn lausekkeen. Java ja Swing-käyttöliittymä.",
        highlights: [
          'Ryhmittelyalgoritmi etsii ensin suurimmat sallitut ryhmät (16, 8, 4 ja sitten 2 solua), jotta lausekkeesta tulee mahdollisimman yksinkertainen',
          'Oma ratkaisija kullekin karttakoolle yhden interaktiivisen käyttöliittymän takana',
        ],
      },
      statistics: {
        name: 'Tilastollisten muuttujien laskin',
        description:
          'Komentorivityökalu, joka muuntaa raakadatan luokitelluiksi frekvenssitaulukoiksi ja laskee keskiluvut (keskiarvo, mediaani, moodi) sekä hajontaluvut. Yliopiston C++-ryhmätyö.',
        highlights: [
          'Käsittelee diskreettejä ja jatkuvia muuttujia: absoluuttiset, suhteelliset ja kumulatiiviset frekvenssit',
          'Frekvenssitaulukko on tallennettu itse kirjoitettuun kahteen suuntaan linkitettyyn listaan',
        ],
      },
    },
    terms: { Algorithms: 'Algoritmit', 'Data structures': 'Tietorakenteet', Statistics: 'Tilastotiede' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (palvelinpuolen renderöinti)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Mobiili',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Offline-first-sovellukset'],
      },
      {
        category: 'Backend ja pilvi',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Serverless-arkkitehtuuri', 'Mikropalvelut', 'REST-rajapinnat', 'Stripe-integraatio / webhookit'],
      },
      {
        category: 'Tekoäly',
        skills: ['Kehotesuunnittelu (prompt engineering)', 'Tekoälyavusteiset koodaustyökalut', 'LLM-rajapintojen integrointi', 'Rakenteinen tuloste ja function calling', 'Tekoälyagentit ja MCP', 'LLM-arviointi', 'Google Vertex AI / Gemini', 'Tekoälyavusteinen lokalisointi'],
      },
      {
        category: 'Tietokannat ja DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Ohjelmistotuotanto',
        skills: ['Hakukoneoptimointi (SEO)', 'Core Web Vitals', 'CI/CD-työnkulut', 'Ketterä kehitys / Scrum', 'Yksikkötestaus', 'Ongelmanratkaisu'],
      },
    ],
  },

  travel: {
    intro: 'Paikat, joissa olen käynyt. Synnyin Kuubassa ja asun Melbournessa Floridassa.',
    summary: (n) =>
      `Tähän mennessä: ${n.countries} ${n.countries === 1 ? 'maa' : 'maata'}, ${n.usStates} Yhdysvaltain 50 osavaltiosta sekä DC, ${n.mxStates} Meksikon 32 osavaltiosta ja ${n.caProvinces} Kanadan 13 provinssista ja territoriosta.`,
    unitedStates: 'Yhdysvallat',
    mexico: 'Meksiko',
    canada: 'Kanada',
    caribbean: 'Karibia ja Keski-Amerikka',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states (Finnish Wikipedia names)
      Texas: 'Texas',
      Florida: 'Florida',
      Georgia: 'Georgia',
      Maryland: 'Maryland',
      Virginia: 'Virginia',
      'West Virginia': 'Länsi-Virginia',
      Pennsylvania: 'Pennsylvania',
      'North Carolina': 'Pohjois-Carolina',
      'New Jersey': 'New Jersey',
      Delaware: 'Delaware',
      'New York': 'New York',
      Connecticut: 'Connecticut',
      'South Carolina': 'Etelä-Carolina',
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
      California: 'Kalifornia',
      Oregon: 'Oregon',
      Washington: 'Washington',
      Idaho: 'Idaho',
      Montana: 'Montana',
      Utah: 'Utah',
      'District of Columbia': 'Columbian piirikunta',
      // Canada
      Ontario: 'Ontario',
      // Mexico: states and cities
      'Quintana Roo': 'Quintana Roo',
      Cancún: 'Cancún',
      Chiapas: 'Chiapas',
      Tapachula: 'Tapachula',
      Oaxaca: 'Oaxaca',
      'Ciudad de México': 'Méxicon kaupunki',
      'Mexico City': 'Méxicon kaupunki',
      'Nuevo León': 'Nuevo León',
      Monterrey: 'Monterrey',
      Tamaulipas: 'Tamaulipas',
      Reynosa: 'Reynosa',
    },
  },

  links: {
    intro: 'Internetin kolkkia, joissa kannattaa käydä.',
    items: {
      'https://dimden.dev/': 'Henkilökohtainen sivusto, josta sain idean tämän sivuston aiempaan versioon.',
      'https://neocities.org/': 'Ilmaista hostingia henkilökohtaisille sivuille. Pitää vanhan internetin hengissä.',
      'https://32bit.cafe/': 'Henkilökohtaisten verkkosivujen harrastajien yhteisö.',
      'https://angular.dev/': 'Sovelluskehys, jolla tämä sivusto on tehty.',
      'https://news.ycombinator.com/': 'Päivittäinen annokseni teknologiauutisia.',
    },
  },

  contact: {
    beforeEmail: 'Onko sinulla kysyttävää tai ehdotus, vai haluatko vain sanoa moi? Lähetä sähköpostia osoitteeseen ',
    afterEmail: '. Luen jokaisen viestin.',
    elsewhere: 'Muualla',
    resumeHeading: 'Ansioluettelo',
    resumeLink: 'Lataa ansioluetteloni (PDF, englanniksi)',
  },

  notFound: {
    title: 'Sivua ei löytynyt',
    beforeLink: 'Tässä osoitteessa ei ole mitään. Siirry ',
    homeLink: 'etusivulle',
    afterLink: '.',
  },
};
