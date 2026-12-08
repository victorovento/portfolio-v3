import { Content } from './types';

export const ko: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | 소프트웨어 개발자',
    descriptions: {
      home: 'Victor Vento는 플로리다주 멜버른의 소프트웨어 개발자로, Google Cloud에서 Angular, TypeScript, Node.js로 빠른 앱을 만듭니다. 경력, 오픈소스 프로젝트 등을 소개합니다.',
      experience:
        'Victor Vento의 경력: WELS Systems Foundation부터 프리랜서까지, Google Cloud 서버리스 마이크로서비스, Angular SSR 앱, Stripe 결제, CI/CD 파이프라인.',
      projects:
        'Victor Vento의 프로젝트: iOS·Android 네이티브 반려동물 건강 앱 MyPetLogger, Angular SSR 웹 앱, 15개 언어 정적 사이트, C#·Java·C++ 데스크톱 도구.',
      skills:
        'Victor Vento의 기술 스택: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, 서버리스 마이크로서비스, NoSQL, SQL, Docker, GitHub Actions.',
      travel: 'Victor Vento가 가 본 곳: 미국 41개 주와 워싱턴 D.C., 멕시코, 캐나다, 중앙아메리카와 카리브해.',
      links: 'Victor Vento가 추천하는 웹사이트: 개인 사이트, 커뮤니티, 유용한 도구.',
      contact: '플로리다주 멜버른의 소프트웨어 개발자 Victor Vento에게 연락하기: 이메일, GitHub, LinkedIn 등.',
      notFound: 'Victor Vento의 개인 사이트 victorvento.net에 존재하지 않는 페이지입니다.',
    },
  },

  nav: {
    home: '홈',
    experience: '경력',
    projects: '프로젝트',
    skills: '기술',
    travel: '여행',
    links: '링크',
    contact: '연락처',
  },
  navLabel: '메인 메뉴',
  languagesLabel: '언어',
  moreLanguages: '다른 언어',

  home: {
    bio: [
      '안녕하세요, 플로리다주 멜버른에 사는 소프트웨어 개발자 Victor입니다.',
      'WELS Systems Foundation에서 PreK.Club을 만들고 있습니다. Angular 프론트엔드, 그 뒤에서 Google Cloud 위에 돌아가는 Node.js 서비스, 그리고 둘 사이를 잇는 Stripe 결제까지 맡고 있습니다.',
      '본업 외에 MyPetLogger를 공동 창업했습니다. 모든 기록을 내 휴대폰에만 저장하는 iPhone·Android용 반려동물 건강 앱입니다.',
      '그전에는 프리랜서로 일했고, 더 전에는 제가 태어난 쿠바의 통신사 ETECSA에서 인턴으로 일했습니다.',
    ],
    onThisSite: '사이트 둘러보기',
    siteLinks: {
      experience: '제가 일해 온 곳.',
      projects: 'MyPetLogger를 비롯해 제가 만든 것들.',
      skills: '언어, 프레임워크, 도구.',
      travel: '제가 가 본 곳.',
      links: '가 볼 만한 사이트.',
      contact: '이메일과 프로필.',
    },
    facts: '기본 정보',
    basedIn: '거주지',
    location: '플로리다주 멜버른',
    availableFor: '근무 형태',
    availability: '정규직, 프리랜서 모두 가능',
    email: '이메일',
    resume: '이력서',
    resumeLink: 'PDF(영문)',
    code: '코드',
  },

  experience: {
    intro: '최근 순입니다.',
    present: '현재',
    jobs: {
      wels: {
        role: '소프트웨어 개발자',
        company: 'WELS Systems Foundation',
        city: '플로리다주 마이애미',
        description:
          'PreK.Club 플랫폼을 위해 Google Cloud 기반 서버리스 마이크로서비스를 설계·배포하고, NoSQL 데이터베이스의 성능과 확장성을 최적화했습니다. 서버 사이드 렌더링(SSR)을 적용한 고성능 Angular 애플리케이션을 개발해 SEO 지표와 Core Web Vitals에서 우수한 결과를 냈습니다. TypeScript로 Stripe API와 웹훅 기반의 안전한 결제 흐름을 구축했습니다. GitHub Actions와 Azure Pipelines로 CI/CD 파이프라인을 자동화해 개발 주기를 효율화했습니다.',
      },
      freelance: {
        role: '프리랜서 소프트웨어 개발자',
        company: '프리랜서',
        city: '플로리다주 마이애미',
        description:
          '다양한 고객에게 맞춤형 풀스택 솔루션을 제공했으며, 반응형 웹 애플리케이션과 성능 최적화에 집중했습니다. TypeScript, Angular, Node.js로 확장 가능한 MVP를 만들고 서드파티 API를 연동해 기능을 강화했습니다. UI/UX 디자인, GCP/AWS 클라우드 배포, 소프트웨어 아키텍처를 비즈니스 목표에 맞추는 기술 컨설팅까지 소프트웨어 개발 전 과정을 담당했습니다.',
      },
      etecsa: {
        role: '소프트웨어 개발 인턴',
        company: 'ETECSA',
        city: '쿠바 피나르델리오',
        description:
          'Node.js와 MongoDB로 유선전화 수리 관리용 풀스택 시스템을 개발해 내부 업무 흐름을 크게 간소화하고 고객 서비스 효율을 높였습니다. 인력 배치를 최적화하는 자동화 스크립트를 직접 만들어 피나르델리오 전역의 네트워크 수리팀에 실시간 출동 목록을 생성했습니다. 데이터베이스 성능과 프로세스 자동화에 힘써 기존 통신 유지보수 업무를 현대화했습니다.',
      },
    },
  },

  projects: {
    introBefore:
      '실제 서비스 중인 웹사이트부터 모든 것이 시작된 대학 시절 프로젝트까지 모았습니다. MyPetLogger를 제외한 모든 프로젝트는 ',
    githubLinkText: 'GitHub',
    introAfter: '에 오픈소스로 공개되어 있습니다.',
    website: '웹사이트',
    appStore: 'App Store',
    source: '소스 코드',
    status: { live: '운영 중', wip: '개발 중', archived: '보관됨' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          '개인정보를 지키는 오프라인 우선 iOS·Android 반려동물 건강 기록 앱입니다. 제가 공동 창업자이자 리드 개발자로 있는 LC&V Systems LLC에서 출시했습니다. 반려동물마다 하나의 타임라인에 병원 진료, 예방접종, 투약, 체중, 산책, 급식, 문서를 기록하며, 모든 데이터는 기기에만 저장되고 계정도 추적도 없습니다.',
        highlights: [
          '네이티브 앱: iOS는 Swift와 SwiftUI, Android는 Kotlin과 Jetpack Compose',
          '오프라인 우선 설계: 모든 기록이 기기에 저장되며, 회원가입도 분석 도구도 없음',
          '진료 기록, 투약 알림, 체중 그래프, GPS로 기록하는 산책, 돌봄 일정, 문서까지 지원',
          '2026년 4월 App Store 출시',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          '지금 보고 계신 이 사이트입니다. 33개 언어로 제공하는 단순한 텍스트 중심의 개인 사이트로, 스탠드얼론 컴포넌트와 시그널을 사용한 Angular 21로 만들고 빌드 시 정적 HTML로 프리렌더링해 Netlify에서 서비스합니다.',
        highlights: [
          '모든 라우트를 프리렌더링해 페이지가 순수 HTML로 로드되고 검색 엔진에 완전히 색인됨',
          '페이지별 제목, 설명, canonical URL, hreflang 링크, 구조화된 데이터 제공, 빌드마다 사이트맵 자동 생성',
          '60줄이 안 되는 스타일시트 하나, 시스템 폰트만 사용, 서드파티 스크립트 없음',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          '커뮤니티가 함께 만드는 오픈소스 개발자 포트폴리오 갤러리로, 240개가 넘는 사이트가 모여 있습니다. 누구나 한 줄짜리 풀 리퀘스트로 자기 사이트를 추가할 수 있습니다. 앱은 속도와 SEO를 위해 서버 사이드 렌더링을 적용한 Angular로 만들었습니다.',
        highlights: [
          'GitHub Actions가 모든 풀 리퀘스트를 검증(필드 형식, https URL만 허용, 중복 감지)하고 단위 테스트를 실행',
          '스탠드얼론 Angular 컴포넌트로 만든 검색·필터 UI',
          '콘텐츠를 Markdown 파일 하나에 담아 데이터베이스 없이 사이트 전체를 배포',
        ],
      },
      mypetloggerWeb: {
        name: 'MyPetLogger 웹사이트',
        description:
          '개인정보 보호를 우선하는 iOS·Android 반려동물 기록 앱 MyPetLogger의 홍보 사이트입니다. 프레임워크 없이 HTML, CSS, JavaScript로 만들었으며, 직접 만든 Python 사이트 생성기로 15개 언어로 현지화했습니다.',
        highlights: [
          'Python 빌드 스크립트가 오른쪽에서 왼쪽으로 쓰는 아랍어를 포함해 언어별로 모든 페이지를 생성',
          '국제 SEO를 위한 언어별 Open Graph 메타데이터, 사이트맵, robots.txt',
          '맞춤 보안 헤더와 리디렉션을 설정해 Netlify에 배포',
        ],
      },
      airport: {
        name: '공항 관리 시스템',
        description:
          '항공편 일정 관리, 항공권 판매, 승객 관리, 매출 보고 등 공항의 일상 업무를 위한 데스크톱 애플리케이션입니다. .NET 기반 C# WinForms와 SQLite 데이터베이스로 만들었습니다.',
        highlights: [
          '제네릭 연결 리스트(ILista<E>)를 처음부터 구현해 인메모리 데이터 계층으로 사용',
          '항공편별, 기간별 매출 보고서와 입력 즉시 이뤄지는 폼 검증',
          '변경 내역을 문서화한 버전별 릴리스로 배포',
        ],
      },
      karnaugh: {
        name: '카르노 맵 풀이기',
        description:
          '불 함수를 간소화하는 데스크톱 도구입니다. 2·3·4변수 카르노 맵을 채우면 최소화된 식을 돌려줍니다. Java와 Swing 인터페이스로 만들었습니다.',
        highlights: [
          '가장 큰 유효 그룹부터(16, 8, 4, 2칸 순) 찾는 그룹화 알고리즘으로 가장 간단한 식을 도출',
          '맵 크기별로 별도의 풀이기를 두고 하나의 대화형 GUI로 통합',
        ],
      },
      statistics: {
        name: '통계 변수 계산기',
        description:
          '원시 데이터를 계급별 도수분포표로 정리하고 중심 경향(평균, 중앙값, 최빈값)과 산포도를 계산하는 명령줄 도구입니다. 대학 때 C++로 진행한 팀 프로젝트입니다.',
        highlights: [
          '이산형·연속형 변수를 모두 지원하며 절대도수, 상대도수, 누적도수를 계산',
          '도수분포표를 직접 구현한 이중 연결 리스트에 저장',
        ],
      },
    },
    terms: { Algorithms: '알고리즘', 'Data structures': '자료 구조', Statistics: '통계' },
  },

  skills: {
    groups: [
      {
        category: '프론트엔드',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR(서버 사이드 렌더링)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: '모바일',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', '오프라인 우선 앱'],
      },
      {
        category: '백엔드 및 클라우드',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', '서버리스 아키텍처', '마이크로서비스', 'RESTful API', 'Stripe 연동 / 웹훅'],
      },
      {
        category: 'AI',
        skills: ['프롬프트 엔지니어링', 'AI 코딩 어시스턴트', 'LLM API 연동', '구조화된 출력과 함수 호출', 'AI 에이전트와 MCP', 'LLM 평가', 'Google Vertex AI / Gemini', 'AI 활용 현지화'],
      },
      {
        category: '데이터베이스 및 DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: '소프트웨어 공학',
        skills: ['검색 엔진 최적화(SEO)', 'Core Web Vitals', 'CI/CD 워크플로', '애자일 / 스크럼', '단위 테스트', '문제 해결'],
      },
    ],
  },

  travel: {
    intro: '제가 가 본 곳들입니다. 쿠바에서 태어나 지금은 플로리다주 멜버른에 살고 있습니다.',
    summary: (n) =>
      `지금까지 ${n.countries}개국, 미국 50개 주 중 ${n.usStates}개 주와 워싱턴 D.C., 멕시코 32개 주 중 ${n.mxStates}개 주, 캐나다 13개 주·준주 중 ${n.caProvinces}곳을 다녀왔습니다.`,
    unitedStates: '미국',
    mexico: '멕시코',
    canada: '캐나다',
    caribbean: '카리브해와 중앙아메리카',
    withCities: (region, cities) => `${region}(${cities})`,
    places: {
      // US states
      Texas: '텍사스주',
      Florida: '플로리다주',
      Georgia: '조지아주',
      Maryland: '메릴랜드주',
      Virginia: '버지니아주',
      'West Virginia': '웨스트버지니아주',
      Pennsylvania: '펜실베이니아주',
      'North Carolina': '노스캐롤라이나주',
      'New Jersey': '뉴저지주',
      Delaware: '델라웨어주',
      'New York': '뉴욕주',
      Connecticut: '코네티컷주',
      'South Carolina': '사우스캐롤라이나주',
      Alabama: '앨라배마주',
      Mississippi: '미시시피주',
      Louisiana: '루이지애나주',
      Oklahoma: '오클라호마주',
      Tennessee: '테네시주',
      Kentucky: '켄터키주',
      Massachusetts: '매사추세츠주',
      'New Hampshire': '뉴햄프셔주',
      Maine: '메인주',
      'Rhode Island': '로드아일랜드주',
      Vermont: '버몬트주',
      Minnesota: '미네소타주',
      Wisconsin: '위스콘신주',
      Indiana: '인디애나주',
      Illinois: '일리노이주',
      Missouri: '미주리주',
      Kansas: '캔자스주',
      Colorado: '콜로라도주',
      'New Mexico': '뉴멕시코주',
      Arkansas: '아칸소주',
      Nevada: '네바다주',
      Arizona: '애리조나주',
      California: '캘리포니아주',
      Oregon: '오리건주',
      Washington: '워싱턴주',
      Idaho: '아이다호주',
      Montana: '몬태나주',
      Utah: '유타주',
      'District of Columbia': '워싱턴 D.C.',
      // Canada
      Ontario: '온타리오주',
      // Mexico: states
      'Quintana Roo': '킨타나로오주',
      Chiapas: '치아파스주',
      Oaxaca: '오악사카주',
      'Ciudad de México': '멕시코시티',
      'Nuevo León': '누에보레온주',
      Tamaulipas: '타마울리파스주',
      // Mexico: cities ('Oaxaca' is both state and city; the travel page shows it once)
      'Cancún': '칸쿤',
      Tapachula: '타파출라',
      'Mexico City': '멕시코시티',
      Monterrey: '몬테레이',
      Reynosa: '레이노사',
    },
  },

  links: {
    intro: '인터넷에서 가 볼 만한 곳들입니다.',
    items: {
      'https://dimden.dev/': '이 사이트의 예전 버전에 영감을 준 개인 사이트.',
      'https://neocities.org/': '개인 웹을 위한 무료 호스팅. 옛 인터넷의 감성을 지켜 가는 곳.',
      'https://32bit.cafe/': '개인 웹사이트를 사랑하는 사람들의 커뮤니티.',
      'https://angular.dev/': '이 사이트를 만든 프레임워크.',
      'https://news.ycombinator.com/': '매일 기술 뉴스를 챙겨 보는 곳.',
    },
  },

  contact: {
    beforeEmail: '궁금한 점이나 제안이 있거나 그냥 인사를 건네고 싶으시다면 언제든 메일 주세요. 주소는 ',
    afterEmail: '입니다. 보내 주신 메일은 빠짐없이 읽습니다.',
    elsewhere: '그 밖의 채널',
    resumeHeading: '이력서',
    resumeLink: '이력서 다운로드(PDF, 영문)',
  },

  notFound: {
    title: '페이지를 찾을 수 없습니다',
    beforeLink: '이 주소에는 아무것도 없습니다. ',
    homeLink: '홈페이지',
    afterLink: '로 돌아가 보세요.',
  },
};
