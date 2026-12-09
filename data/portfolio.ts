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
        "Deployed full-stack systems built across backend architecture, data modeling, AI workflows, and automated verification.",
      keyDecisionLabel: "Key decision: ",
      skillsTitle: "Engineering Toolkit",
      skillsSubtitle: "Technologies used across production builds, AWS infrastructure, and automated test suites.",
      contactTitle: "Let's build reliable software.",
      contactBody:
        "Currently open to Fresher and Junior Software Engineering, Backend, or Full-Stack opportunities in Ho Chi Minh City or remote.",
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
      placeholder: "Jump to project, section, resume, or GitHub...",
      emptyPrefix: "No matching item found for",
      sectionHint: "Section",
      caseStudyHint: "Case Study",
      resumeLabel: "Download Resume (PDF)",
      resumeHint: "1-page ATS CV",
      copyEmailLabel: "Copy Email",
      copiedNotice: "Email copied to clipboard",
      githubLabel: "Open GitHub Profile",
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
        "Các hệ thống full-stack đã triển khai từ kiến trúc backend, mô hình dữ liệu, luồng AI đến kiểm thử tự động.",
      keyDecisionLabel: "Quyết định kỹ thuật: ",
      skillsTitle: "Công nghệ sử dụng",
      skillsSubtitle: "Công nghệ áp dụng trong triển khai thực tế, hạ tầng AWS và kiểm thử tự động.",
      contactTitle: "Sẵn sàng đồng hành cùng đội ngũ kỹ thuật.",
      contactBody:
        "Hiện đang tìm kiếm cơ hội Fresher hoặc Junior Software Engineer (Backend, Full-Stack) tại TP. Hồ Chí Minh hoặc làm việc từ xa.",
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
      placeholder: "Tìm dự án, mục nội dung, CV hoặc GitHub...",
      emptyPrefix: "Không tìm thấy kết quả cho",
      sectionHint: "Mục",
      caseStudyHint: "Chi tiết dự án",
      resumeLabel: "Tải CV (PDF)",
      resumeHint: "CV 1 trang chuẩn ATS",
      copyEmailLabel: "Sao chép Email",
      copiedNotice: "Đã sao chép email vào clipboard",
      githubLabel: "Mở trang GitHub",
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
      "Software Engineering graduate at Industrial University of Ho Chi Minh City (completed all coursework, awaiting graduation) with full-stack development experience across Java 17/21, Spring Boot 3, NestJS, TypeScript, React, Next.js, PostgreSQL (pgvector), Redis, Docker, and AWS EC2/ECR deployment. Experienced shipping end-to-end features, AI/MCP workflows, and automated test suites across backend, frontend, and production infrastructure.",
    availability: "Open to Fresher and Junior Software Engineering roles.",
    location: "Ho Chi Minh City, Vietnam",
    email: "huynhcongy2004@gmail.com",
    phone: "0766 923 478",
    github: "https://github.com/congy1344",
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
        "Spring Boot 3",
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
      "Cử nhân Kỹ thuật Phần mềm (đã hoàn thành toàn bộ chương trình học, đang chờ xét tốt nghiệp), phát triển backend Java Spring Boot, ứng dụng TypeScript/Next.js, triển khai AWS và kiểm thử tự động.",
    profile:
      "Đã hoàn thành toàn bộ chương trình ngành Kỹ thuật Phần mềm tại Đại học Công nghiệp TP. Hồ Chí Minh (IUH), đang chờ tốt nghiệp. Có kinh nghiệm thực tập doanh nghiệp trên hệ sinh thái gọi xe điện 3 phân hệ và thực chiến phát triển sản phẩm hoàn chỉnh với Java 17/21, Spring Boot 3, NestJS, TypeScript, React, Next.js, PostgreSQL (pgvector), Redis, Docker và triển khai AWS EC2/ECR.",
    availability: "Sẵn sàng cho các vị trí Fresher và Junior Software Engineer.",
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
        "Spring Boot 3",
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
    subtitle: "Tổng hợp việc làm IT, So khớp CV ngữ nghĩa & MCP Server",
    type: "Dự án Cá nhân Full-Stack & AI",
    meta: "Live trên Vercel & Render, tìm kiếm pgvector HNSW, MCP server",
    summary:
      "Tổng hợp việc làm IT (Intern, Fresher, Junior) từ 5 sàn tuyển dụng Việt Nam với lọc bán kính Haversine, xếp hạng độ hợp CV bằng pgvector, gợi ý cải thiện CV bằng LLM có cache và TypeScript MCP server.",
    decision:
      "Thực hiện xếp hạng cosine ngay trong PostgreSQL pgvector và tách lời gọi LLM giải thích CV-JD ra ngoài database transaction với cache kiểm tra phiên bản CV cùng cơ chế tự chuyển model Gemini khi gặp 503.",
    evidence:
      "Triển khai live trên Vercel và Render; 11 REST endpoint, 5 Flyway migration, TypeScript stdio MCP server và 43 kiểm thử tự động (JUnit 5/Testcontainers, MCP, Playwright E2E) trên GitHub Actions CI.",
    gallery: [
      {
        ...projects[1].gallery[0],
        label: "Tìm kiếm việc làm",
        caption: "Bản triển khai live trên Vercel với bộ lọc đa tiêu chí, banner AI so khớp CV và danh sách tin tuyển dụng IT.",
      },
      {
        ...projects[1].gallery[1],
        label: "Chi tiết việc làm",
        caption: "Giao diện Bento chi tiết tin tuyển dụng hiển thị mức lương chuẩn hóa, cấp bậc, tọa độ và nguồn tin.",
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
