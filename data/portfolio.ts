export type Lang = "en" | "vi";

export type ProjectSection = {
  title: string;
  body: string[];
  bullets?: string[];
};

export type ProjectQuickFacts = {
  role: string;
  timeline: string;
  team: string;
  impact: string;
};

export type ProjectMedia = {
  src: string;
  alt: string;
  label: string;
  caption: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  type: string;
  meta: string;
  summary: string;
  decision: string;
  evidence: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  gallery: ProjectMedia[];
  technologies: string[];
  links: { label: string; href: string }[];
  liveNote?: string;
  quickFacts: ProjectQuickFacts;
  sections: ProjectSection[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  product: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  technologies: string[];
};

export const uiCopy: Record<
  Lang,
  {
    skipToContent: string;
    nav: {
      about: string;
      experience: string;
      projects: string;
      skills: string;
      contact: string;
    };
    actions: {
      downloadResume: string;
      quickMenu: string;
      readCaseStudy: string;
      repository: string;
      backToPortfolio: string;
      emailMe: string;
      copyEmail: string;
      copiedEmail: string;
      github: string;
      linkedin: string;
      returnHome: string;
      openMenu: string;
      closeMenu: string;
    };
    sections: {
      education: string;
      certification: string;
      experienceTitle: string;
      experienceSubtitle: string;
      projectsTitle: string;
      projectsSubtitle: string;
      keyDecisionLabel: string;
      skillsTitle: string;
      skillsSubtitle: string;
      contactTitle: string;
      contactBody: string;
    };
    caseStudy: {
      role: string;
      timeline: string;
      team: string;
      keyEvidence: string;
      technologyStack: string;
      onThisPage: string;
      nextCaseStudy: string;
      galleryAria: string;
    };
    quickMenu: {
      dialogLabel: string;
      placeholder: string;
      emptyPrefix: string;
      sectionHint: string;
      caseStudyHint: string;
      resumeLabel: string;
      resumeHint: string;
      copyEmailLabel: string;
      copiedNotice: string;
      githubLabel: string;
      linkedinLabel: string;
      footerLeft: string;
      footerRight: string;
    };
    notFound: {
      title: string;
      body: string;
    };
  }
> = {
  en: {
    skipToContent: "Skip to content",
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    actions: {
      downloadResume: "Download Resume",
      quickMenu: "Quick Menu",
      readCaseStudy: "Read Case Study",
      repository: "Repository",
      backToPortfolio: "Back to Portfolio",
      emailMe: "Email Me",
      copyEmail: "Copy email",
      copiedEmail: "Copied email",
      github: "GitHub",
      linkedin: "LinkedIn",
      returnHome: "Return home",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    sections: {
      education: "Education",
      certification: "Certification",
      experienceTitle: "Experience",
      experienceSubtitle: "Engineering and cross-platform validation on a live EV ride-hailing ecosystem.",
      projectsTitle: "Selected Projects",
      projectsSubtitle:
        "Deployed full-stack systems and frontend showcases built across backend architecture, UI engineering, AI workflows, and automated verification.",
      keyDecisionLabel: "Key decision: ",
      skillsTitle: "Engineering Toolkit",
      skillsSubtitle: "Technologies used across production builds, AWS infrastructure, and automated test suites.",
      contactTitle: "Let's build reliable software.",
      contactBody:
        "Currently open to Fresher and Junior Software Engineering, Backend, Frontend, Full-Stack, or QA opportunities in Ho Chi Minh City or remote.",
    },
    caseStudy: {
      role: "Role",
      timeline: "Timeline",
      team: "Team",
      keyEvidence: "Key Evidence",
      technologyStack: "Technology Stack",
      onThisPage: "On This Page",
      nextCaseStudy: "Next Case Study",
      galleryAria: "Project screenshot gallery",
    },
    quickMenu: {
      dialogLabel: "Quick Menu",
      placeholder: "Jump to project, section, resume, GitHub, or LinkedIn...",
      emptyPrefix: "No matching item found for",
      sectionHint: "Section",
      caseStudyHint: "Case Study",
      resumeLabel: "Download Resume (PDF)",
      resumeHint: "1-page ATS CV",
      copyEmailLabel: "Copy Email",
      copiedNotice: "Email copied to clipboard",
      githubLabel: "Open GitHub Profile",
      linkedinLabel: "Open LinkedIn Profile",
      footerLeft: "Arrow keys to navigate, Enter to select",
      footerRight: "Esc to close",
    },
    notFound: {
      title: "This page isn't here.",
      body: "The project may have moved, or the address may be incorrect.",
    },
  },
  vi: {
    skipToContent: "Chuyển đến nội dung chính",
    nav: {
      about: "Giới thiệu",
      experience: "Kinh nghiệm",
      projects: "Dự án",
      skills: "Kỹ năng",
      contact: "Liên hệ",
    },
    actions: {
      downloadResume: "Tải CV",
      quickMenu: "Menu nhanh",
      readCaseStudy: "Xem chi tiết",
      repository: "Mã nguồn",
      backToPortfolio: "Về trang chủ",
      emailMe: "Gửi Email",
      copyEmail: "Sao chép email",
      copiedEmail: "Đã sao chép",
      github: "GitHub",
      linkedin: "LinkedIn",
      returnHome: "Về trang chủ",
      openMenu: "Mở menu điều hướng",
      closeMenu: "Đóng menu điều hướng",
    },
    sections: {
      education: "Học vấn",
      certification: "Chứng chỉ",
      experienceTitle: "Kinh nghiệm",
      experienceSubtitle: "Phát triển tính năng và kiểm chứng đa phân hệ trên nền tảng gọi xe điện thực tế.",
      projectsTitle: "Dự án tiêu biểu",
      projectsSubtitle:
        "Các hệ thống full-stack và sản phẩm frontend đã triển khai, kết hợp kiến trúc backend, kỹ thuật giao diện, luồng AI và kiểm thử tự động.",
      keyDecisionLabel: "Quyết định kỹ thuật: ",
      skillsTitle: "Công nghệ sử dụng",
      skillsSubtitle: "Công nghệ áp dụng trong triển khai thực tế, hạ tầng AWS và kiểm thử tự động.",
      contactTitle: "Sẵn sàng đồng hành cùng đội ngũ kỹ thuật.",
      contactBody:
        "Hiện đang tìm kiếm cơ hội Fresher hoặc Junior Software Engineer (Backend, Frontend, Full-Stack hoặc QA) tại TP. Hồ Chí Minh hoặc làm việc từ xa.",
    },
    caseStudy: {
      role: "Vai trò",
      timeline: "Thời gian",
      team: "Nhóm",
      keyEvidence: "Kết quả chính",
      technologyStack: "Công nghệ",
      onThisPage: "Nội dung",
      nextCaseStudy: "Dự án tiếp theo",
      galleryAria: "Thư viện ảnh dự án",
    },
    quickMenu: {
      dialogLabel: "Menu nhanh",
      placeholder: "Tìm dự án, mục nội dung, CV, GitHub hoặc LinkedIn...",
      emptyPrefix: "Không tìm thấy kết quả cho",
      sectionHint: "Mục",
      caseStudyHint: "Chi tiết dự án",
      resumeLabel: "Tải CV (PDF)",
      resumeHint: "CV 1 trang chuẩn ATS",
      copyEmailLabel: "Sao chép Email",
      copiedNotice: "Đã sao chép email vào clipboard",
      githubLabel: "Mở trang GitHub",
      linkedinLabel: "Mở trang LinkedIn",
      footerLeft: "Dùng phím mũi tên để chọn, Enter để mở",
      footerRight: "Esc để đóng",
    },
    notFound: {
      title: "Không tìm thấy trang này.",
      body: "Dự án có thể đã được di chuyển hoặc đường dẫn chưa chính xác.",
    },
  },
};

export const portfolio = {
  person: {
    name: "Huỳnh Công Ý",
    role: "Full-Stack Software Engineer",
    headline: "Full-stack engineering from architecture to production.",
    subtext:
      "Software Engineering graduate (completed coursework, awaiting graduation) building Java Spring Boot backends, TypeScript/Next.js apps, AWS deployments, and automated test suites.",
    profile:
      "Software Engineering graduate at Industrial University of Ho Chi Minh City (completed all coursework, awaiting graduation) with full-stack development experience across Java 17/21, Spring Boot 3/4, NestJS, TypeScript, React, Next.js, PostgreSQL (pgvector), Redis, Docker, and AWS EC2/ECR deployment. Experienced shipping end-to-end features, AI/MCP workflows, and automated test suites across backend, frontend, and production infrastructure.",
    availability: "Open to Fresher and Junior Software Engineering (Backend, Frontend, Full-Stack, QA) roles.",
    location: "Ho Chi Minh City, Vietnam",
    email: "huynhcongy2004@gmail.com",
    phone: "0766 923 478",
    github: "https://github.com/congy1344",
    linkedin: "https://www.linkedin.com/in/huynh-cong-y",
    portfolioUrl: "https://huynhcongy-portfolio.vercel.app/",
    resume: "/resume.pdf",
  },
  experience: [
    {
      role: "Software Engineering Intern",
      company: "F5 Online Trading Technology Co., Ltd.",
      product: "idi EV Ride-Hailing Ecosystem",
      period: "Sep 2026 - Dec 2026",
      location: "Ho Chi Minh City, Vietnam",
      summary:
        "Contributed to building and validating core ride-hailing features across the idi ecosystem (NestJS backend with Prisma, PostgreSQL, Redis, Flutter mobile apps, and Next.js Web Admin).",
      bullets: [
        "Ride booking and trip lifecycle: Built and verified instant and scheduled booking flows and trip state synchronization across Customer App, Driver App, and Web Admin, preventing duplicate booking race conditions and invalid past-time schedules.",
        "iKM prepaid wallet and SePay QR payments: Implemented and validated iKM package purchase/redemption logic, daily usage limits, split-balance payments, and SePay QR transaction handling to keep wallet states consistent under network drops.",
        "Progressive fare pricing and regional fleets: Worked on distance-tier fare configurations, vehicle tier mapping, and zone-based driver dispatch rules across backend APIs and the Web Admin portal.",
      ],
      technologies: [
        "NestJS",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Redis",
        "Next.js",
        "Flutter",
        "Integration Testing",
      ],
    },
  ] satisfies ExperienceItem[],
  education: {
    school: "Industrial University of Ho Chi Minh City (IUH)",
    program: "B.Eng. in Software Engineering",
    period: "2022 - 2026",
    status: "Completed all coursework, awaiting graduation",
  },
  certification: {
    name: "Gemini Certified Student - University",
    issuer: "Google for Education",
    period: "Dec 2025 - Dec 2028",
  },
  skills: [
    {
      area: "Languages",
      items: ["Java (17, 21)", "TypeScript", "JavaScript", "SQL"],
    },
    {
      area: "Backend & APIs",
      items: [
        "Spring Boot (3, 4)",
        "Spring Security (JWT, BCrypt)",
        "Spring Data JPA",
        "NestJS",
        "Prisma",
        "REST APIs",
        "Swagger / OpenAPI",
        "Flyway",
        "JavaParser",
      ],
    },
    {
      area: "Frontend",
      items: [
        "React",
        "Next.js",
        "Vite",
        "Tailwind CSS",
        "TanStack Query",
        "HTML5 / CSS3",
        "SCSS (BEM)",
        "Vanilla JS (ES6)",
        "Design Systems & Tokens",
        "CSS Grid / Flexbox / Container Queries",
        "Motion & Micro-Interactions",
        "WCAG & Keyboard Accessibility",
        "Responsive & Accessible UI",
      ],
    },
    {
      area: "Data, AI & Infra",
      items: [
        "PostgreSQL",
        "pgvector (HNSW)",
        "Redis",
        "Docker & Sandbox",
        "AWS (EC2, ECR, SSM, Caddy)",
        "GitHub Actions CI/CD",
        "Prometheus / Grafana",
        "OpenAI, Claude & Gemini APIs",
        "MCP SDK",
      ],
    },
    {
      area: "Testing & Quality",
      items: [
        "JUnit 5",
        "Mockito",
        "MockMvc",
        "Testcontainers",
        "Vitest",
        "React Testing Library",
        "Playwright E2E",
        "k6",
        "JaCoCo",
        "Postman",
      ],
    },
  ],
};

const portfolioVi = {
  person: {
    ...portfolio.person,
    role: "Kỹ sư Phần mềm Full-Stack",
    headline: "Xây dựng hệ thống full-stack từ kiến trúc đến vận hành thực tế.",
    subtext:
      "Kỹ sư Kỹ thuật Phần mềm (đã hoàn thành toàn bộ chương trình học, đang chờ xét tốt nghiệp), phát triển backend Java Spring Boot, ứng dụng TypeScript/Next.js, triển khai AWS và kiểm thử tự động.",
    profile:
      "Đã hoàn thành toàn bộ chương trình ngành Kỹ thuật Phần mềm tại Đại học Công nghiệp TP. Hồ Chí Minh (IUH), đang chờ tốt nghiệp. Có kinh nghiệm thực tập doanh nghiệp trên hệ sinh thái gọi xe điện 3 phân hệ và thực chiến phát triển sản phẩm hoàn chỉnh với Java 17/21, Spring Boot 3/4, NestJS, TypeScript, React, Next.js, PostgreSQL (pgvector), Redis, Docker và triển khai AWS EC2/ECR.",
    availability: "Sẵn sàng cho các vị trí Fresher và Junior Software Engineer (Backend, Frontend, Full-Stack, QA).",
    location: "TP. Hồ Chí Minh, Việt Nam",
  },
  experience: [
    {
      role: "Thực tập sinh Kỹ thuật Phần mềm (Software Engineering Intern)",
      company: "Công ty TNHH Công nghệ Thương mại Trực tuyến F5",
      product: "Hệ sinh thái gọi xe điện idi",
      period: "09/2026 - 12/2026",
      location: "TP. Hồ Chí Minh, Việt Nam",
      summary:
        "Tham gia phát triển và kiểm chứng các chức năng nghiệp vụ cốt lõi trên hệ sinh thái idi (backend NestJS/Prisma/PostgreSQL/Redis, ứng dụng Flutter Khách hàng/Tài xế và Web Admin Next.js).",
      bullets: [
        "Đặt xe và vòng đời chuyến đi: Tham gia xây dựng và kiểm chứng luồng đặt xe tức thời, đặt lịch trước và đồng bộ trạng thái chuyến đi giữa App Khách hàng, App Tài xế và Web Admin, ngăn chặn lỗi gửi trùng yêu cầu và đặt lịch trong quá khứ.",
        "Ví trả trước iKM và thanh toán QR SePay: Thực hiện và rà soát nghiệp vụ mua/sử dụng gói cước iKM, giới hạn lượt dùng theo ngày, thanh toán kết hợp và giao dịch QR SePay nhằm đảm bảo nhất quán số dư khi mất kết nối mạng.",
        "Bảng cước lũy tiến và đội xe khu vực: Tham gia xử lý cấu hình giá cước theo bậc quãng đường, phân hạng xe và quy tắc điều phối tài xế theo khu vực trên backend API và Web Admin.",
      ],
      technologies: [
        "NestJS",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Redis",
        "Next.js",
        "Flutter",
        "Kiểm thử tích hợp",
      ],
    },
  ] satisfies ExperienceItem[],
  education: {
    school: "Đại học Công nghiệp TP. Hồ Chí Minh (IUH)",
    program: "Kỹ sư Kỹ thuật Phần mềm",
    period: "2022 - 2026",
    status: "Đã hoàn thành chương trình học, chờ tốt nghiệp",
  },
  certification: {
    name: "Gemini Certified Student - University",
    issuer: "Google for Education",
    period: "12/2025 - 12/2028",
  },
  skills: [
    {
      area: "Ngôn ngữ",
      items: ["Java (17, 21)", "TypeScript", "JavaScript", "SQL"],
    },
    {
      area: "Backend & API",
      items: [
        "Spring Boot (3, 4)",
        "Spring Security (JWT, BCrypt)",
        "Spring Data JPA",
        "NestJS",
        "Prisma",
        "REST APIs",
        "Swagger / OpenAPI",
        "Flyway",
        "JavaParser",
      ],
    },
    {
      area: "Frontend",
      items: [
        "React",
        "Next.js",
        "Vite",
        "Tailwind CSS",
        "TanStack Query",
        "HTML5 / CSS3",
        "SCSS (BEM)",
        "Vanilla JS (ES6)",
        "Design System & Token",
        "CSS Grid / Flexbox / Container Queries",
        "Motion & Micro-Interactions",
        "WCAG & Khả năng truy cập bàn phím",
        "Responsive & Accessible UI",
      ],
    },
    {
      area: "Dữ liệu, AI & Hạ tầng",
      items: [
        "PostgreSQL",
        "pgvector (HNSW)",
        "Redis",
        "Docker & Sandbox",
        "AWS (EC2, ECR, SSM, Caddy)",
        "GitHub Actions CI/CD",
        "Prometheus / Grafana",
        "OpenAI, Claude & Gemini APIs",
        "MCP SDK",
      ],
    },
    {
      area: "Kiểm thử & Chất lượng",
      items: [
        "JUnit 5",
        "Mockito",
        "MockMvc",
        "Testcontainers",
        "Vitest",
        "React Testing Library",
        "Playwright E2E",
        "k6",
        "JaCoCo",
        "Postman",
      ],
    },
  ],
};

export function getPortfolioContent(lang: Lang) {
  return lang === "vi" ? portfolioVi : portfolio;
}

export const projects: Project[] = [
  {
    slug: "greytest",
    title: "GreyTest",
    subtitle: "Grey-box AI QA Agent Platform for Spring Boot",
    type: "Capstone Project & Research",
    meta: "Live on AWS, 91.7%-98.4% test pass rate across 5 Spring Boot projects",
    summary:
      "A deployed grey-box AI QA platform combining JavaParser static analysis, Human-in-the-Loop LLM pipelines, isolated Docker sandbox verification, and JaCoCo service-level coverage for Java Spring Boot.",
    decision:
      "Use human-approved Business Rules as the single test oracle while feeding verified JavaParser AST context and compiling generated Unit Tests per method inside an isolated Docker sandbox.",
    evidence:
      "Live at kltn-greytest.duckdns.org; 100% Requirement Coverage, 91.66%-98.36% test pass rate, and 92.16%-98.64% mutation score across 5 benchmark projects, backed by 2,988 passing automated test runs.",
    image: "/projects/greytest-live-landing.png",
    imageAlt: "GreyTest live web application landing and code analysis view",
    imageWidth: 1600,
    imageHeight: 900,
    gallery: [
      {
        src: "/projects/greytest-live-landing.png",
        alt: "GreyTest live deployed landing page at kltn-greytest.duckdns.org",
        label: "Live Landing",
        caption: "Deployed web application at kltn-greytest.duckdns.org showing Java branch-level test generation.",
        width: 1600,
        height: 900,
      },
      {
        src: "/projects/greytest-analysis-rules.jpg",
        alt: "GreyTest Static Analysis overview and AI Business Rule batch pipeline",
        label: "Static Analysis",
        caption: "AST extraction metrics (10 classes, 19 methods, 12 endpoints) with live AI batch generation progress.",
        width: 2400,
        height: 1350,
      },
      {
        src: "/projects/greytest-unit-test-tree.jpg",
        alt: "GreyTest Unit Test file tree and JUnit 5 code viewer",
        label: "Unit Test Code",
        caption: "Method-indexed JUnit 5 test viewer linking each generated test method back to Business Rule and Test Case.",
        width: 2400,
        height: 1350,
      },
      {
        src: "/projects/greytest-coverage-trace.jpg",
        alt: "GreyTest JaCoCo XML and Service-level coverage metrics",
        label: "Coverage View",
        caption: "JaCoCo Line/Branch coverage (91.3% line, 100% Service branch coverage) and 100% Requirement Coverage.",
        width: 2400,
        height: 1350,
      },
    ],
    technologies: [
      "Java 17",
      "Spring Boot 3",
      "React 18",
      "TypeScript",
      "PostgreSQL",
      "Flyway",
      "JavaParser",
      "Docker Sandbox",
      "AWS EC2/ECR/SSM",
      "Caddy",
      "JUnit 5",
      "Vitest",
    ],
    links: [
      { label: "Live App", href: "https://kltn-greytest.duckdns.org" },
      { label: "Frontend Repository", href: "https://github.com/congy1344/KLTN_26_27_GreyTest_FE" },
      { label: "Backend Repository", href: "https://github.com/congy1344/KLTN_26_27_GreyTest_BE" },
    ],
    quickFacts: {
      role: "Core Full-Stack & DevOps Engineer (124 commits)",
      timeline: "Capstone (2026)",
      team: "2 Engineers",
      impact: "91.7%-98.4% test pass rate, 92.2%-98.6% mutation score",
    },
    sections: [
      {
        title: "Overview",
        body: [
          "GreyTest is a deployed full-stack platform and research framework built for Java Spring Boot projects to bridge pure white-box code analysis and pure black-box requirement testing.",
          "It links source ingestion (ZIP or GitHub), static AST inspection, Business Rule approval, Test Plan and 8-field Test Case generation, JUnit 5 + Mockito code generation, isolated Docker test execution, end-to-end traceability, and Service-level JaCoCo coverage.",
        ],
      },
      {
        title: "My Contributions",
        body: [
          "Across 124 commits spanning the backend (82 commits) and frontend (42 commits), I owned core backend engineering, AI generation optimization, sandbox verification, UX/UI overhaul, and AWS production deployment:",
        ],
        bullets: [
          "Backend foundation & data layer: Bootstrapped Spring Boot 3, designed initial Flyway migrations (V1-V12, scaling to 41 total migrations) and 12 JPA entities/repositories, and built JWT HS256/BCrypt auth, OAuth, SMTP, and VNPay billing packages.",
          "Static analysis & AI pipeline: Built the 6-extractor JavaParser engine (classes, methods, annotations, REST endpoints, Controller-Service, Service-Repository relations), GenerationContextBuilder, Business-Rule test oracle (SOURCE_MISMATCH detection), token/batch auto-resume optimization, and partial regeneration on source updates.",
          "Docker sandbox & coverage: Implemented isolated Docker sandbox execution to compile and verify generated Unit Tests per Test Case method (with automatic re-verification after source updates), plus Service-level JaCoCo XML coverage parsing.",
          "Production hardening & AWS CI/CD: Engineered GitHub Actions pipelines deploying to AWS EC2 via ECR and SSM behind Caddy (kltn-greytest.duckdns.org), alongside WAF proxy rate-limiting and encrypted storage for source files and AI keys.",
          "Frontend UX/UI: Led the frontend redesign covering the landing page, project workspace, Unit Test file-tree explorer, Service-level coverage view, and package quota/billing UI.",
        ],
      },
      {
        title: "System Architecture",
        body: [
          "A React 18, TypeScript, and TanStack Query frontend communicates over documented REST APIs with a layered Spring Boot 3 backend (19 controllers, constructor-injected services, PostgreSQL, and 41 Flyway migrations) served through Caddy on AWS EC2.",
          "Source ingestion preserves existing src/test/java suites as context so generated tests can supplement or improve existing coverage without overwriting user expectations.",
        ],
      },
      {
        title: "Frontend & UI Engineering",
        body: [
          "Beyond the Spring Boot backend, I led the React 18, TypeScript, Tailwind CSS, and MUI workspace redesign to keep complex static-analysis, test-case, and coverage data scannable for engineers.",
        ],
        bullets: [
          "Structured split project navigation connecting ingested source modules, Business Rules, Test Cases, and generated Unit Tests without losing context",
          "Built a method-indexed Unit Test file-tree explorer paired with a syntax-highlighted code viewer (rehype-highlight) for fast inspection",
          "Added live AI batch generation progress feedback, JaCoCo Service-level coverage visualizers, and quota/billing screens backed by 539 passing Vitest frontend test runs",
        ],
      },
      {
        title: "Evaluation & Results",
        body: [
          "In benchmark experiments documented in our thesis across 5 open-source Spring Boot projects (Spring-boot-Banking, course-registration, library-management, car-rental-project, and newbee-mall), GreyTest achieved 100% Requirement Coverage across 20 runs, 91.66%-98.36% generated Unit Test pass rate, and 92.16%-98.64% mutation score.",
          "On system quality, our automated verification suite passed 2,988 executed tests (2,570 backend + 539 frontend total runs, 0 failures) alongside benchmark concurrency tests up to 306.93 req/s at 0% error rate.",
          "Co-authored the research paper: \"GreyTest: A Grey-Box, Human-in-the-Loop AI-Assisted QA Framework for Generating Test Plans, Test Cases, and Unit Tests for Java Spring Boot\" (2026, under revision).",
        ],
      },
      {
        title: "What I Learned",
        body: [
          "Shipping an AI engineering platform to production taught me that deterministic AST context, isolated sandbox verification, strict JSON schemas, and proxy/WAF hardening matter far more than prompt tuning alone.",
        ],
      },
    ],
  },
  {
    slug: "technest",
    title: "TechNest",
    subtitle: "High-Concurrency Tech E-Commerce Platform",
    type: "Personal Full-Stack & Concurrency Project",
    meta: "Live on Vercel & Render, Redis Lua gate, -81.8% median latency in k6",
    summary:
      "Full-stack tech storefront built with Spring Boot 4 and Next.js 16 featuring a two-layer Redis Lua + PostgreSQL flash-sale defense, real-time SSE stock updates, Vietnamese full-text search, VNPay sandbox payments, and admin analytics.",
    decision:
      "Offload sold-out flash-sale rejections to an atomic Redis Lua gate before acquiring a HikariCP connection, backed by PostgreSQL conditional SQL updates, deterministic lock ordering, and CHECK constraints.",
    evidence:
      "Live at tech-nest-beige.vercel.app; 282 automated tests (146 Testcontainers backend, 133 Vitest, 3 Playwright E2E) and k6 500-VU rush benchmark cutting median latency 81.8% (730.45ms to 132.64ms) with 0 oversells and 0 5xx.",
    image: "/projects/technest-home.png",
    imageAlt: "TechNest Apple-inspired storefront homepage with frosted navigation, parchment hero, and product showcase",
    imageWidth: 1440,
    imageHeight: 1050,
    gallery: [
      {
        src: "/projects/technest-home.png",
        alt: "TechNest storefront home page displaying hero showcase, policy cards, and active flash sale",
        label: "Storefront Home",
        caption: "Apple Store-inspired gallery storefront featuring frosted navigation, alternating light/black bands, and curated hardware showcases.",
        width: 1440,
        height: 1050,
      },
      {
        src: "/projects/technest-catalog.png",
        alt: "TechNest catalog page with brand filters, price presets, and 50 hardware products",
        label: "Catalog & Filters",
        caption: "Faceted product catalog with brand checkboxes, price range presets, and Vietnamese FTS search.",
        width: 1440,
        height: 1050,
      },
      {
        src: "/projects/technest-detail.png",
        alt: "TechNest product detail page showing variant picker and real-time SSE flash sale box",
        label: "Product & Flash Sale",
        caption: "Stock-aware variant selector paired with the real-time SSE flash sale purchase box and slot meter.",
        width: 1440,
        height: 1050,
      },
      {
        src: "/projects/technest-admin.png",
        alt: "TechNest admin dashboard displaying delivered revenue chart, top SKUs, and low-stock alerts",
        label: "Admin Dashboard",
        caption: "Operations console with daily/monthly delivered revenue charts, top-selling variants, and low-stock alerts.",
        width: 1440,
        height: 1050,
      },
      {
        src: "/projects/technest-mobile.png",
        alt: "TechNest mobile storefront view at 390x844 viewport with responsive header, hero, and featured product card",
        label: "Mobile View",
        caption: "Mobile-first storefront layout at 390×844 featuring compact header actions, balanced hero typography, and live pricing.",
        width: 390,
        height: 844,
      },
    ],
    technologies: [
      "Java 21",
      "Spring Boot 4",
      "Next.js 16",
      "TypeScript",
      "PostgreSQL 16",
      "Redis 7",
      "Flyway",
      "OpenAPI",
      "Prometheus & Grafana",
      "Testcontainers",
      "Vitest",
      "Playwright",
      "k6",
      "Docker",
    ],
    links: [
      { label: "Live App", href: "https://tech-nest-beige.vercel.app/" },
      { label: "GitHub Repository", href: "https://github.com/congy1344/TechNest" },
    ],
    liveNote:
      "Live demo uses a Render Free backend (sleeps after 15 min idle). First load may take 30–60s to wake up — please wait a moment or refresh once if it times out.",
    quickFacts: {
      role: "Solo Full-Stack & Performance Engineer",
      timeline: "Personal Build (2026)",
      team: "Solo",
      impact: "0 oversells in 500-VU k6 rush, -81.8% median latency, 282 CI tests",
    },
    sections: [
      {
        title: "Overview",
        body: [
          "TechNest is a full-stack e-commerce platform for laptops, phones, and accessories engineered around predictable correctness under flash-sale burst traffic.",
          "It spans accent-insensitive Vietnamese search, guest-to-user cart merging, VNPay sandbox payment integration with automatic 15-minute expiry restocking, real-time SSE slot updates, verified-purchase reviews, and an operations admin console.",
        ],
      },
      {
        title: "Architecture & Key Decisions",
        body: [
          "A Spring Boot 4 REST API backs a Next.js 16 App Router storefront deployed on Vercel using same-origin /api/* and SSE rewrites with a typed OpenAPI client.",
          "To prevent connection-pool exhaustion during flash-sale spikes without sacrificing database invariants, contention handling is split into two layers:",
        ],
        bullets: [
          "Two-layer flash-sale defense: An atomic Redis Lua gate (flash_sale_reserve.lua) short-circuits sold-out and per-user over-limit requests at HTTP 409 before opening a JDBC transaction, backed by authoritative PostgreSQL conditional SQL updates, deterministic lock ordering, CHECK (sold <= quota), and graceful fallback if Redis is down",
          "Real-time SSE & Vietnamese search: Live remaining-slot updates stream to the storefront via Server-Sent Events, while catalog queries use PostgreSQL unaccent + tsvector GIN indexing alongside JSONB attribute facets",
          "Idempotent orders & VNPay IPN: Checkout enforces clientRequestId idempotency, row-locked HMAC-SHA512 VNPay IPN verification, and scheduled expiry cancellation restoring both DB stock and Redis Lua counters",
          "Security & auth: 15-minute JWT access tokens, httpOnly refresh-token rotation with family revocation on replay, and distributed Redis login rate limiting",
        ],
      },
      {
        title: "Frontend & UI Engineering",
        body: [
          "The storefront pairs an Apple Store-inspired light/dark Design System with responsive mobile-first layouts and accessible interactive flows so shoppers stay oriented during high-traffic flash sales.",
        ],
        bullets: [
          "Design System & tokens: Built light/dark theming with next-themes and Tailwind CSS v4 tokens, tabular numeric pricing (tnum), and prefers-reduced-motion compliance",
          "Accessible interactive UI: Composed Base UI and shadcn primitives for the slide-over cart drawer, cmdk command palette, stock-aware variant picker, product gallery, modals/sheets, and react-hook-form + zod checkout forms",
          "Motion & resilient loading UX: Applied motion transitions, View Transitions, live SSE stock meters, and delayed cold-start recovery banners (SlowLoadHint + WakeUpNotice), verified by 133 Vitest and 3 Playwright E2E checks",
        ],
      },
      {
        title: "Benchmarks & Automated Verification",
        body: [
          "A/B k6 load testing on identical packaged JARs simulating 500 distinct users racing for 100 flash-sale slots confirmed 100 created orders (201), 400 conflict rejections (409), and 0 server errors (5xx), while the Redis Lua gate cut average latency by 64.4% (684.19ms to 243.43ms), median latency by 81.8% (730.45ms to 132.64ms), and rush duration by 15.4% (1.3s to 1.1s, p95 783.50ms).",
          "Automated verification comprises 146 backend JUnit 5/Testcontainers tests (PostgreSQL + Redis), 133 Vitest unit/component tests across 22 files, and 3 Playwright E2E flows, monitored with Micrometer, Prometheus, and a pre-provisioned Grafana dashboard.",
        ],
      },
      {
        title: "What I Learned",
        body: [
          "Separating fast rejection in Redis Lua from durable conditional invariants in PostgreSQL eliminates HikariCP saturation under rush traffic while keeping database state strictly authoritative on rollbacks and cancellations.",
        ],
      },
    ],
  },
  {
    slug: "jobradar-vn",
    title: "JobRadar VN",
    subtitle: "IT Job Aggregator, Semantic CV Matcher & MCP Server",
    type: "Personal Full-Stack & AI Project",
    meta: "Live on Vercel & Render, pgvector HNSW search, MCP server",
    summary:
      "Aggregates Vietnamese intern, fresher, and junior IT jobs from 5 job boards with Haversine distance filtering, pgvector semantic CV ranking, cached LLM coaching, and a TypeScript MCP server.",
    decision:
      "Run pgvector cosine ranking inside PostgreSQL and execute slow LLM CV-vs-JD coaching outside database transactions with CV-version-checked caching and Gemini 503 auto-fallback.",
    evidence:
      "Deployed on Vercel and Render; 11 REST endpoints, 5 Flyway migrations, TypeScript stdio MCP server, and 43 automated tests (JUnit 5/Testcontainers, MCP, Playwright E2E) in GitHub Actions CI.",
    liveNote:
      "Live demo uses a Render Free backend (sleeps after 15 min idle). First load may take 30–60s to wake up — please wait a moment or refresh once if it times out.",
    image: "/projects/jobradar-live-home.png",
    imageAlt: "JobRadar VN live job search and AI matching interface",
    imageWidth: 1024,
    imageHeight: 640,
    gallery: [
      {
        src: "/projects/jobradar-live-home.png",
        alt: "JobRadar VN live search interface with filters and AI CV match banner",
        label: "Job Search UI",
        caption: "Live deployment on Vercel showing filter controls, AI CV matching banner, and aggregated IT job cards.",
        width: 1024,
        height: 640,
      },
      {
        src: "/projects/jobradar-live-detail.png",
        alt: "JobRadar VN Bento job detail page with geocoded coordinates and salary metadata",
        label: "Job Detail View",
        caption: "Bento job detail view displaying normalized salary, level, geocoded coordinates, and source metadata.",
        width: 1024,
        height: 640,
      },
      {
        src: "/projects/jobradar-mobile.png",
        alt: "JobRadar VN mobile layout at 390x844 viewport with collapsible filter trigger, AI banner, and job cards",
        label: "Mobile View",
        caption: "Responsive 390×844 layout built in pure CSS with a collapsible filter drawer, AI CV banner, and live job cards.",
        width: 390,
        height: 844,
      },
    ],
    technologies: [
      "Java 21",
      "Spring Boot 3",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "pgvector",
      "Jsoup",
      "MCP SDK",
      "Playwright",
      "Testcontainers",
      "Docker",
    ],
    links: [
      { label: "Live App", href: "https://job-radar-three-olive.vercel.app/" },
      { label: "GitHub Repository", href: "https://github.com/congy1344/JobRadar" },
    ],
    quickFacts: {
      role: "Solo Full-Stack & AI Engineer",
      timeline: "Personal Build (22 commits)",
      team: "Solo",
      impact: "5 job boards, pgvector HNSW, 43 CI tests, MCP server",
    },
    sections: [
      {
        title: "Overview",
        body: [
          "JobRadar VN helps early-career developers in Vietnam discover internships, fresher, and junior roles aggregated across 5 Vietnamese job boards (TopDev, CareerViet, TopCV, CareerLink, and ViecLam24h).",
          "Candidates can filter by keyword, salary, level, and commute radius, upload a PDF CV for semantic ranking and cached AI gap coaching, or query listings directly from Claude Desktop or Claude Code via a local MCP server.",
        ],
      },
      {
        title: "Architecture & Key Decisions",
        body: [
          "A scheduled Spring Boot 3 crawler (every 6 hours, 3-second polite delay) extracts schema.org JobPosting JSON-LD through one shared parser, classifies IT relevance and experience level, normalizes VND salary bounds, and resolves coordinates via cached Nominatim geocoding.",
          "The Next.js frontend deployed on Vercel keeps search filters URL-synchronized and talks exclusively to the Spring Boot REST API hosted on Render.",
        ],
        bullets: [
          "PostgreSQL + pgvector (1,024-dim HNSW cosine index) replaces a separate vector database so relational filters and cosine similarity execute atomically",
          "PDFBox extracts CV text on upload with resource-exhaustion hardening; Voyage and Gemini embeddings rank matches inside a REPEATABLE_READ read-only transaction",
          "On-demand LLM (Claude and Gemini with automatic 503 model fallback) coaching runs outside database transactions and checks CV ID + upload timestamp before caching JSONB explanations",
          "Standalone TypeScript MCP server (search_jobs and match_cv) validated with Zod over stdio against the public and JWT-authenticated REST APIs",
        ],
      },
      {
        title: "Frontend & UI Engineering",
        body: [
          "The frontend was intentionally built with zero CSS or UI frameworks — pure Semantic HTML5 and hand-crafted CSS — to showcase core layout, responsive, and accessibility fundamentals directly in the browser.",
        ],
        bullets: [
          "Layout & responsive system: Glassmorphic cards, CSS Grid Bento detail view, @container queries for adaptive filter controls, and a CSS-only collapsible mobile filter drawer verified at 375px viewport by Playwright",
          "Accessibility & polish: 44px minimum touch targets, clear :focus-visible outlines, skip-to-content navigation, URL-synchronized filters, and respect for prefers-reduced-motion / prefers-reduced-transparency",
          "Resilient loading UX: Delayed cold-start recovery banner (SlowLoadHint) paired with auto-retrying WakeUpNotice and skeleton states for Render Free wake-ups",
        ],
      },
      {
        title: "Testing & CI Validation",
        body: [
          "GitHub Actions CI verifies backend, frontend, MCP, and Chromium end-to-end flows automatically.",
          "The test suite spans 32 backend tests (including Testcontainers with real pgvector and HTML parser fixtures), 7 MCP server tests, and 4 Playwright E2E specs verifying search, detail navigation, auth, and responsive 375px layout.",
        ],
      },
      {
        title: "What I Learned",
        body: [
          "Combining relational SQL filters, vector indexes, external crawlers, and multi-provider LLM fallbacks taught me how to keep slow I/O outside database locks while ensuring cache invalidation remains deterministic when a user replaces their CV.",
        ],
      },
    ],
  },
  {
    slug: "nori-kato-architects",
    title: "NORI & KATO ARCHITECTS",
    subtitle: "Swiss Architectural Editorial Landing Page (HTML5, SCSS BEM & Vanilla JS)",
    type: "Frontend Craft & Zero-Framework Build",
    meta: "Live static demo, 0 JS/CSS frameworks, WAI-ARIA + Playwright verified",
    summary:
      "Zero-framework architectural studio showcase crafted with Semantic HTML5, modular SCSS (BEM), and Vanilla ES6 modules — featuring an asymmetric 12-column grid, Grid/Index ledger toggle, sliding category indicator, damped-lerp cursor pill, and accessible modal/carousel/form interactions.",
    decision:
      "Build every layout, transition, and interactive widget directly on native web platform APIs (CSS Grid, clip-path, IntersectionObserver, Pointer Events, WAI-ARIA) with strict GPU-only animations and fine-pointer hover gating.",
    evidence:
      "Hosted statically inside this portfolio; compiled with Dart Sass (0 warnings) and verified by Playwright across 1440×900 and 390×844 viewports with zero console errors and zero horizontal overflow.",
    image: "/projects/nori-kato-desktop.png",
    imageAlt: "NORI & KATO ARCHITECTS editorial hero showcasing pale concrete courtyard house and typographic hierarchy",
    imageWidth: 1440,
    imageHeight: 900,
    gallery: [
      {
        src: "/projects/nori-kato-desktop.png",
        alt: "NORI & KATO ARCHITECTS desktop hero at 1440x900 viewport",
        label: "Editorial Hero",
        caption: "Asymmetric editorial hero with masked headline reveals, monochrome + deep moss accent, and 0px architectural corners.",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/nori-kato-index.png",
        alt: "NORI & KATO ARCHITECTS Selected Projects in tabular Index ledger view",
        label: "Index Ledger View",
        caption: "S5-Style inspired Grid/Index toggle displaying commissions in a 1px hairline ledger synchronized with category filters.",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/nori-kato-mobile.png",
        alt: "NORI & KATO ARCHITECTS mobile layout at 390x844 viewport",
        label: "Mobile View",
        caption: "Responsive 390×844 layout with slide-in navigation drawer, clean stacking, and zero horizontal overflow.",
        width: 390,
        height: 844,
      },
    ],
    technologies: [
      "HTML5",
      "SCSS (BEM)",
      "Vanilla JS (ES6)",
      "CSS Grid",
      "WAI-ARIA",
      "IntersectionObserver",
      "Pointer Events",
      "Playwright",
    ],
    links: [
      { label: "Live Demo", href: "/demos/nori-kato-architects/index.html" },
      {
        label: "GitHub Source",
        href: "https://github.com/congy1344/huynhcongy-portfolio/tree/main/demos/nori-kato-architects",
      },
    ],
    quickFacts: {
      role: "Solo Frontend & UI Engineer",
      timeline: "Frontend Showcase (2026)",
      team: "Solo",
      impact: "0 frameworks, Sass BEM architecture, 9/9 Playwright checks",
    },
    sections: [
      {
        title: "Overview",
        body: [
          "NORI & KATO ARCHITECTS is a standalone static concept landing page built to demonstrate foundational frontend markup, modular SCSS architecture, and zero-framework JavaScript engineering without React, Tailwind, or animation libraries.",
          "Inspired by Pentagram editorial pacing, Airshop spatial calm, Framer/Emil Kowalski easing discipline, and Japanese architectural directories (S5-Style, I/O 3000), every detail prioritizes typographic structure, breathing room, and tactile interaction.",
        ],
      },
      {
        title: "Design Engineering & Layout Craft",
        body: [
          "The visual system locks onto a disciplined monochrome palette with a single Deep Forest Moss accent (#1b4332), 0px architectural corners, strict tabular numerals, and an inverted dark colophon footer anchored by a monumental wordmark.",
        ],
        bullets: [
          "Modular SCSS (7-1 style BEM partials): Design tokens, responsive mixins, layout partials (header, footer), and isolated component modules compiled cleanly with Dart Sass",
          "Asymmetric editorial rhythm: 12-column alternating 7/5 and 5/7 broadsheet project grid that switches seamlessly to a 1px hairline ledger table in Index mode",
          "Scroll-linked chrome: Sticky header featuring a GPU-driven 2px reading progress hairline (scaleX) and a desktop section counter (01 / 06) powered by IntersectionObserver",
        ],
      },
      {
        title: "Interactive Vanilla JS Modules",
        body: [
          "Seven focused ES6 modules handle progressive interactions with proper keyboard semantics, focus restoration, and reduced-motion compliance:",
        ],
        bullets: [
          "Category filter tabs & Grid/Index toggle: WAI-ARIA tablist with arrow-key navigation, a sliding active indicator (0ms instant on keyboard, 240ms cubic-bezier on pointer), and synchronized filtering across both grid and ledger views",
          "Interior study carousel & modal dossier: Pointer-draggable carousel (setPointerCapture with edge damping) plus accessible project dossier dialogs closing cleanly on Escape or backdrop click",
          "Budget estimator & inquiry form: Real-time reference range calculation with inline validation that clears errors cleanly as fields become valid, plus FAQ accordion and mobile slide-in drawer",
        ],
      },
      {
        title: "Responsive & Automated Verification",
        body: [
          "Hover transitions and the damped-lerp cursor pill are strictly gated behind @media (hover: hover) and (pointer: fine) so touchscreens never experience sticky hover states, while prefers-reduced-motion removes motion safely.",
          "Automated Playwright checks confirmed zero console errors, zero horizontal overflow across 1440×900 desktop and 390×844 mobile viewports, working Grid/Index toggling and category filtering, modal open/Escape close, and live scroll progress updates.",
        ],
      },
    ],
  },
];

const projectsVi: Project[] = [
  {
    ...projects[0],
    subtitle: "Nền tảng AI QA Agent theo hướng Grey-box cho Java Spring Boot",
    type: "Khóa luận tốt nghiệp & Nghiên cứu",
    meta: "Đã triển khai trên AWS, tỷ lệ test đạt 91,7%-98,4% trên 5 dự án Spring Boot",
    summary:
      "Nền tảng AI QA theo hướng Grey-box đã triển khai thực tế, kết hợp phân tích tĩnh JavaParser, quy trình LLM có con người phê duyệt (HITL), Docker sandbox xác minh Unit Test và đo phủ mã JaCoCo cấp Service.",
    decision:
      "Lấy Business Rule được con người phê duyệt làm chuẩn kỳ vọng duy nhất, kết hợp ngữ cảnh AST từ JavaParser và biên dịch chạy thử từng Unit Test trong Docker sandbox độc lập.",
    evidence:
      "Live tại kltn-greytest.duckdns.org; đạt 100% Requirement Coverage, 91,66%-98,36% tỷ lệ Unit Test đạt và 92,16%-98,64% mutation score trên 5 dự án chuẩn, cùng 2.988 lượt test tự động đạt.",
    gallery: [
      {
        ...projects[0].gallery[0],
        label: "Trang Live",
        caption: "Ứng dụng web triển khai tại kltn-greytest.duckdns.org giới thiệu sinh kiểm thử bám sát từng nhánh Java.",
      },
      {
        ...projects[0].gallery[1],
        label: "Phân tích tĩnh",
        caption: "Số liệu trích xuất AST (10 class, 19 method, 12 endpoint) cùng tiến trình AI sinh theo batch.",
      },
      {
        ...projects[0].gallery[2],
        label: "Mã Unit Test",
        caption: "Trình xem mã JUnit 5 theo từng method, liên kết trực tiếp về Business Rule và Test Case nguồn.",
      },
      {
        ...projects[0].gallery[3],
        label: "Độ phủ JaCoCo",
        caption: "Thống kê độ phủ dòng/nhánh JaCoCo (91,3% dòng, 100% nhánh tầng Service) và 100% Requirement Coverage.",
      },
    ],
    links: [
      { label: "Xem trang live", href: "https://kltn-greytest.duckdns.org" },
      { label: "Mã nguồn Frontend", href: "https://github.com/congy1344/KLTN_26_27_GreyTest_FE" },
      { label: "Mã nguồn Backend", href: "https://github.com/congy1344/KLTN_26_27_GreyTest_BE" },
    ],
    quickFacts: {
      role: "Kỹ sư Full-Stack & DevOps nòng cốt (124 commit)",
      timeline: "Khóa luận (2026)",
      team: "2 Kỹ sư",
      impact: "91,7%-98,4% test đạt, 92,2%-98,6% mutation score",
    },
    sections: [
      {
        title: "Tổng quan",
        body: [
          "GreyTest là nền tảng full-stack đã triển khai và công trình nghiên cứu dành cho dự án Java Spring Boot, kết hợp phân tích mã nguồn (White-box) và quy tắc nghiệp vụ (Black-box).",
          "Hệ thống liên kết chặt chẽ từ nạp mã nguồn (ZIP hoặc GitHub), phân tích tĩnh AST, duyệt Business Rule, sinh Test Plan và Test Case 8 trường, sinh mã JUnit 5 + Mockito, chạy xác minh trong Docker sandbox đến ma trận truy vết và đo JaCoCo cấp Service.",
        ],
      },
      {
        title: "Đóng góp của tôi",
        body: [
          "Trong tổng số 124 commit của cá nhân trên cả backend (82 commit) và frontend (42 commit), tôi trực tiếp phụ trách nền tảng backend, tối ưu pipeline AI, Docker sandbox, làm mới giao diện UX/UI và triển khai AWS production:",
        ],
        bullets: [
          "Nền tảng backend & CSDL: Khởi tạo Spring Boot 3, thiết kế Flyway migration ban đầu (V1-V12 trong 41 migration) cùng 12 JPA entity/repository, xây dựng xác thực JWT HS256/BCrypt, OAuth, SMTP và gói thanh toán VNPay.",
          "Phân tích tĩnh & pipeline AI: Xây dựng engine JavaParser 6 extractor (class, method, annotation, REST endpoint, quan hệ Controller-Service và Service-Repository), GenerationContextBuilder, cơ chế phát hiện lệch mã nguồn SOURCE_MISMATCH, tối ưu token/tự tiếp tục batch và sinh lại tăng dần khi cập nhật code.",
          "Docker sandbox & Coverage: Cài đặt chạy Unit Test trong Docker sandbox cô lập để biên dịch và kiểm chứng đúng từng method Test Case (tự xác minh lại khi cập nhật mã nguồn), kèm phân tích JaCoCo XML riêng cho tầng Service.",
          "Bảo mật vận hành & AWS CI/CD: Thiết lập GitHub Actions tự động triển khai lên AWS EC2 qua ECR và SSM sau Caddy (kltn-greytest.duckdns.org), cấu hình WAF tách luồng polling và mã hóa lưu trữ key AI lẫn mã nguồn upload.",
          "Giao diện UX/UI Frontend: Chủ trì thiết kế lại trang landing, workspace dự án, cây thư mục Unit Test theo method, màn hình coverage tầng Service và giao diện gói dịch vụ.",
        ],
      },
      {
        title: "Kiến trúc hệ thống",
        body: [
          "Frontend React 18, TypeScript và TanStack Query giao tiếp qua REST API với backend Spring Boot 3 phân tầng (19 controller, service dùng constructor injection, PostgreSQL và 41 Flyway migration) vận hành qua Caddy trên AWS EC2.",
          "Khi dự án đã có sẵn src/test/java, hệ thống giữ lại làm ngữ cảnh tham khảo để bổ sung hoặc cải thiện test mới mà không ghi đè kỳ vọng nghiệp vụ đã duyệt.",
        ],
      },
      {
        title: "Kỹ thuật Giao diện & Trải nghiệm Frontend",
        body: [
          "Song song với backend Spring Boot, tôi chủ trì thiết kế lại giao diện React 18, TypeScript, Tailwind CSS và MUI để dữ liệu phân tích tĩnh, Test Case và độ phủ dễ theo dõi.",
        ],
        bullets: [
          "Điều hướng workspace tách biệt, liên kết xuyên suốt từ mã nguồn, Business Rule, Test Case đến Unit Test sinh ra mà không mất ngữ cảnh",
          "Xây dựng cây thư mục Unit Test theo từng method kết hợp trình xem mã tô màu cú pháp (rehype-highlight) giúp rà soát nhanh",
          "Hiển thị tiến trình sinh AI theo batch trực tiếp, biểu đồ JaCoCo cấp Service và màn hình gói dịch vụ/thanh toán, kiểm chứng qua 539 lượt test frontend Vitest đạt",
        ],
      },
      {
        title: "Đánh giá & Kết quả",
        body: [
          "Kết quả thực nghiệm ghi nhận trong khóa luận trên 5 dự án Spring Boot mã nguồn mở (Spring-boot-Banking, course-registration, library-management, car-rental-project và newbee-mall) đạt 100% Requirement Coverage qua 20 lượt chạy, tỷ lệ Unit Test đạt trung bình 91,66%-98,36% và mutation score 92,16%-98,64%.",
          "Bộ kiểm thử tự động của hệ thống vượt qua 2.988 lượt thực thi (2.570 lượt backend và 539 lượt frontend, 0 lượt lỗi) cùng bài đo tải đồng thời đạt 306,93 req/s với 0% tỷ lệ lỗi.",
          "Đồng tác giả bài báo nghiên cứu: \"GreyTest: A Grey-Box, Human-in-the-Loop AI-Assisted QA Framework for Generating Test Plans, Test Cases, and Unit Tests for Java Spring Boot\" (2026, đang chỉnh sửa theo phản biện).",
        ],
      },
      {
        title: "Bài học rút ra",
        body: [
          "Đưa một nền tảng AI lên môi trường production cho thấy ngữ cảnh AST chính xác, kiểm chứng bằng sandbox độc lập, JSON schema chặt chẽ và bảo vệ proxy/WAF quyết định độ tin cậy cao hơn nhiều so với chỉ tinh chỉnh prompt.",
        ],
      },
    ],
  },
  {
    ...projects[1],
    subtitle: "Nền tảng Thương mại Điện tử Chịu tải cao",
    type: "Dự án Cá nhân Full-Stack & Concurrency",
    meta: "Live trên Vercel & Render, Redis Lua gate, giảm 81,8% độ trễ median (k6)",
    summary:
      "Website bán lẻ công nghệ full-stack xây dựng bằng Spring Boot 4 và Next.js 16 với cơ chế chống oversell 2 lớp (Redis Lua + PostgreSQL), cập nhật tồn flash sale qua SSE, tìm kiếm tiếng Việt không dấu, thanh toán VNPay sandbox và trang quản trị.",
    decision:
      "Chặn sớm các yêu cầu hết suất tại tầng Redis Lua trước khi mở transaction JDBC và HikariCP, kết hợp khóa cập nhật SQL có điều kiện, thứ tự khóa cố định và ràng buộc CHECK dưới PostgreSQL.",
    evidence:
      "Live tại tech-nest-beige.vercel.app; 282 kiểm thử tự động (146 Testcontainers backend, 133 Vitest, 3 Playwright E2E) và bài đo tải k6 500 VU / 100 suất giảm 81,8% độ trễ median (730,45ms xuống 132,64ms) với 0 oversell và 0 lỗi 5xx.",
    gallery: [
      {
        ...projects[1].gallery[0],
        label: "Trang chủ",
        caption: "Giao diện lấy cảm hứng Apple Store Online với thanh điều hướng kính mờ, bố cục sáng–tối xen kẽ và khu vực sản phẩm nổi bật.",
      },
      {
        ...projects[1].gallery[1],
        label: "Danh mục & Bộ lọc",
        caption: "Danh mục 50 sản phẩm công nghệ hỗ trợ lọc theo hãng, khoảng giá và tìm kiếm toàn văn tiếng Việt.",
      },
      {
        ...projects[1].gallery[2],
        label: "Chi tiết & Flash Sale",
        caption: "Bộ chọn biến thể theo tồn kho đi kèm hộp mua Flash Sale cập nhật số suất theo thời gian thực qua SSE.",
      },
      {
        ...projects[1].gallery[3],
        label: "Bảng điều khiển Admin",
        caption: "Trang quản trị theo dõi doanh thu giao thành công theo ngày/tháng, top biến thể bán chạy và cảnh báo tồn thấp.",
      },
      {
        ...projects[1].gallery[4],
        label: "Giao diện Mobile",
        caption: "Bố cục ưu tiên thiết bị di động (390×844) với thanh điều hướng gọn, tiêu đề cân đối và thẻ sản phẩm nổi bật hiển thị giá trực tiếp.",
      },
    ],
    links: [
      { label: "Xem trang live", href: "https://tech-nest-beige.vercel.app/" },
      { label: "Mã nguồn GitHub", href: "https://github.com/congy1344/TechNest" },
    ],
    liveNote:
      "Bản demo dùng backend Render Free (tự ngủ sau 15 phút không truy cập). Lần mở đầu có thể cần 30–60 giây để khởi động lại — vui lòng chờ một lát hoặc F5 lại trang nếu chưa tải kịp.",
    quickFacts: {
      role: "Kỹ sư Full-Stack & Hiệu năng (Solo)",
      timeline: "Dự án cá nhân (2026)",
      team: "Cá nhân",
      impact: "0 oversell khi k6 500 VU, giảm 81,8% độ trễ median, 282 test CI",
    },
    sections: [
      {
        title: "Tổng quan",
        body: [
          "TechNest là nền tảng thương mại điện tử thiết bị công nghệ được thiết kế tập trung vào tính đúng đắn tuyệt đối và khả năng chịu tải khi mở bán Flash Sale đồng thời.",
          "Hệ thống bao gồm tìm kiếm tiếng Việt không dấu, gộp giỏ hàng khách vãng lai khi đăng nhập, thanh toán VNPay sandbox kèm tự động hoàn tồn sau 15 phút quá hạn, cập nhật số suất real-time qua SSE, đánh giá sau mua hàng và cổng quản trị.",
        ],
      },
      {
        title: "Kiến trúc & Quyết định kỹ thuật",
        body: [
          "Backend Spring Boot 4 cung cấp REST API cho frontend Next.js 16 triển khai trên Vercel thông qua rewrite same-origin /api/* và luồng SSE với client sinh kiểu từ OpenAPI.",
          "Để vừa không làm nghẽn connection pool khi có lượng truy cập đột biến vừa bảo toàn dữ liệu ở CSDL, luồng giữ hàng được tách thành hai lớp:",
        ],
        bullets: [
          "Chống oversell 2 lớp: Script Lua nguyên tử trên Redis (flash_sale_reserve.lua) loại sớm các yêu cầu hết suất hoặc vượt giới hạn mỗi khách (HTTP 409) trước khi mở JDBC transaction, sau đó PostgreSQL xác nhận lại bằng câu UPDATE có điều kiện, thứ tự khóa nhất quán, CHECK (sold <= quota) và tự fallback an toàn nếu Redis mất kết nối",
          "SSE real-time & Tìm kiếm tiếng Việt: Đẩy số suất còn lại tức thì tới giao diện qua Server-Sent Events; tìm kiếm catalog dùng PostgreSQL unaccent + tsvector GIN và lọc thuộc tính kỹ thuật JSONB",
          "Đặt hàng idempotent & VNPay IPN: Kiểm soát trùng lặp bằng clientRequestId, ký xác thực HMAC-SHA512 và khóa dòng khi xử lý callback IPN, kèm job hủy đơn quá hạn trả tồn đồng thời cả PostgreSQL lẫn Redis",
          "Xác thực & Chống brute-force: JWT access token 15 phút, refresh token httpOnly luân phiên có phát hiện dùng lại thu hồi cả chuỗi phiên và giới hạn tốc độ đăng nhập phân tán bằng Redis",
        ],
      },
      {
        title: "Kỹ thuật Giao diện & Trải nghiệm Frontend",
        body: [
          "Cửa hàng kết hợp Design System sáng/tối lấy cảm hứng từ Apple Store với bố cục responsive ưu tiên mobile và các luồng tương tác chuẩn accessibility để giữ trải nghiệm mượt mà khi Flash Sale đông truy cập.",
        ],
        bullets: [
          "Design System & token: Chủ đề sáng/tối với next-themes và Tailwind CSS v4 tokens, căn số giá tiền thẳng cột (tnum) và tôn trọng prefers-reduced-motion",
          "UI tương tác chuẩn truy cập: Dựng trên Base UI & shadcn gồm giỏ hàng dạng slide-over drawer, command palette (cmdk), bộ chọn biến thể theo tồn kho, gallery sản phẩm, modal/sheet và form checkout react-hook-form + zod",
          "Animation & UX tải chậm: Kết hợp motion, View Transitions, thanh số suất SSE trực tiếp và thông báo đánh thức server có độ trễ (SlowLoadHint + WakeUpNotice), kiểm chứng bằng 133 test Vitest và 3 kịch bản Playwright E2E",
        ],
      },
      {
        title: "Đo tải Benchmark & Kiểm thử tự động",
        body: [
          "Thử nghiệm A/B bằng k6 trên cùng bản build JAR với 500 người dùng giả lập cùng lúc tranh 100 suất Flash Sale ghi nhận chính xác 100 đơn tạo thành công (201), 400 từ chối hết suất (409) và 0 lỗi 5xx; lớp Redis Lua giúp giảm 64,4% độ trễ trung bình (684,19ms xuống 243,43ms), giảm 81,8% độ trễ trung vị (730,45ms xuống 132,64ms) và rút ngắn 15,4% thời gian xử lý đợt cao điểm (1,3s xuống 1,1s, p95 đạt 783,50ms).",
          "Bộ kiểm thử tự động gồm 146 test backend JUnit 5/Testcontainers (PostgreSQL + Redis thật), 133 test frontend Vitest trên 22 file và 3 kịch bản Playwright E2E, tích hợp giám sát Micrometer, Prometheus và Grafana.",
        ],
      },
      {
        title: "Bài học rút ra",
        body: [
          "Tách lớp từ chối nhanh bằng Redis Lua khỏi lớp chốt giao dịch bền vững bằng PostgreSQL giúp tránh cạn kiệt HikariCP khi lưu lượng tăng vọt mà vẫn giữ dữ liệu trong CSDL hoàn toàn nhất quán khi hoàn tác hoặc hủy đơn.",
        ],
      },
    ],
  },
  {
    ...projects[2],
    subtitle: "Tổng hợp việc làm IT, So khớp CV ngữ nghĩa & MCP Server",
    type: "Dự án Cá nhân Full-Stack & AI",
    meta: "Live trên Vercel & Render, tìm kiếm pgvector HNSW, MCP server",
    summary:
      "Tổng hợp việc làm IT (Intern, Fresher, Junior) từ 5 sàn tuyển dụng Việt Nam với lọc bán kính Haversine, xếp hạng độ hợp CV bằng pgvector, gợi ý cải thiện CV bằng LLM có cache và TypeScript MCP server.",
    decision:
      "Thực hiện xếp hạng cosine ngay trong PostgreSQL pgvector và tách lời gọi LLM giải thích CV-JD ra ngoài database transaction với cache kiểm tra phiên bản CV cùng cơ chế tự chuyển model Gemini khi gặp 503.",
    evidence:
      "Triển khai live trên Vercel và Render; 11 REST endpoint, 5 Flyway migration, TypeScript stdio MCP server và 43 kiểm thử tự động (JUnit 5/Testcontainers, MCP, Playwright E2E) trên GitHub Actions CI.",
    liveNote:
      "Bản demo dùng backend Render Free (tự ngủ sau 15 phút không truy cập). Lần mở đầu có thể cần 30–60 giây để khởi động lại — vui lòng chờ một lát hoặc F5 lại trang nếu chưa tải kịp.",
    gallery: [
      {
        ...projects[2].gallery[0],
        label: "Tìm kiếm việc làm",
        caption: "Bản triển khai live trên Vercel với bộ lọc đa tiêu chí, banner AI so khớp CV và danh sách tin tuyển dụng IT.",
      },
      {
        ...projects[2].gallery[1],
        label: "Chi tiết việc làm",
        caption: "Giao diện Bento chi tiết tin tuyển dụng hiển thị mức lương chuẩn hóa, cấp bậc, tọa độ và nguồn tin.",
      },
      {
        ...projects[2].gallery[2],
        label: "Giao diện Mobile",
        caption: "Bố cục mobile 390×844 viết bằng CSS thuần với ngăn lọc thu gọn, banner AI so khớp CV và danh sách việc làm live.",
      },
    ],
    links: [
      { label: "Xem trang live", href: "https://job-radar-three-olive.vercel.app/" },
      { label: "Mã nguồn GitHub", href: "https://github.com/congy1344/JobRadar" },
    ],
    quickFacts: {
      role: "Kỹ sư Full-Stack & AI (Solo)",
      timeline: "Dự án cá nhân (22 commit)",
      team: "Cá nhân",
      impact: "5 sàn việc làm, pgvector HNSW, 43 test CI, MCP server",
    },
    sections: [
      {
        title: "Tổng quan",
        body: [
          "JobRadar VN hỗ trợ sinh viên mới tốt nghiệp và lập trình viên ít kinh nghiệm tại Việt Nam tìm việc thực tập, fresher và junior được thu thập tự động từ 5 trang tuyển dụng (TopDev, CareerViet, TopCV, CareerLink và ViecLam24h).",
          "Người dùng có thể lọc theo từ khóa, mức lương, cấp bậc, bán kính di chuyển, tải CV PDF để xếp hạng độ phù hợp và nhận phân tích kỹ năng còn thiếu, hoặc truy vấn trực tiếp từ Claude Desktop / Claude Code qua MCP server.",
        ],
      },
      {
        title: "Kiến trúc & Quyết định kỹ thuật",
        body: [
          "Crawler Spring Boot 3 chạy định kỳ mỗi 6 giờ (giãn cách 3 giây mỗi request) dùng chung parser schema.org JobPosting JSON-LD, phân loại đúng tin IT, chuẩn hóa lương VND và phân giải tọa độ qua cache Nominatim.",
          "Frontend Next.js triển khai trên Vercel đồng bộ toàn bộ bộ lọc vào URL và giao tiếp hoàn toàn qua REST API với backend Spring Boot trên Render.",
        ],
        bullets: [
          "Dùng PostgreSQL + pgvector (index HNSW cosine 1.024 chiều) thay vì tách vector DB riêng để vừa lọc điều kiện SQL vừa xếp hạng tương đồng trong cùng một hệ thống",
          "PDFBox trích xuất văn bản CV kèm giới hạn chống quá tải tài nguyên; embedding Voyage/Gemini xếp hạng qua truy vấn REPEATABLE_READ",
          "LLM coaching (Claude và Gemini tự động fallback khi gặp lỗi 503 quá tải) chạy ngoài DB transaction và kiểm tra ID + thời điểm upload CV trước khi lưu cache JSONB",
          "Xây dựng TypeScript MCP server độc lập (search_jobs và match_cv) kiểm chứng input bằng Zod qua stdio kết nối trực tiếp vào REST API",
        ],
      },
      {
        title: "Kỹ thuật Giao diện & Trải nghiệm Frontend",
        body: [
          "Frontend được chủ đích xây dựng không dùng CSS hay UI framework — hoàn toàn bằng Semantic HTML5 và CSS viết tay — để thể hiện nền tảng layout, responsive và accessibility.",
        ],
        bullets: [
          "Hệ thống bố cục & responsive: Thẻ glassmorphism, trang chi tiết dạng Bento CSS Grid, @container query giúp bộ lọc tự thích ứng và ngăn lọc mobile thu gọn bằng CSS thuần được Playwright kiểm chứng ở màn hình 375px",
          "Accessibility & độ chỉn chu: Vùng chạm tối thiểu 44px, viền :focus-visible rõ ràng, liên kết skip-to-content, bộ lọc đồng bộ URL và tôn trọng prefers-reduced-motion / prefers-reduced-transparency",
          "UX xử lý tải chậm: Kết hợp thông báo khởi động lại server có độ trễ (SlowLoadHint), WakeUpNotice tự thử lại và skeleton state cho Render Free",
        ],
      },
      {
        title: "Kiểm thử & CI",
        body: [
          "GitHub Actions CI tự động chạy kiểm tra cho backend, frontend, MCP server và luồng E2E bằng Chromium.",
          "Bộ test gồm 32 test backend (dùng Testcontainers với PostgreSQL pgvector thật và fixture HTML), 7 test MCP server và 4 kịch bản Playwright E2E kiểm tra tìm kiếm, chi tiết tin, đăng nhập và giao diện mobile 375px.",
        ],
      },
      {
        title: "Bài học rút ra",
        body: [
          "Kết hợp bộ lọc SQL quan hệ, chỉ mục vector, crawler đa nguồn và cơ chế fallback nhiều nhà cung cấp LLM giúp rèn luyện cách giữ thao tác mạng chậm ngoài khóa database nhưng vẫn đảm bảo cache nhất quán khi người dùng thay CV mới.",
        ],
      },
    ],
  },
  {
    ...projects[3],
    subtitle: "Trang Landing Page Kiến trúc Phong cách Editorial (HTML5, SCSS BEM & Vanilla JS)",
    type: "Kỹ thuật Frontend & Không dùng Framework",
    meta: "Live demo tĩnh, 0 framework JS/CSS, chuẩn WAI-ARIA + Playwright",
    summary:
      "Trang giới thiệu văn phòng kiến trúc không dùng framework, xây dựng hoàn toàn bằng Semantic HTML5, SCSS (BEM) dạng module và Vanilla ES6 — gồm lưới bất đối xứng 12 cột, chuyển chế độ Grid/Index, tab trượt mượt, cursor pill và các tương tác chuẩn accessibility.",
    decision:
      "Triển khai toàn bộ bố cục, chuyển động và widget tương tác bằng API gốc của trình duyệt (CSS Grid, clip-path, IntersectionObserver, Pointer Events, WAI-ARIA), chỉ animate GPU và giới hạn hover cho thiết bị có chuột.",
    evidence:
      "Host trực tiếp trong portfolio; biên dịch bằng Dart Sass (0 cảnh báo) và kiểm chứng tự động bằng Playwright trên desktop 1440×900 lẫn mobile 390×844 với 0 lỗi console và không tràn ngang.",
    gallery: [
      {
        ...projects[3].gallery[0],
        label: "Trang mở đầu Editorial",
        caption: "Hero bất đối xứng với hiệu ứng mở tiêu đề masked line, bảng màu đơn sắc điểm xanh rêu và góc vuông 0px kiến trúc.",
      },
      {
        ...projects[3].gallery[1],
        label: "Chế độ Bảng Index",
        caption: "Nút chuyển Grid/Index lấy cảm hứng S5-Style, trình bày dự án dạng bảng kẻ mảnh 1px đồng bộ cùng bộ lọc danh mục.",
      },
      {
        ...projects[3].gallery[2],
        label: "Giao diện Mobile",
        caption: "Bố cục mobile 390×844 với drawer điều hướng trượt ngang, sắp xếp thoáng và không tràn khung.",
      },
    ],
    links: [
      { label: "Xem Demo Live", href: "/demos/nori-kato-architects/index.html" },
      {
        label: "Mã nguồn GitHub",
        href: "https://github.com/congy1344/huynhcongy-portfolio/tree/main/demos/nori-kato-architects",
      },
    ],
    quickFacts: {
      role: "Kỹ sư Frontend & UI (Solo)",
      timeline: "Dự án trình diễn Frontend (2026)",
      team: "Cá nhân",
      impact: "0 framework, kiến trúc SCSS BEM, 9/9 kiểm tra Playwright",
    },
    sections: [
      {
        title: "Tổng quan",
        body: [
          "NORI & KATO ARCHITECTS là trang concept tĩnh độc lập nhằm thể hiện nền tảng cắt HTML chuẩn semantic, kiến trúc SCSS theo BEM và lập trình Vanilla JS thuần mà không phụ thuộc React, Tailwind hay thư viện animation.",
          "Lấy cảm hứng từ nhịp trình bày editorial của Pentagram, sự tối giản của Airshop, kỷ luật chuyển động Framer/Emil Kowalski và các thư viện thiết kế kiến trúc Nhật Bản (S5-Style, I/O 3000).",
        ],
      },
      {
        title: "Kỹ thuật Layout & Art Direction",
        body: [
          "Hệ thống thị giác giữ bảng màu đơn sắc với duy nhất 1 màu nhấn xanh rêu trầm (#1b4332), góc cạnh 0px, chữ số tabular và footer colophon nền đảo tương phản cao kèm wordmark cỡ lớn.",
        ],
        bullets: [
          "Kiến trúc SCSS module theo BEM: Tách rõ token, mixin responsive, layout (header, footer) và từng component độc lập, biên dịch sạch bằng Dart Sass",
          "Nhịp bố cục bất đối xứng: Lưới dự án 12 cột xen kẽ 7/5 và 5/7 có thể chuyển mượt sang bảng danh mục kẻ mảnh 1px ở chế độ Index",
          "Thanh tiến độ cuộn & chỉ mục section: Header cố định có đường progress 2px chạy bằng GPU (scaleX) và bộ đếm 01 / 06 cập nhật theo IntersectionObserver",
        ],
      },
      {
        title: "Các module Vanilla JS tương tác",
        body: [
          "7 module ES6 độc lập đảm nhiệm tương tác chuẩn bàn phím, quản lý focus và tôn trọng chế độ giảm chuyển động:",
        ],
        bullets: [
          "Tab lọc danh mục & nút Grid/Index: Chuẩn WAI-ARIA tablist điều hướng bằng phím mũi tên, indicator trượt (0ms khi dùng bàn phím, 240ms cubic-bezier khi click) và lọc đồng bộ cả 2 chế độ xem",
          "Carousel kéo thả & Modal Dossier: Carousel hỗ trợ kéo bằng Pointer Events (setPointerCapture, lực cản biên) cùng hộp thoại hồ sơ dự án đóng bằng Escape hoặc click nền",
          "Ước tính chi phí & Form liên hệ: Tính toán ngân sách tham khảo trực tiếp, validation inline tự xóa lỗi ngay khi nhập hợp lệ, FAQ accordion và drawer mobile",
        ],
      },
      {
        title: "Responsive & Kiểm chứng tự động",
        body: [
          "Mọi hiệu ứng hover và cursor pill bám chuột đều được gói trong @media (hover: hover) and (pointer: fine) để tránh kẹt trạng thái trên màn hình cảm ứng, đồng thời hỗ trợ prefers-reduced-motion.",
          "Kiểm tra tự động bằng Playwright xác nhận 0 lỗi console, không tràn ngang ở 1440×900 lẫn 390×844, chuyển đổi Grid/Index và bộ lọc hoạt động đồng bộ, mở/đóng modal chuẩn bàn phím và thanh progress cuộn cập nhật mượt.",
        ],
      },
    ],
  },
];

export function getProjectsContent(lang: Lang) {
  return lang === "vi" ? projectsVi : projects;
}

export function getProjectByLang(slug: string, lang: Lang) {
  return getProjectsContent(lang).find((project) => project.slug === slug);
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
