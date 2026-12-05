/**
 * =============================================================================
 * PROJECTS DATA - Portfolio Projects
 * =============================================================================
 *
 * AI CUSTOMIZATION INSTRUCTIONS:
 * This file contains portfolio projects displayed in the Portfolio section.
 *
 * TO CUSTOMIZE:
 * 1. Replace example projects with your actual projects
 * 2. Mark your best projects as featured (featured: true)
 * 3. Include project images if available
 * 4. Add live demo and GitHub links where applicable
 *
 * TO ADD A NEW PROJECT:
 * Copy an existing entry and modify all fields. Make sure to:
 * - Use a unique ID (e.g., 'proj-6', 'proj-7')
 * - Create a URL-friendly slug (lowercase, hyphens, no spaces)
 * - Add at least a thumbnail image
 *
 * PROJECT CATEGORIES:
 * Choose from existing categories or add new ones to projectCategories array.
 *
 * IMAGES:
 * - Store images in /public/projects/
 * - Use paths like '/projects/project-name.jpg'
 * - Recommended size: 1200x630 for thumbnails
 * =============================================================================
 */

/**
 * Project entry type definition
 */
export interface Project {
  /** Unique identifier (e.g., 'proj-1', 'proj-2') */
  id: string;

  /**
   * URL-friendly slug for the project page
   * Format: lowercase, hyphens instead of spaces
   * Example: 'my-awesome-project'
   */
  slug: string;

  /** Project title */
  title: string;

  /**
   * Short description (1-2 sentences)
   * Displayed in project cards
   */
  description: string;

  /**
   * Detailed description (optional)
   * Displayed on the project detail page
   */
  longDescription?: string;

  /**
   * Thumbnail image path
   * - Use '/projects/thumb.jpg' for local image
   * - Use full URL for external image
   */
  thumbnail: string;

  /**
   * Additional project images (optional)
   * For project detail page gallery
   */
  images: string[];

  /**
   * Technologies used in the project
   * List frameworks, languages, and tools
   */
  technologies: string[];

  /**
   * Project category
   * Must match one from projectCategories array
   */
  category: string;

  /**
   * Your role in the project
   * Examples: "Lead Developer", "Frontend Developer", "Solo Project"
   */
  role: string;

  /**
   * Project duration
   * Examples: "3 months", "6 weeks", "Ongoing"
   */
  duration: string;

  /**
   * Live project URL (optional)
   * Link to deployed project
   */
  liveUrl?: string;

  /**
   * GitHub repository URL (optional)
   * Link to source code
   */
  githubUrl?: string;

  /**
   * Is this a featured project?
   * Featured projects are highlighted on the homepage
   */
  featured: boolean;

  /**
   * Key highlights/achievements
   * Use metrics when possible (numbers, percentages)
   */
  highlights: string[];
}

/**
 * =============================================================================
 * PROJECT CATEGORIES - CUSTOMIZE BELOW
 * =============================================================================
 *
 * Categories for filtering projects.
 * 'All' is required and should always be first.
 */
export const projectCategories: string[] = [
  'All',
  'Tài chính – Ngân hàng',
  'Payment Gateway',
  'Bảo hiểm',
  'Nhật Bản',
];

/**
 * =============================================================================
 * YOUR PROJECTS - CUSTOMIZE BELOW
 * =============================================================================
 *
 * Replace these example projects with your actual projects.
 * Mark your best 3-4 projects as featured.
 */
