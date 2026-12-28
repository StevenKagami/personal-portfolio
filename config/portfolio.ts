export type SocialIconKey = "github" | "scholar" | "linkedin";

export interface SocialLink {
  label: string;
  icon: SocialIconKey;
  href?: string;
  toastMessage: string;
}

export interface FrontMatterItem {
  label: string;
  value: string;
}

export interface Publication {
  id: string;
  title: string;
  venue: string;
  authors: string;
  summary: string;
  abstract: string;
  bibtex: string;
  pdfUrl?: string;
  pdfLabel?: string;
  pdfToastMessage: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  current?: boolean;
  highlights?: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  details?: string;
}

export interface CredentialItem {
  title: string;
  issuer: string;
  period?: string;
  url?: string;
}

export interface TechStackGroup {
  category: string;
  items: string[];
}

export interface FooterNavItem {
  label: string;
  href: string;
}

export interface PortfolioConfig {
  meta: {
    title: string;
    description: string;
  };
  profile: {
    shortName: string;
    fullName: string;
    initials: string;
    avatar?: string;
    role: string;
    location: string;
    email: string;
    bio: string;
    cv: {
      label: string;
      href?: string;
      toastMessage: string;
    };
    socialLinks: SocialLink[];
    frontMatter: FrontMatterItem[];
  };
  publications: Publication[];
  experience: ExperienceItem[];
  education: EducationItem[];
  credentials: CredentialItem[];
  technicalStack: TechStackGroup[];
  footer: {
    summary: string;
    copyright: string;
    updatedText: string;
    sections: FooterNavItem[];
  };
}

