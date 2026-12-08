import { Content } from './types';

export const pt: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Desenvolvedor de software',
    descriptions: {
      home: 'Victor Vento é desenvolvedor de software em Melbourne, na Flórida. Cria apps rápidos com Angular, TypeScript e Node.js no Google Cloud. Experiência e projetos.',
      experience:
        'Experiência de Victor Vento: microsserviços serverless no Google Cloud, Angular com SSR, pagamentos Stripe e CI/CD, da WELS Systems Foundation ao freelance.',
      projects:
        'Projetos de Victor Vento: MyPetLogger, app nativo de saúde para pets (iOS e Android); apps Angular com SSR; um site em 15 idiomas e programas em C#, Java e C++.',
      skills:
        'Tecnologias de Victor Vento: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, microsserviços serverless, NoSQL, SQL, Docker e GitHub Actions.',
      travel:
        'Todos os lugares por onde Victor Vento já passou: 41 estados dos EUA mais DC, México, Canadá, América Central e Caribe, organizados por país e por estado.',
      links:
        'Sites que Victor Vento recomenda: páginas pessoais, comunidades e ferramentas da web independente. Cantos da internet que valem a visita.',
      contact:
        'Fale com Victor Vento, desenvolvedor de software em Melbourne, na Flórida: e-mail, GitHub, LinkedIn e outros perfis. Currículo em PDF para baixar.',
      notFound:
        'Esta página não existe em victorvento.net, o site pessoal de Victor Vento. Na página inicial estão sua experiência, seus projetos e seus contatos.',
    },
  },

  nav: {
    home: 'Início',
    experience: 'Experiência',
    projects: 'Projetos',
    skills: 'Habilidades',
    travel: 'Viagens',
    links: 'Links',
    contact: 'Contato',
  },
  navLabel: 'Principal',
  languagesLabel: 'Idiomas',
  moreLanguages: 'Mais idiomas',

  home: {
    bio: [
      'Sou o Victor, desenvolvedor de software em Melbourne, na Flórida.',
      'Na WELS Systems Foundation, desenvolvo o PreK.Club: o front-end em Angular, os serviços em Node.js no Google Cloud que dão suporte a ele e os pagamentos com Stripe que ligam uma coisa à outra.',
      'Paralelamente, cofundei o MyPetLogger, um app de saúde para pets, para iPhone e Android, que guarda tudo no seu celular.',
      'Antes disso, trabalhei como freelancer e, antes ainda, fiz estágio na ETECSA, a companhia telefônica de Cuba, onde nasci.',
    ],
    onThisSite: 'Neste site',
    siteLinks: {
      experience: 'onde já trabalhei.',
      projects: 'o MyPetLogger e outras coisas que criei.',
      skills: 'linguagens, frameworks e ferramentas.',
      travel: 'lugares onde já estive.',
      links: 'sites que valem a visita.',
      contact: 'e-mail e perfis.',
    },
    facts: 'Em resumo',
    basedIn: 'Moro em',
    location: 'Melbourne, Flórida',
    availableFor: 'Disponível para',
    availability: 'Vagas em tempo integral e trabalhos como freelancer',
    email: 'E-mail',
    resume: 'Currículo',
    resumeLink: 'PDF, em inglês',
    code: 'Código',
  },

  experience: {
    intro: 'Do mais recente ao mais antigo.',
    present: 'atual',
    jobs: {
      wels: {
        role: 'Desenvolvedor de software',
        company: 'WELS Systems Foundation',
        city: 'Miami, Flórida',
        description:
          'Projetei e implantei microsserviços serverless no Google Cloud para a plataforma PreK.Club, otimizando o desempenho e a escalabilidade do banco de dados NoSQL. Desenvolvi aplicações Angular de alto desempenho com renderização no lado do servidor (SSR), alcançando excelentes métricas de SEO e de Core Web Vitals. Implementei fluxos de pagamento seguros com a API e os webhooks do Stripe em TypeScript. Agilizei o ciclo de desenvolvimento com pipelines de CI/CD automatizados no GitHub Actions e no Azure Pipelines.',
      },
      freelance: {
        role: 'Desenvolvedor de software freelancer',
        company: 'Freelance',
        city: 'Miami, Flórida',
        description:
          'Entreguei soluções full-stack sob medida para clientes de diversos segmentos, com foco em aplicações web responsivas e otimização de desempenho. Usei TypeScript, Angular e Node.js para construir MVPs escaláveis e integrei APIs de terceiros para ampliar suas funcionalidades. Conduzi todo o ciclo de desenvolvimento de software, incluindo design de UI/UX, implantação em nuvem no GCP/AWS e consultoria técnica para alinhar a arquitetura do software aos objetivos do negócio.',
      },
      etecsa: {
        role: 'Estagiário de desenvolvimento de software',
        company: 'ETECSA',
        city: 'Pinar del Río, Cuba',
        description:
          'Desenvolvi um sistema full-stack de gestão de reparos de telefonia fixa com Node.js e MongoDB, que simplificou bastante os fluxos de trabalho internos e tornou o atendimento ao cliente mais eficiente. Criei scripts de automação para otimizar a alocação das equipes, gerando em tempo real as listas de despacho das equipes de reparo de rede em toda a província de Pinar del Río. Trabalhei com foco no desempenho do banco de dados e na automação de processos para modernizar operações legadas de manutenção de telecomunicações.',
      },
    },
  },

  projects: {
    introBefore:
      'De sites em produção aos projetos da faculdade onde tudo começou. Tudo, exceto o MyPetLogger, é open source e está no ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Site',
    appStore: 'App Store',
    source: 'Código-fonte',
    status: { live: 'no ar', wip: 'em andamento', archived: 'arquivado' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'Um diário de saúde para pets privado e offline-first para iOS e Android, publicado pela LC&V Systems LLC, da qual sou cofundador e desenvolvedor principal. Uma linha do tempo por pet para consultas no veterinário, vacinas, medicamentos, peso, passeios, alimentação e documentos, tudo armazenado no aparelho, sem contas e sem rastreamento.',
        highlights: [
          'Apps nativos: Swift e SwiftUI no iOS, Kotlin e Jetpack Compose no Android',
          'Arquitetura offline-first: todos os registros ficam no aparelho, sem cadastro e sem analytics',
          'Inclui histórico médico, lembretes de medicamentos, gráficos de peso, passeios com rastreamento por GPS, rotinas de cuidados e documentos',
          'Lançado na App Store em abril de 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Este site: um site pessoal simples, centrado no texto, em 33 idiomas. Angular 21 com componentes standalone e signals, pré-renderizado em HTML estático no build e hospedado na Netlify.',
        highlights: [
          'Todas as rotas são pré-renderizadas, então as páginas carregam como HTML puro e podem ser totalmente indexadas pelos buscadores',
          'Títulos, descrições, URLs canônicas, links hreflang e dados estruturados por página; sitemap gerado a cada build',
          'Uma única folha de estilos com menos de 60 linhas, apenas fontes do sistema e nenhum script de terceiros',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Uma galeria open source, mantida pela comunidade, com mais de 240 portfólios de desenvolvedores. Qualquer pessoa pode adicionar seu site com um pull request de uma linha; o app é feito em Angular com renderização no lado do servidor, para ganhar velocidade e SEO.',
        highlights: [
          'O GitHub Actions valida cada pull request (formato dos campos, URLs apenas com https, detecção de duplicados) e roda a suíte de testes unitários',
          'Interface com busca e filtros, construída com componentes standalone do Angular',
          'O conteúdo fica em um único arquivo Markdown, então o site inteiro funciona sem banco de dados',
        ],
      },
      mypetloggerWeb: {
        name: 'Site do MyPetLogger',
        description:
          'Site de divulgação do MyPetLogger, um app de diário para pets focado em privacidade, para iOS e Android. HTML, CSS e JavaScript sem framework, traduzido para 15 idiomas por um gerador de sites próprio em Python.',
        highlights: [
          'Um script de build em Python gera todas as páginas de cada idioma, inclusive o árabe, escrito da direita para a esquerda',
          'Metadados Open Graph, sitemap e robots.txt por idioma para SEO internacional',
          'Publicado na Netlify com cabeçalhos de segurança e redirecionamentos personalizados',
        ],
      },
      airport: {
        name: 'Sistema de gestão de aeroportos',
        description:
          'Aplicativo desktop para as operações do dia a dia de um aeroporto: programação de voos, venda de passagens, gestão de passageiros e relatórios de receita. Feito em C# WinForms sobre .NET, com banco de dados SQLite.',
        highlights: [
          'Implementação do zero de uma lista encadeada genérica (ILista<E>) como camada de dados em memória',
          'Relatórios de receita por voo e por período, com validação dos formulários em tempo real',
          'Distribuído em versões numeradas, com changelog documentado',
        ],
      },
      karnaugh: {
        name: 'Solucionador de mapas de Karnaugh',
        description:
          'Ferramenta desktop que simplifica funções booleanas: você preenche um mapa de Karnaugh de 2, 3 ou 4 variáveis e ela devolve a expressão minimizada. Java com interface Swing.',
        highlights: [
          'O algoritmo de agrupamento procura primeiro os maiores grupos válidos (16, 8, 4 e depois 2 células) para chegar à expressão mais simples',
          'Um solucionador separado para cada tamanho de mapa, por trás de uma única interface gráfica interativa',
        ],
      },
      statistics: {
        name: 'Calculadora de variáveis estatísticas',
        description:
          'Ferramenta de linha de comando que transforma dados brutos em tabelas de frequência agrupadas e calcula medidas de tendência central (média, mediana e moda) e de dispersão. Um projeto em equipe da faculdade, feito em C++.',
        highlights: [
          'Trabalha com variáveis discretas e contínuas, com frequências absolutas, relativas e acumuladas',
          'Tabela de frequências armazenada em uma lista duplamente encadeada escrita à mão',
        ],
      },
    },
    terms: { Algorithms: 'Algoritmos', 'Data structures': 'Estruturas de dados', Statistics: 'Estatística' },
  },

  skills: {
    groups: [
      {
        category: 'Front-end',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (renderização no lado do servidor)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Mobile',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Apps offline-first'],
      },
      {
        category: 'Back-end e nuvem',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Arquitetura serverless', 'Microsserviços', 'APIs RESTful', 'Integração com Stripe / webhooks'],
      },
      {
        category: 'IA',
        skills: ['Engenharia de prompt', 'Assistentes de código com IA', 'Integração com APIs de LLM', 'Saída estruturada e function calling', 'Agentes de IA e MCP', 'Avaliação de LLMs', 'Google Vertex AI / Gemini', 'Localização assistida por IA'],
      },
      {
        category: 'Banco de dados e DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Engenharia de software',
        skills: ['Otimização para SEO', 'Core Web Vitals', 'Fluxos de CI/CD', 'Agile / Scrum', 'Testes unitários', 'Resolução de problemas'],
      },
    ],
  },

  travel: {
    intro: 'Lugares onde já estive. Nasci em Cuba e moro em Melbourne, na Flórida.',
    summary: (n) =>
      `Até agora: ${n.countries} ${n.countries === 1 ? 'país' : 'países'}, ${n.usStates} dos 50 estados dos EUA mais DC, ${n.mxStates} dos 32 estados do México e ${n.caProvinces} das 13 províncias e territórios do Canadá.`,
    unitedStates: 'Estados Unidos',
    mexico: 'México',
    canada: 'Canadá',
    caribbean: 'Caribe e América Central',
    withCities: (region, cities) => `${region} (${cities})`,
    places: {
      // US states
      Texas: 'Texas',
      Florida: 'Flórida',
      Georgia: 'Geórgia',
      Maryland: 'Maryland',
      Virginia: 'Virgínia',
      'West Virginia': 'Virgínia Ocidental',
      Pennsylvania: 'Pensilvânia',
      'North Carolina': 'Carolina do Norte',
      'New Jersey': 'Nova Jersey',
      Delaware: 'Delaware',
      'New York': 'Nova York',
      Connecticut: 'Connecticut',
      'South Carolina': 'Carolina do Sul',
      Alabama: 'Alabama',
      Mississippi: 'Mississippi',
      Louisiana: 'Luisiana',
      Oklahoma: 'Oklahoma',
      Tennessee: 'Tennessee',
      Kentucky: 'Kentucky',
      Massachusetts: 'Massachusetts',
      'New Hampshire': 'Nova Hampshire',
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
      'New Mexico': 'Novo México',
      Arkansas: 'Arkansas',
      Nevada: 'Nevada',
      Arizona: 'Arizona',
      California: 'Califórnia',
      Oregon: 'Oregon',
      Washington: 'Washington',
      Idaho: 'Idaho',
      Montana: 'Montana',
      Utah: 'Utah',
      'District of Columbia': 'Distrito de Colúmbia',
      // Canada
      Ontario: 'Ontário',
      // Mexico: states and cities
      'Quintana Roo': 'Quintana Roo',
      Cancún: 'Cancún',
      Chiapas: 'Chiapas',
      Tapachula: 'Tapachula',
      Oaxaca: 'Oaxaca',
      'Ciudad de México': 'Cidade do México',
      'Mexico City': 'Cidade do México',
      'Nuevo León': 'Nuevo León',
      Monterrey: 'Monterrey',
      Tamaulipas: 'Tamaulipas',
      Reynosa: 'Reynosa',
    },
  },

  links: {
    intro: 'Cantos da internet que valem a visita.',
    items: {
      'https://dimden.dev/': 'O site pessoal que inspirou uma versão anterior deste.',
      'https://neocities.org/': 'Hospedagem gratuita para a web pessoal. Mantendo viva a internet das antigas.',
      'https://32bit.cafe/': 'Uma comunidade de entusiastas de sites pessoais.',
      'https://angular.dev/': 'O framework com que este site foi feito.',
      'https://news.ycombinator.com/': 'Minha dose diária de notícias de tecnologia.',
    },
  },

  contact: {
    beforeEmail: 'Tem uma pergunta, uma oportunidade ou só quer dar um oi? Escreva para ',
    afterEmail: '. Leio todos os e-mails.',
    elsewhere: 'Em outros lugares',
    resumeHeading: 'Currículo',
    resumeLink: 'Baixar meu currículo (PDF, em inglês)',
  },

  notFound: {
    title: 'Página não encontrada',
    beforeLink: 'Não há nada neste endereço. Volte para a ',
    homeLink: 'página inicial',
    afterLink: '.',
  },
};