export const projects: Project[] = [
  // ---------------------------------------------------------------------------
  // FEATURED PROJECT 1 – SHB CDST (Chứng chỉ Tiền gửi có kỳ hạn)
  // Nghiệp vụ chứng chỉ tiền gửi theo lô của SHB.
  // ---------------------------------------------------------------------------
  {
    id: 'proj-9',
    slug: 'shb-cdst-term-deposit-certificate',
    title: 'SHB CDST – Chứng chỉ Tiền gửi có kỳ hạn',
    description:
      'Hệ thống quản lý Chứng chỉ Tiền gửi có kỳ hạn của SHB, gồm tra cứu khách hàng, tính lãi cuối ngày và chi trả lãi theo quy trình phê duyệt.',
    longDescription: `CDST (Chứng chỉ Tiền gửi có kỳ hạn) là nghiệp vụ chứng chỉ tiền gửi theo lô của SHB. Hệ thống gồm 7 microservices quản lý vòng đời chứng chỉ: thông tin khách hàng, hợp đồng và lô chứng chỉ, tính lãi cuối ngày, chi trả lãi theo quy trình Maker/Checker và hạch toán qua ESB. Trong dự án này tôi phụ trách backend cho các nghiệp vụ chính: tra cứu khách hàng và thông tin đầu tư, tính lãi TCPH cuối ngày, chi trả lãi và điều chỉnh, cùng phần kiểm thử và tài liệu bàn giao.`,
    thumbnail: '/projects/cdst-thumb.jpg',
    images: [],
    technologies: [
      'Java 17',
      'Spring Boot 3',
      'Spring Data JPA',
      'Oracle Database',
      'PL/SQL Packages',
      'SimpleJdbcCall',
      'REF CURSOR',
      'Apache Kafka',
      'Redis',
      'Quartz Scheduler',
      'Microservices',
      'Event-Driven Architecture',
      'ESB Integration',
      'JUnit 5',
      'Mockito',
      'Maven',
    ],
    category: 'Tài chính – Ngân hàng',
    role: 'Lập trình viên Backend',
    duration: '11/2026 – Nay',
    featured: true,
    highlights: [
      'Phát triển backend nghiệp vụ Chứng chỉ Tiền gửi có kỳ hạn (CDST) trên hệ sinh thái 7 microservices Spring Boot',
      'Xây dựng API tra cứu khách hàng bằng PL/SQL: JOIN 4 bảng, phân trang server-side, sắp xếp theo whitelist, tìm kiếm tiếng Việt không phân biệt dấu và tổng hợp giá trị đầu tư; API chi tiết bằng JPA với ánh xạ nhãn từ CDST_SYSTEM_PARAM',
      'Thiết kế luồng EOD tính lãi TCPH 9 bước: Kafka listener, Redis ownership lease + heartbeat, cờ chặn snapshot, delay theo cấu hình (fail-closed), chuyển ngày CAS và snapshot 4 bảng',
      'Hiện thực công thức lãi TCPH trong PL/SQL cho hai nhánh KHCN/MM, làm tròn HALF_UP, chống trùng lặp bằng unique key và loại trừ lô đang chờ mua/bán/MM',
      'Xây dựng quy trình chi trả lãi Maker/Checker: submit/approve/return, upload và phê duyệt điều chỉnh, 3 trạng thái độc lập, công thức C = A − B',
      'Tích hợp Finpost qua ESB với ref_no 16 ký tự sinh từ Oracle sequence và 4 lớp chống hạch toán trùng; xử lý timeout về PENDING kèm job recovery đối soát',
      'Thay DLT bằng bảng CDST_KAFKA_ERROR_LOG, log 2 dòng/step với eodRunId (MDC) và không log PII; hoàn thành 271 unit test (54 API khách hàng + 217 EOD/consumer/order-service/management)',
    ],
  },

  // ---------------------------------------------------------------------------
  // FEATURED PROJECT 2 – GOV Payment Service
  // ---------------------------------------------------------------------------
  {
    id: 'proj-1',
    slug: 'gov-payment-service-c12',
    title: 'GOV Payment Service – Cổng thanh toán Dịch vụ công',
    description:
      'Cổng thanh toán trung gian giữa Cổng Dịch vụ công Quốc gia và SHB, xử lý tạo giao dịch, QR, truy vấn, hoàn tiền, chi hộ và đối soát.',
    longDescription: `GOV Payment Service là dịch vụ backend trung gian phục vụ thanh toán dịch vụ công giữa hệ thống TTTT/Cổng Dịch vụ công Quốc gia và ngân hàng SHB. Hệ thống tiếp nhận yêu cầu thanh toán, tạo giao dịch, sinh tài khoản alias, sinh VietQR/Napas QR, truy vấn trạng thái, tra cứu biên lai, vấn tin tài khoản, hoàn tiền, chi hộ, đối soát và xử lý lại thông điệp Kafka lỗi. Kiến trúc được tái cấu trúc theo facade và các use-case service, tách chiến lược chuyển tiền cho SHB nội bộ, Napas và Citad/Kho bạc, đồng thời áp dụng AOP logging, MDC request tracing, typed configuration và cơ chế tích hợp phòng thủ cho ESB/Core Banking.`,
    thumbnail: '/projects/gov-payment-thumb.jpg',
    images: [],
    technologies: [
      'Java 17',
      'Spring Boot 3',
      'Spring Web MVC',
      'Oracle DB',
      'Spring Data JPA',
      'JdbcTemplate',
      'Kafka',
      'RestTemplate',
      'ESB Integration',
      'Napas/VietQR',
      'JWT',
      'AOP Logging',
      'Actuator',
      'JUnit 5',
      'Mockito',
      'Maven',
    ],
    category: 'Payment Gateway',
    role: 'Lập trình viên Backend',
    duration: '05/2026 – 11/2026',
    featured: true,
    highlights: [
      'Triển khai các API thanh toán theo đặc tả TTTT: tạo giao dịch/QR, kiểm tra trạng thái, tra cứu biên lai, vấn tin ngân hàng, hoàn tiền, chi hộ và đối soát',
      'Thiết kế cơ chế idempotency bằng request ID, chống trùng hóa đơn, sinh tài khoản alias bằng Oracle sequence và ràng buộc duy nhất',
      'Tích hợp ESB/Core Banking/Napas/Ebank/Signature Service, xử lý JWT token cache, chữ ký dịch vụ và ký request/response',
      'Áp dụng Strategy + Template Method cho kênh chuyển tiền: SHB nội bộ, Napas và Citad/Kho bạc; hỗ trợ đảo giao dịch khi lỗi tích hợp',
      'Xây dựng cơ chế xử lý lại thông điệp Kafka lỗi, ghi log API bằng AOP, MDC correlation ID, che dữ liệu nhạy cảm và API kiểm tra sức khỏe Actuator',
    ],
  },

  // ---------------------------------------------------------------------------
  // FEATURED PROJECT 3 – IBS Wealth Management (Sinh Lời Tự Động – KHCN & KHDN)
  // ---------------------------------------------------------------------------
  {
    id: 'proj-8',
    slug: 'ibs-wealth-management-sinhloi',
    title: 'IBS - Nền tảng sinh lời tự động',
    description:
      'Hệ thống quản lý sản phẩm tiết kiệm và tính lãi tự động áp dụng cho cả khách hàng cá nhân và khách hàng doanh nghiệp của Ngân hàng SHB, gồm tính lãi hàng ngày, chính sách lãi suất, ưu đãi theo số dư bình quân và tổng hợp lãi dự trả tháng cho doanh nghiệp.',
    longDescription: 'Nền tảng Sinh Lời Tự Động là hệ thống quản lý sản phẩm tiết kiệm và tính lãi tự động của Ngân hàng TMCP Sài Gòn – Hà Nội (SHB), áp dụng cho cả khách hàng cá nhân (sản phẩm tiết kiệm có kỳ hạn) và khách hàng doanh nghiệp (sản phẩm Chứng chỉ Tiền gửi CD). Với khách hàng cá nhân, hệ thống tự động tính lãi hàng ngày cho hợp đồng tiết kiệm, quản lý chính sách lãi suất qua quy trình phê duyệt nhiều cấp và áp dụng ưu đãi lãi suất theo số dư bình quân cho khách hàng thân thiết. Với khách hàng doanh nghiệp, hệ thống bổ sung luồng tính lãi dự chi ngày (daily accrued interest) và luồng tổng hợp lãi dự trả tháng (monthly prepaid interest). Hai luồng khách hàng vận hành song song và cô lập hoàn toàn thông qua các kênh xử lý và vùng dữ liệu riêng biệt, đảm bảo mọi thay đổi hoặc sự cố ở một luồng không ảnh hưởng đến luồng còn lại. Trong dự án này, tôi đảm nhận vai trò kỹ sư backend chính: (1) Xây dựng hệ thống quản lý chính sách lãi suất với quy trình tạo – phê duyệt – ban hành nhiều cấp; (2) Tham gia tái cấu trúc toàn bộ pipeline tính lãi hàng ngày giúp xử lý hiệu quả và ổn định hơn, đồng thời thiết kế cơ chế chuyển đổi có thể quay lại phiên bản cũ bất kỳ lúc nào; (3) Tích hợp cơ chế phối hợp xử lý phân tán với khóa tạm thời có thời hạn và kiểm tra trùng lặp hai lớp, kèm hệ thống giám sát và tự động xử lý lỗi đảm bảo vận hành liên tục 24/7; (4) Viết bộ tài liệu nghiệp vụ và kỹ thuật backend với hơn 40 luồng xử lý được mô tả bằng sơ đồ trực quan, phục vụ đào tạo nhân sự mới và bàn giao giữa các đội phát triển.',
    thumbnail: '/projects/ibs-wealth-thumb.jpg',
    images: [],
    technologies: [
      'Java 17',
      'Spring Boot 3',
      'Spring Data JPA',
      'Oracle Database',
      'PL/SQL',
      'Stored Procedures',
      'Apache Kafka',
      'Quartz Scheduler',
      'Redis',
      'Microservices',
      'Event-Driven Architecture',
      'Docker',
      'Kubernetes',
      'GitLab CI/CD',
    ],
    category: 'Tài chính – Ngân hàng',
    role: 'Lập trình viên Backend',
    duration: '07/2026 – 10/2026',
    featured: true,
    highlights: [
      'Phát triển nền tảng Sinh Lời Tự Động cho cả khách hàng cá nhân (tính lãi sản phẩm tiết kiệm, ưu đãi lãi suất theo số dư bình quân) và khách hàng doanh nghiệp (tính lãi Chứng chỉ Tiền gửi, tổng hợp lãi dự trả tháng)',
      'Tham gia tái cấu trúc pipeline tính lãi hàng ngày của nền tảng Sinh Lời giúp xử lý hiệu quả và ổn định hơn; thiết kế cơ chế chuyển đổi có thể quay lại phiên bản cũ bất kỳ lúc nào mà không cần cập nhật hệ thống',
      'Xây dựng hệ thống quản lý chính sách lãi suất với quy trình tạo – phê duyệt – ban hành nhiều cấp, đảm bảo kiểm soát rủi ro và tính liên tục của nghiệp vụ',
      'Xây dựng luồng tổng hợp lãi dự trả tháng tự động cho khách hàng doanh nghiệp, đảm bảo dữ liệu lãi tổng hợp luôn sẵn sàng cho nghiệp vụ chi trả',
      'Tích hợp cơ chế giám sát và tự động xử lý lỗi cho hệ thống tính lãi, tự động thử lại các giao dịch tính toán bị lỗi và cung cấp công cụ cho phép vận hành viên xử lý thủ công khi cần, đảm bảo hệ thống vận hành liên tục 24/7',
      'Viết kịch bản xử lý dữ liệu lịch sử giúp tính toán lại số dư bình quân cho toàn bộ khách hàng đang tham gia chương trình, đảm bảo triển khai go-live an toàn và chính xác',
      'Viết tài liệu nghiệp vụ và tài liệu kỹ thuật chi tiết backend của nền tảng Sinh Lời, mô tả hơn 40 luồng xử lý bằng sơ đồ trực quan, phục vụ đào tạo nhân sự mới và bàn giao giữa các đội phát triển',
    ],
  },

  // ---------------------------------------------------------------------------
  // FEATURED PROJECT 2 – SHB SAHA Mobile Banking Cambodia
  // ---------------------------------------------------------------------------
  {
    id: 'proj-2',
    slug: 'shb-saha-mobile-banking-cambodia',
    title: 'SHB SAHA Mobile Banking – Campuchia',
    description:
      'Nền tảng Mobile Banking cho thị trường Campuchia với 3 microservices Spring Boot: Identity, Account và Fund Transfer.',
    longDescription: `SHB SAHA Mobile Banking Campuchia là hệ thống backend mobile banking phục vụ thị trường Campuchia. Hệ thống gồm Identity Service, Account Service và Fund Transfer Service, xử lý đăng nhập, quản lý thiết bị, OTP/SMS, session Redis, tài khoản CASA, người thụ hưởng, lịch sử giao dịch, tỷ giá và chuyển tiền. Backend tích hợp Oracle Core Banking/EBANK qua stored procedures, ánh xạ REF CURSOR, TCP Core Banking và HTTP client liên service. Hệ thống hỗ trợ đa ngôn ngữ tiếng Anh/Khmer/Việt và nghiệp vụ tiền tệ USD/KHR.`,
    thumbnail: '/projects/shb-saha-thumb.jpg',
    images: [],
    technologies: [
      'Java 17',
      'Spring Boot 3',
      'Spring Security',
      'Oracle DB',
      'PL/SQL',
      'JdbcTemplate',
      'Redis',
      'JWT (Nimbus JOSE)',
      'RSA',
      'SMS OTP',
      'Spring Integration TCP',
      'MapStruct',
      'Docker',
      'Maven',
      'OpenAPI',
      'i18n EN/KM/VI',
    ],
    category: 'Tài chính – Ngân hàng',
    role: 'Lập trình viên Backend',
    duration: '01/2026 – 06/2026',
    featured: true,
    highlights: [
      'Phát triển luồng xác thực/phiên/thiết bị với JWT, refresh token, Redis session, ràng buộc thiết bị, khóa đăng nhập và trusted-device OTP',
      'Xây dựng OTP/SMS service cho xác thực thiết bị và xác nhận chuyển tiền, có thời hạn, số lần thử lại, giới hạn gửi lại và ghi log đã che dữ liệu',
      'Tích hợp Oracle Core Banking/EBANK bằng stored procedures, REF CURSOR, reusable executor và ánh xạ response chuẩn ngân hàng',
      'Thiết kế xử lý chuyển tiền bằng Strategy pattern cho self-transfer và intra-bank transfer, gồm kiểm tra tài khoản, FX, OTP và hạch toán Core',
      'Chuẩn hóa hợp đồng lỗi, thông báo đa ngôn ngữ EN/KM/VI, ánh xạ DTO bằng MapStruct và cache Redis cho dữ liệu ngân hàng',
    ],
  },

  // ---------------------------------------------------------------------------
  // FEATURED PROJECT 3 – SHB Debit Collection Portal
  // ---------------------------------------------------------------------------
  {
    id: 'proj-3',
    slug: 'shb-debit-collection-portal',
    title: 'SHB Debit Collection Portal – Xử Lý Nợ & Thanh Lý Tài Sản',
    description:
      'Nền tảng microservices phục vụ nghiệp vụ xử lý nợ, thanh lý tài sản và quản trị nội dung website của SHB.',
    longDescription: `SHB Debit Collection Portal là hệ thống microservices phục vụ nghiệp vụ xử lý nợ và thanh lý tài sản. Hệ thống cung cấp API public cho khách hàng tra cứu tài sản, đăng ký quan tâm, xem tin tức/thông báo/banner và tải file đính kèm; đồng thời cung cấp API quản trị cho nhân viên ngân hàng quản lý tài sản, danh mục, nội dung website, quy trình phê duyệt, tải file lên và xuất báo cáo. Kiến trúc gồm Gateway, Eureka, dịch vụ tài sản, dịch vụ cấu hình/thông báo và dịch vụ file/báo cáo, triển khai với PostgreSQL, Redis, MinIO, Keycloak, Docker/Kubernetes và GitLab CI.`,
    thumbnail: '/projects/shb-debit-thumb.jpg',
    images: [],
    technologies: [
      'Java 17',
      'Spring Boot',
      'Spring Cloud Gateway',
      'Eureka',
      'OpenFeign',
      'Keycloak OIDC',
      'PostgreSQL',
      'Redis',
      'Bucket4j',
      'Resilience4j',
      'MinIO',
      'Apache POI',
      'Tika',
      'iText',
      'MapStruct',
      'Microservices',
      'Docker',
      'Kubernetes',
    ],
    category: 'Tài chính – Ngân hàng',
    role: 'Lập trình viên Backend',
    duration: '11/2025 – 01/2026',
    featured: true,
    highlights: [
      'Xây dựng Spring Cloud Gateway với xác thực JWT qua Keycloak, chính sách công khai/quản trị, giới hạn tần suất bằng Redis/Bucket4j và Resilience4j',
      'Triển khai API tài sản: tìm kiếm/chi tiết công khai, CRUD quản trị, bộ lọc nâng cao, quy trình phê duyệt, file đính kèm và theo dõi lượt xem',
      'Thiết kế Maker-Checker workflow cho thông báo/nội dung với audit trail và kiểm soát phân tách nhiệm vụ',
      'Tích hợp lưu trữ đối tượng MinIO, lưu siêu dữ liệu, tải lên nhiều phần, xóa hàng loạt và sinh presigned URL',
      'Xây dựng nhập/xuất Excel, chiến lược báo cáo, Redis cache và cơ chế vô hiệu hóa cache, cấu hình triển khai Kubernetes/GitLab CI',
    ],
  },

  // ---------------------------------------------------------------------------
  // PROJECT 4 – CMV MBBank
  // ---------------------------------------------------------------------------
  {
    id: 'proj-4',
    slug: 'cmv-mbbank',
    title: 'Collateral Management & Valuation (CMV) – MBBank',
    description:
      'Hệ thống thẩm định và quản lý tài sản thế chấp ngân hàng MBBank theo kiến trúc Microservices, tích hợp AI và Kafka.',
    longDescription: `CMV (Collateral Management & Valuation) là hệ thống phục vụ nghiệp vụ thẩm định và quản lý tài sản thế chấp tại MBBank. Hệ thống được xây dựng theo kiến trúc Microservices và Event-Driven Architecture với Apache Kafka, đáp ứng các yêu cầu nghiệp vụ phức tạp của quy trình tín dụng và thẩm định tài sản ngân hàng, đảm bảo hiệu năng cao và tiêu chuẩn bảo mật nghiêm ngặt. Hệ thống tích hợp AI Platform để tự động trích xuất dữ liệu từ hồ sơ pháp lý và hình ảnh, phát hiện trùng lặp tài sản; đồng thời tích hợp với kho hàng CMS thông qua Kafka để xử lý bất đồng bộ. API được quản lý qua Apigee Gateway với RSA Encryption cho trao đổi dữ liệu bảo mật; luồng ETL dùng Pentaho PDI để đồng bộ dữ liệu sang hệ thống OCB (S600); giám sát vận hành bằng ELK Stack.`,
    thumbnail: '/projects/cmv-thumb.jpg',
    images: [],
    technologies: [
      'Spring Boot',
      'ReactJS',
      'Apache Kafka',
      'OracleDB',
      'Redis',
      'Apigee API Gateway',
      'RSA Encryption',
      'Pentaho PDI',
      'ELK Stack',
      'Microservices',
      'Docker',
    ],
    category: 'Tài chính – Ngân hàng',
    role: 'Lập trình viên Full Stack',
    duration: '05/2023 – 10/2025',
    featured: false,
    highlights: [
      'Tham gia phát triển và vận hành hệ thống Microservices phục vụ quy trình tín dụng và thẩm định tài sản của ngân hàng, đáp ứng yêu cầu nghiệp vụ phức tạp với tiêu chuẩn cao về hiệu năng và bảo mật',
      'Tích hợp với hệ thống AI để thực hiện bóc tách dữ liệu từ hồ sơ pháp lý và hình ảnh, giúp giảm thiểu quá trình nhập liệu của RM (Relationship Manager); đồng thời phát hiện trùng lặp hình ảnh tài sản, tăng tính minh bạch cho báo cáo thẩm định và nâng cao khả năng phát hiện gian lận',
      'Thiết kế và triển khai kiến trúc Event-Driven: tích hợp hệ thống thẩm định tài sản (CMV) với kho hàng CMS qua Apache Kafka để xử lý bất đồng bộ, giúp giảm đáng kể thời gian phản hồi và nâng cao độ ổn định cho hệ thống',
      'Xây dựng và bảo mật API cung cấp cho đối tác bên ngoài ngân hàng qua Apigee Gateway, áp dụng chính sách bảo mật và kiểm soát truy cập chặt chẽ; tích hợp RSA Encryption cho trao đổi file và dữ liệu nhạy cảm',
      'Xây dựng và tối ưu luồng ETL bằng Pentaho PDI để đồng bộ dữ liệu cấu hình và bảng giá từ hệ thống CMV sang hệ thống OCB (S600), giải quyết các bài toán biến đổi dữ liệu phức tạp và đảm bảo tính nhất quán giữa hai hệ thống',
      'Phụ trách phát triển các phân hệ nghiệp vụ cốt lõi, bao gồm: quy trình thẩm định tài sản; phân hệ định giá lại tài sản (hỗ trợ cả luồng tự động và luồng chuyên gia thẩm định); phân hệ định giá tài sản hợp thửa (gộp nhiều tài sản con thành một thực thể thống nhất); phân hệ quản lý tài sản hàng hoá với quy trình kiểm kê và tích hợp dữ liệu thời gian thực từ kho CMS; kho giá chung và kho giá cụ thể phục vụ tư vấn giá',
    ],
  },

  // ---------------------------------------------------------------------------
  // PROJECT 5 – MyBV Life
  // ---------------------------------------------------------------------------
  {
    id: 'proj-5',
    slug: 'mybv-life',
    title: 'MyBV Life – Nền tảng bảo hiểm trực tuyến',
    description:
      'Nền tảng bảo hiểm trực tuyến của Bảo Việt Nhân Thọ với API thanh toán Napas, hợp đồng điện tử và tích hợp hệ thống lõi IMS.',
    longDescription: `MyBV Life là nền tảng bảo hiểm trực tuyến của Bảo Việt Nhân Thọ. Backend xử lý API nghiệp vụ tài chính - bảo hiểm, bao gồm thanh toán qua Napas Gateway, hợp đồng điện tử, đồng bộ dữ liệu với hệ thống lõi IMS và đối tác DCS. Công việc tập trung vào thiết kế API, xử lý giao dịch, tối ưu truy vấn và đảm bảo an toàn/toàn vẹn dữ liệu.`,
    thumbnail: '/projects/mybv-thumb.jpg',
    images: [],
    technologies: ['Spring Boot', 'AOP', 'Hibernate', 'Oracle', 'Napas Gateway'],
    category: 'Bảo hiểm',
    role: 'Lập trình viên Backend',
    duration: '11/2022 – 05/2023',
    featured: false,
    highlights: [
      'Xây dựng API thanh toán hợp đồng bảo hiểm qua Napas Gateway',
      'Thiết kế API giao nhận hợp đồng điện tử và đồng bộ với hệ thống lõi IMS',
      'Tối ưu truy vấn và đồng bộ hóa dữ liệu hóa đơn với hệ thống đối tác DCS',
      'Đảm bảo tính toàn vẹn, bảo mật và an toàn dữ liệu trong nghiệp vụ tài chính - bảo hiểm',
    ],
  },

  // ---------------------------------------------------------------------------
  // PROJECT 6 – Veritas
  // ---------------------------------------------------------------------------
  {
    id: 'proj-6',
    slug: 'veritas-clinic',
    title: 'Veritas – Hệ thống quản lý phòng khám thẩm mỹ',
    description:
      'Hệ thống quản lý phòng khám thẩm mỹ cho khách hàng Nhật Bản: đặt lịch khám, phân công bác sĩ và quản lý lịch hẹn.',
    thumbnail: '/projects/veritas-thumb.jpg',
    images: [],
    technologies: ['Spring Boot', 'MyBatis', 'PostgreSQL', 'JSP', 'JavaScript', 'jQuery'],
    category: 'Nhật Bản',
    role: 'Lập trình viên Full Stack',
    duration: '03/2022 – 11/2022',
    featured: false,
    highlights: [
      'Phát triển module đặt lịch khám, phân công bác sĩ và quản lý lịch hẹn',
      'Tối ưu hiệu năng SQL và xử lý yêu cầu thay đổi dữ liệu từ khách hàng Nhật Bản',
      'Làm việc theo Agile, chú trọng tính ổn định, kỷ luật và chất lượng bàn giao',
    ],
  },

  // ---------------------------------------------------------------------------
  // PROJECT 7 – Hywork
  // ---------------------------------------------------------------------------
  {
    id: 'proj-7',
    slug: 'hywork',
    title: 'Hywork – Hệ thống đặt chỗ làm việc',
    description:
      'Hệ thống đặt chỗ làm việc và đồng bộ nhân sự từ AMIS cho khách hàng Nhật Bản.',
    thumbnail: '/projects/hywork-thumb.jpg',
    images: [],
    technologies: ['Spring Boot', 'Hibernate', 'Thymeleaf', 'MySQL'],
    category: 'Nhật Bản',
    role: 'Lập trình viên Full Stack',
    duration: '11/2021 – 03/2022',
    featured: false,
    highlights: [
      'Phát triển tính năng quản lý chỗ ngồi và đồng bộ nhân sự từ AMIS',
      'Xây dựng báo cáo thống kê sử dụng, xuất Excel phục vụ quản lý vận hành',
    ],
  },
];

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Get featured projects
 */