export const portfolioConfig: PortfolioConfig = {
  meta: {
    title: "Steven Jorgensen — Software Engineer",
    description:
      "Software Engineer based in Jakarta, Indonesia specializing in full-stack development, system architecture, and applied machine learning.",
  },
  profile: {
    shortName: "S. Jorgensen",
    fullName: "Steven Jorgensen",
    initials: "SJ",
    avatar: "/avatar.webp",
    role: "Software Engineer",
    location: "Jakarta, Indonesia",
    email: "stevenjorgensen10@yahoo.com",
    bio: "Software Engineer building full-stack applications and scalable backend architecture, grounded in computer science and applied machine learning. I turn complex technical bottlenecks into clean, maintainable systems with TypeScript, Python, Node.js, and PostgreSQL, continuously mastering emerging technologies to engineer reliable software at scale.",
    cv: {
      label: "Curriculum Vitae",
      href: "/steven-jorgensen-cv.pdf",
      toastMessage: "Opening Curriculum Vitae (PDF)",
    },
    socialLinks: [
      {
        label: "GitHub",
        icon: "github",
        href: "https://github.com/StevenKagami",
        toastMessage: "Opening GitHub",
      },
      {
        label: "Scholar",
        icon: "scholar",
        href: "https://scholar.google.com/citations?user=DEitkyQAAAAJ&hl=en",
        toastMessage: "Opening Google Scholar",
      },
      {
        label: "LinkedIn",
        icon: "linkedin",
        href: "https://www.linkedin.com/in/stevenfarreliojorgensen",
        toastMessage: "Opening LinkedIn",
      },
    ],
    frontMatter: [
      {
        label: "Specialization",
        value: "Full-stack development, system architecture, applied machine learning",
      },
      {
        label: "Core languages",
        value: "TypeScript, Python, C++, C, Java",
      },
      {
        label: "Published venue",
        value: "Procedia Computer Science, Vol. 245 (2024)",
      },
    ],
  },
  publications: [
    {
      id: "raien2024car",
      title:
        "Object Detection Algorithms for Car Tracking with Euclidean Distance Tracking and YOLO",
      venue: "Procedia Computer Science, Vol. 245 (2024)",
      authors: "R. Raien, A. Renaldi, S. F. Steven, S. Achmad, R. Sutoyo",
      summary:
        "Pairs YOLO object detection with Euclidean distance centroid tracking for real-time vehicle detection, trajectory tracking, and traffic density analysis across video frames.",
      abstract:
        "Published in Procedia Computer Science (Vol. 245, pp. 627–636) for ICCSCI 2024. Implements an automated computer vision pipeline combining YOLO vehicle detection with Euclidean distance tracking across consecutive video frames to maintain consistent vehicle identities and support real-time traffic flow monitoring.",
      bibtex: `@article{raien2024car,
  title   = {Object detection algorithms for car tracking with Euclidean distance tracking and YOLO},
  author  = {Raien, R. and Renaldi, A. and Steven, S. F. and Achmad, S. and Sutoyo, R.},
  journal = {Procedia Computer Science},
  volume  = {245},
  pages   = {627--636},
  year    = {2024},
  doi     = {10.1016/j.procs.2024.10.289}
}`,
      pdfUrl: "https://doi.org/10.1016/j.procs.2024.10.289",
      pdfLabel: "DOI",
      pdfToastMessage: "Opening Procedia Computer Science (DOI)",
    },
  ],
  experience: [
    {
      role: "Software Engineer",
      organization: "NTT Data (Jakarta, Indonesia)",
      period: "Feb 2026 — Present",
      current: true,
      highlights: [
        "Building enterprise software solutions and deepening hands-on experience across production engineering and system architecture.",
      ],
    },
    {
      role: "Full-Stack Developer Intern",
      organization: "Pro Sistimika Automasi (PROSIA), Indonesia",
      period: "Feb 2024 — Feb 2025",
      highlights: [
        "Engineered full-stack features across React.js frontends and Node.js RESTful services from stakeholder requirements through release, including data synchronization and migration from the legacy system to E-SKA V2.",
        "Designed and optimized PostgreSQL schemas, queries, and indexing while maintaining reliability through unit and integration testing, debugging, and ongoing production monitoring.",
      ],
    },
  ],
  education: [
    {
      period: "2021 – 2025",
      degree: "B.Sc. in Computer Science",
      institution:
        "Binus University, Jakarta — Software Engineering & Machine Learning",
      details:
        "Coursework: Data Structures & Algorithms, Operating Systems, Artificial Intelligence, Software Architecture.",
    },
  ],
  credentials: [
    {
      title: "Foundational C# with Microsoft",
      issuer: "FreeCodeCamp",
      url: "https://www.freecodecamp.org/certification/fcc974efb04-c1d8-453e-8f4f-1cc339bc1d14/foundational-c-sharp-with-microsoft",
    },
    {
      title: "Legacy JavaScript Algorithms and Data Structures",
      issuer: "FreeCodeCamp",
      url: "https://www.freecodecamp.org/certification/fcc974efb04-c1d8-453e-8f4f-1cc339bc1d14/javascript-algorithms-and-data-structures",
    },
    {
      title: "Problem Solving (Intermediate)",
      issuer: "HackerRank",
      url: "https://www.hackerrank.com/certificates/beaa1866b25c",
    },
    {
      title: "JavaScript (Intermediate)",
      issuer: "HackerRank",
      url: "https://www.hackerrank.com/certificates/239ed1208a75",
    },
  ],
  technicalStack: [
    {
      category: "Languages",
      items: ["TypeScript", "Python", "C++", "C", "Java", "SQL", "LaTeX"],
    },
    {
      category: "Frameworks",
      items: ["React.js", "Next.js", "Node.js", "NestJS", "FastAPI"],
    },
    {
      category: "Data & Queues",
      items: ["PostgreSQL", "MySQL", "Redis", "RabbitMQ"],
    },
    {
      category: "Infra & Tooling",
      items: ["Docker", "Kubernetes", "CI/CD", "Git"],
    },
    {
      category: "Spoken",
      items: ["Indonesian (Native)", "English (Fluent)"],
    },
  ],
  footer: {
    summary:
      "Software Engineer at NTT Data. B.Sc. in Computer Science, Binus University. Based in Jakarta, Indonesia.",
    copyright: "2026 Steven Jorgensen",
    updatedText: "Updated December 2026 — Jakarta, UTC+7",
    sections: [
      { label: "Overview", href: "#top" },
      { label: "Publications", href: "#publications" },
      { label: "Experience", href: "#experience" },
      { label: "Education", href: "#education" },
      { label: "Credentials", href: "#credentials" },
      { label: "Stack", href: "#stack" },
    ],
  },
};
