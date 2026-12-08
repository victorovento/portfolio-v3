import { Content } from './types';

export const vi: Content = {
  punct: { colon: ': ', listSep: ', ', period: '.' },

  meta: {
    homeTitle: 'Victor Vento | Lập trình viên phần mềm',
    descriptions: {
      home: 'Victor Vento là lập trình viên phần mềm tại Melbourne, Florida, xây dựng ứng dụng với Angular, TypeScript và Node.js trên Google Cloud. Kinh nghiệm và dự án.',
      experience:
        'Kinh nghiệm của Victor Vento: microservice serverless trên Google Cloud, Angular SSR, thanh toán Stripe và CI/CD tại WELS Systems Foundation và làm freelance.',
      projects:
        'Dự án của Victor Vento: MyPetLogger, app native theo dõi sức khỏe thú cưng cho iOS và Android; web Angular SSR; trang web 15 ngôn ngữ; công cụ C#, Java, C++.',
      skills:
        'Công nghệ Victor Vento sử dụng: Angular, TypeScript, RxJS, Node.js, Google Cloud, Swift, Kotlin, microservice serverless, NoSQL, SQL, Docker và GitHub Actions.',
      links: 'Victor Vento ngoài giờ làm việc: chuyến bay trên Flightradar24, game PC trên Steam, cúp PlayStation trên PSNProfiles và phim trên IMDb.',
      contact:
        'Liên hệ với Victor Vento, lập trình viên phần mềm tại Melbourne, Florida, qua email, GitHub, LinkedIn và các trang khác. Mọi email đều được đọc.',
      notFound:
        'Trang này không tồn tại trên victorvento.net, trang cá nhân của Victor Vento. Kinh nghiệm, dự án và thông tin liên hệ có ở trang chủ.',
    },
  },

  nav: {
    home: 'Trang chủ',
    experience: 'Kinh nghiệm',
    projects: 'Dự án',
    skills: 'Kỹ năng',
    links: 'Liên kết',
    contact: 'Liên hệ',
  },
  navLabel: 'Chính',
  languagesLabel: 'Ngôn ngữ',
  moreLanguages: 'Ngôn ngữ khác',

  home: {
    bio: [
      'Tôi là Victor, lập trình viên phần mềm ở Melbourne, Florida.',
      'Tại WELS Systems Foundation, tôi xây dựng PreK.Club: phần frontend bằng Angular, các dịch vụ Node.js phía sau chạy trên Google Cloud, và phần thanh toán Stripe kết nối hai bên.',
      'Ngoài công việc chính, tôi đồng sáng lập MyPetLogger, một ứng dụng chăm sóc sức khỏe thú cưng cho iPhone và Android, lưu mọi dữ liệu ngay trên điện thoại của bạn.',
      'Trước đó tôi làm freelance, và trước nữa tôi thực tập tại ETECSA, công ty điện thoại của Cuba, nơi tôi sinh ra.',
    ],
    onThisSite: 'Trên trang này',
    siteLinks: {
      experience: 'những nơi tôi đã làm việc.',
      projects: 'MyPetLogger và những thứ khác tôi đã làm.',
      skills: 'ngôn ngữ lập trình, framework và công cụ.',
      links: 'chuyến bay, game và phim của tôi.',
      contact: 'email và hồ sơ trực tuyến.',
    },
    facts: 'Thông tin',
    basedIn: 'Nơi sống',
    location: 'Melbourne, Florida',
    availableFor: 'Sẵn sàng nhận',
    availability: 'Công việc toàn thời gian và dự án freelance',
    email: 'Email',
    resume: 'CV',
    resumeLink: 'PDF, bằng tiếng Anh',
    code: 'Mã nguồn',
  },

  experience: {
    intro: 'Mới nhất ở trên cùng.',
    present: 'nay',
    jobs: {
      wels: {
        role: 'Lập trình viên phần mềm',
        company: 'WELS Systems Foundation',
        city: 'Miami, Florida',
        description:
          'Thiết kế kiến trúc và triển khai các microservice serverless trên Google Cloud cho nền tảng PreK.Club, tối ưu hiệu năng và khả năng mở rộng của cơ sở dữ liệu NoSQL. Phát triển các ứng dụng Angular hiệu năng cao với Server-Side Rendering (SSR), đạt kết quả xuất sắc về chỉ số SEO và Core Web Vitals. Xây dựng quy trình thanh toán bảo mật qua API và webhook của Stripe bằng TypeScript. Tinh gọn vòng đời phát triển bằng các pipeline CI/CD tự động với GitHub Actions và Azure Pipelines.',
      },
      freelance: {
        role: 'Lập trình viên phần mềm tự do',
        company: 'Freelance',
        city: 'Miami, Florida',
        description:
          'Cung cấp giải pháp full-stack theo yêu cầu cho nhiều khách hàng khác nhau, tập trung vào ứng dụng web responsive và tối ưu hiệu năng. Sử dụng TypeScript, Angular và Node.js để xây dựng các MVP có khả năng mở rộng, đồng thời tích hợp API bên thứ ba để bổ sung tính năng. Phụ trách toàn bộ vòng đời phát triển phần mềm, bao gồm thiết kế UI/UX, triển khai lên cloud trên GCP/AWS và tư vấn kỹ thuật để kiến trúc phần mềm phù hợp với mục tiêu kinh doanh.',
      },
      etecsa: {
        role: 'Thực tập sinh lập trình phần mềm',
        company: 'ETECSA',
        city: 'Pinar del Río, Cuba',
        description:
          'Xây dựng hệ thống full-stack quản lý sửa chữa điện thoại cố định bằng Node.js và MongoDB, giúp tinh gọn đáng kể quy trình nội bộ và nâng cao hiệu quả chăm sóc khách hàng. Phát triển các script tự động hóa để tối ưu việc phân công nhân lực, tạo danh sách điều phối theo thời gian thực cho các đội sửa chữa mạng lưới trên toàn tỉnh Pinar del Río. Tập trung vào hiệu năng cơ sở dữ liệu và tự động hóa quy trình nhằm hiện đại hóa hoạt động bảo trì viễn thông vốn dựa trên hệ thống cũ.',
      },
    },
  },

  projects: {
    introBefore:
      'Từ các trang web đang chạy thực tế cho đến những dự án thời đại học, nơi mọi thứ bắt đầu. Tất cả, trừ MyPetLogger, đều là mã nguồn mở trên ',
    githubLinkText: 'GitHub',
    introAfter: '.',
    website: 'Trang web',
    appStore: 'App Store',
    source: 'Mã nguồn',
    status: { live: 'đang hoạt động', wip: 'đang phát triển', archived: 'đã lưu trữ' },
    items: {
      mypetlogger: {
        name: 'MyPetLogger',
        description:
          'Nhật ký sức khỏe thú cưng riêng tư, ưu tiên offline, cho iOS và Android, do LC&V Systems LLC phát hành, nơi tôi là đồng sáng lập và lập trình viên chính. Mỗi thú cưng có một dòng thời gian riêng cho các lần khám thú y, tiêm phòng, thuốc, cân nặng, đi dạo, ăn uống và giấy tờ, tất cả được lưu trên thiết bị, không cần tài khoản và không theo dõi người dùng.',
        highlights: [
          'Ứng dụng native: Swift và SwiftUI trên iOS, Kotlin và Jetpack Compose trên Android',
          'Thiết kế offline-first: mọi dữ liệu nằm trên thiết bị, không cần đăng ký, không có analytics',
          'Bao gồm hồ sơ y tế, nhắc lịch uống thuốc, biểu đồ cân nặng, đi dạo có theo dõi GPS, lịch chăm sóc và giấy tờ',
          'Phát hành trên App Store vào tháng 4 năm 2026',
        ],
      },
      victorvento: {
        name: 'victorvento.net',
        description:
          'Chính trang web này: một trang cá nhân đơn giản, lấy chữ làm trọng tâm, có 33 ngôn ngữ. Dùng Angular 21 với standalone component và signal, được prerender thành HTML tĩnh khi build và chạy trên Netlify.',
        highlights: [
          'Mọi route đều được prerender, nên trang tải dưới dạng HTML thuần và công cụ tìm kiếm có thể lập chỉ mục đầy đủ',
          'Tiêu đề, mô tả, URL chuẩn (canonical), liên kết hreflang và dữ liệu có cấu trúc cho từng trang; sitemap được tạo sau mỗi lần build',
          'Một stylesheet duy nhất dưới 60 dòng, chỉ dùng font hệ thống, không có script bên thứ ba',
        ],
      },
      devideas: {
        name: 'Developer Website Ideas',
        description:
          'Bộ sưu tập mã nguồn mở do cộng đồng đóng góp, gồm hơn 240 trang portfolio của lập trình viên. Ai cũng có thể thêm trang của mình bằng một pull request chỉ một dòng; ứng dụng viết bằng Angular với server-side rendering để tăng tốc độ và tốt cho SEO.',
        highlights: [
          'GitHub Actions kiểm tra mọi pull request (định dạng trường, URL chỉ dùng https, phát hiện trùng lặp) và chạy bộ unit test',
          'Giao diện có tìm kiếm và bộ lọc, xây dựng từ các standalone component của Angular',
          'Nội dung nằm trong một file Markdown duy nhất, nên toàn bộ trang chạy mà không cần cơ sở dữ liệu',
        ],
      },
      mypetloggerWeb: {
        name: 'Trang web MyPetLogger',
        description:
          'Trang giới thiệu sản phẩm của MyPetLogger, ứng dụng nhật ký thú cưng đặt quyền riêng tư lên hàng đầu, cho iOS và Android. Viết bằng HTML, CSS và JavaScript thuần, không framework, bản địa hóa sang 15 ngôn ngữ bằng một trình tạo trang tự viết bằng Python.',
        highlights: [
          'Script build bằng Python tạo mọi trang cho từng ngôn ngữ, kể cả tiếng Ả Rập viết từ phải sang trái',
          'Metadata Open Graph, sitemap và robots.txt cho từng ngôn ngữ, phục vụ SEO quốc tế',
          'Triển khai trên Netlify với header bảo mật và chuyển hướng tùy chỉnh',
        ],
      },
      airport: {
        name: 'Hệ thống quản lý sân bay',
        description:
          'Ứng dụng desktop cho hoạt động hằng ngày của sân bay: lên lịch chuyến bay, bán vé, quản lý hành khách và báo cáo doanh thu. Viết bằng C# WinForms trên .NET với cơ sở dữ liệu SQLite.',
        highlights: [
          'Tự cài đặt từ đầu một danh sách liên kết generic (ILista<E>) làm tầng dữ liệu trong bộ nhớ',
          'Báo cáo doanh thu theo chuyến bay và theo khoảng thời gian, có kiểm tra dữ liệu ngay trên form',
          'Phát hành theo từng phiên bản, kèm changelog đầy đủ',
        ],
      },
      karnaugh: {
        name: 'Công cụ giải bìa Karnaugh',
        description:
          'Công cụ desktop rút gọn hàm Boolean: điền vào bìa Karnaugh 2, 3 hoặc 4 biến, chương trình sẽ trả về biểu thức tối giản. Viết bằng Java với giao diện Swing.',
        highlights: [
          'Thuật toán gom nhóm tìm các nhóm hợp lệ lớn nhất trước (16, 8, 4 rồi 2 ô) để cho ra biểu thức đơn giản nhất',
          'Mỗi kích thước bìa có bộ giải riêng, dùng chung một giao diện đồ họa tương tác',
        ],
      },
      statistics: {
        name: 'Máy tính biến thống kê',
        description:
          'Công cụ dòng lệnh chuyển dữ liệu thô thành bảng tần số ghép nhóm và tính các đại lượng đo xu hướng trung tâm (trung bình, trung vị, mốt) và độ phân tán. Dự án nhóm thời đại học, viết bằng C++.',
        highlights: [
          'Xử lý biến rời rạc và liên tục, với tần số tuyệt đối, tương đối và tích lũy',
          'Bảng tần số được lưu trong một danh sách liên kết đôi tự viết',
        ],
      },
    },
    terms: { Algorithms: 'Thuật toán', 'Data structures': 'Cấu trúc dữ liệu', Statistics: 'Thống kê' },
  },

  skills: {
    groups: [
      {
        category: 'Frontend',
        skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'SSR (Server-Side Rendering)', 'RxJS', 'HTML5 / CSS3', 'SCSS / Bootstrap', 'Material Design'],
      },
      {
        category: 'Di động',
        skills: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'iOS', 'Android', 'Ứng dụng offline-first'],
      },
      {
        category: 'Backend & Cloud',
        skills: ['Node.js', 'Google Cloud Platform (GCP)', 'Kiến trúc serverless', 'Microservice', 'RESTful API', 'Tích hợp Stripe / webhook'],
      },
      {
        category: 'AI',
        skills: ['Prompt engineering', 'Trợ lý lập trình AI', 'Tích hợp API LLM', 'Đầu ra có cấu trúc và function calling', 'AI agent và MCP', 'Đánh giá LLM', 'Google Vertex AI / Gemini', 'Bản địa hóa với sự hỗ trợ của AI'],
      },
      {
        category: 'Cơ sở dữ liệu & DevOps',
        skills: ['NoSQL (MongoDB / Firestore)', 'SQL', 'GitHub Actions', 'Azure Pipelines', 'Git / GitHub', 'YAML', 'Docker', 'Linux'],
      },
      {
        category: 'Kỹ thuật phần mềm',
        skills: ['Tối ưu SEO', 'Core Web Vitals', 'Quy trình CI/CD', 'Agile / Scrum', 'Unit test', 'Giải quyết vấn đề'],
      },
    ],
  },

  links: {
    intro: 'Tìm tôi ngoài giờ làm việc.',
    items: {
      'https://my.flightradar24.com/victorvento': 'Tất cả các chuyến bay của tôi, ghi lại trên bản đồ.',
      'https://steamcommunity.com/id/victorvento/': 'Những game PC tôi chơi trên Steam.',
      'https://psnprofiles.com/victorvento': 'Game và cúp PlayStation của tôi.',
      'https://www.imdb.com/user/p.mwhtjf36uta2lxbdggx6yiv7a4/': 'Những phim và series tôi đã xem.',
    },
  },
  contact: {
    beforeEmail: 'Bạn có câu hỏi, cơ hội hợp tác hay chỉ muốn chào một tiếng? Hãy gửi email cho tôi tại ',
    afterEmail: '. Tôi đọc mọi email.',
    elsewhere: 'Ở nơi khác',
    resumeHeading: 'CV',
    resumeLink: 'Tải CV của tôi (PDF, bằng tiếng Anh)',
  },

  notFound: {
    title: 'Không tìm thấy trang',
    beforeLink: 'Không có gì ở địa chỉ này. Hãy quay về ',
    homeLink: 'trang chủ',
    afterLink: '.',
  },
};