export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

/**
 * Get project by slug
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/**
 * Get projects by category
 */
export function getProjectsByCategory(category: string): Project[] {
  if (category === 'All') return projects;
  return projects.filter((project) => project.category === category);
}

/**
 * Get all unique technologies used across projects
 */
export function getAllProjectTechnologies(): string[] {
  const techSet = new Set<string>();
  projects.forEach((project) => {
    project.technologies.forEach((tech) => techSet.add(tech));
  });
  return Array.from(techSet).sort();
}

/**
 * Get project count by category
 */
export function getProjectCountByCategory(): Record<string, number> {
  const counts: Record<string, number> = { All: projects.length };

  projectCategories.slice(1).forEach((category) => {
    counts[category] = projects.filter((p) => p.category === category).length;
  });

  return counts;
}

/**
 * Search projects by title, description, or technology
 */
export function searchProjects(query: string): Project[] {
  const lowerQuery = query.toLowerCase();
  return projects.filter(
    (project) =>
      project.title.toLowerCase().includes(lowerQuery) ||
      project.description.toLowerCase().includes(lowerQuery) ||
      project.technologies.some((tech) =>
        tech.toLowerCase().includes(lowerQuery)
      )
  );
}

/**
 * Get related projects (same category, excluding current)
 */
export function getRelatedProjects(
  currentSlug: string,
  limit: number = 3
): Project[] {
  const current = getProjectBySlug(currentSlug);
  if (!current) return [];

  return projects
    .filter((p) => p.slug !== currentSlug && p.category === current.category)
    .slice(0, limit);
}
