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
  pdfToastMessage: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  current?: boolean;
  highlights?: string[];
}

export interface CredentialItem {
  period: string;
  title: string;
  subtitle: string;
}

export interface TechSkill {
  name: string;
  primary?: boolean;
}

export interface TechStackGroup {
  category: string;
  items: TechSkill[];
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
    title: "Reza Pratama — Senior Software Engineer & Research Scientist",
    description:
      "Senior Software Engineer & Research Scientist building high-throughput distributed systems and reliable AI infrastructure.",
  },
  profile: {
    shortName: "R. Pratama",
    fullName: "Reza Pratama",
    initials: "RP",
    role: "Senior Software Engineer & Research Scientist",
    location: "Jakarta, Indonesia",
    email: "reza@pratama.dev",
    bio: "I build high-throughput distributed systems and conduct applied research in reliable AI infrastructure. Over seven years writing Rust, Python, and Go, my work has focused on engineering from first principles and turning stubborn production bottlenecks into measured systems research.",
    cv: {
      label: "CV (PDF)",
      // Set href (e.g. "/cv.pdf") to trigger a real file download/open
      href: undefined,
      toastMessage: "Downloading CV (PDF)",
    },
    socialLinks: [
      {
        label: "GitHub",
        icon: "github",
        href: undefined,
        toastMessage: "Opening GitHub",
      },
      {
        label: "Scholar",
        icon: "scholar",
        href: undefined,
        toastMessage: "Opening Google Scholar",
      },
      {
        label: "LinkedIn",
        icon: "linkedin",
        href: undefined,
        toastMessage: "Opening LinkedIn",
      },
    ],
    frontMatter: [
      {
        label: "Specialization",
        value: "Distributed systems, inference serving, execution sandboxes",
      },
      {
        label: "Core languages",
        value: "Rust, Python, Go, TypeScript",
      },
      {
        label: "Recent venues",
        value: "MLSys 2026 (preprint), NeurIPS Workshop 2025, ACM SOSP 2024",
      },
    ],
  },
  publications: [
    {
      id: "pratama2026latency",
      title:
        "Latency-Bounded Routing for Heterogeneous LLM Inference Clusters",
      venue: "MLSys 2026 (Preprint)",
      authors: "Reza Pratama, D. Kusuma, R. Tan",
      summary:
        "Models multi-provider inference routing as constrained online scheduling, reducing p99 time-to-first-token by 38% with under 1.2 ms proxy overhead.",
      abstract:
        "Enterprise AI gateways multiplex traffic across inference endpoints with shifting queue depths and mixed quantization tiers. We introduce a Lyapunov-guided scheduler in Rust that tracks empirical token latency distributions and provably bounds p99 SLO violations without triggering retry amplification.",
      bibtex: `@inproceedings{pratama2026latency,
  title     = {Latency-Bounded Routing for Heterogeneous LLM Inference Clusters},
  author    = {Pratama, Reza and Kusuma, D. and Tan, R.},
  booktitle = {Proceedings of Machine Learning and Systems (MLSys)},
  year      = {2026}
}`,
      pdfUrl: undefined,
      pdfToastMessage: "Opening preprint PDF",
    },
    {
      id: "pratama2025capability",
      title:
        "Capability-Typed Execution Sandboxes for Autonomous Code-Editing Agents",
      venue: "NeurIPS Workshop 2025",
      authors: "Reza Pratama, S. Wijaya",
      summary:
        "Defines a compact capability-checked intermediate representation between model tool calls and the host OS, cutting agent execution failures by 61%.",
      abstract:
        "Autonomous coding agents frequently fail due to partial filesystem mutation, malformed shell arguments, and unintended privilege escalation. Placing a typed capability IR between tool emission and host execution enables static dry-run validation and transactional rollback with negligible latency.",
      bibtex: `@inproceedings{pratama2025capability,
  title     = {Capability-Typed Execution Sandboxes for Autonomous Code-Editing Agents},
  author    = {Pratama, Reza and Wijaya, S.},
  booktitle = {NeurIPS Workshop on Foundation Model Agents},
  year      = {2025}
}`,
      pdfUrl: undefined,
      pdfToastMessage: "Opening workshop PDF",
    },
    {
      id: "chen2024compaction",
      title:
        "Lock-Free Span Compaction for High-Throughput Distributed Tracing",
      venue: "ACM SOSP Poster 2024",
      authors: "L. Chen, Reza Pratama, H. Santoso",
      summary:
        "Sustains 1.8M spans/sec per core using cache-aligned per-core ring buffers and AVX2 delta encoding, halving cross-region telemetry egress.",
      abstract:
        "At high request rates, serializing trace spans competes directly with application compute. Aligning span dictionaries to cache lines with lock-free per-core rings lowers tail collector memory by 54% under bursty production load.",
      bibtex: `@inproceedings{chen2024compaction,
  title     = {Lock-Free Span Compaction for High-Throughput Distributed Tracing},
  author    = {Chen, L. and Pratama, Reza and Santoso, H.},
  booktitle = {ACM SOSP Poster Session},
  year      = {2024}
}`,
      pdfUrl: undefined,
      pdfToastMessage: "Opening poster PDF",
    },
  ],
  experience: [
    {
      role: "Senior Software Engineer & Applied Researcher",
      organization: "Tridorian (Singapore)",
      period: "Jun 2025 — Present",
      current: true,
      highlights: [
        "Built a Rust AI gateway and document extraction engine handling multi-format retrieval, latency-aware provider routing, and automatic Vertex AI / Gemini fallback.",
        "Turned production tail-latency telemetry into a publishable online scheduling heuristic, cutting p99 latency by 38% and inference spend by 27%.",
      ],
    },
    {
      role: "Senior Backend & ML Systems Engineer",
      organization: "eFishery (Indonesia)",
      period: "Jun 2021 — Feb 2025",
      highlights: [
        "Led architecture and delivery for an AI/ML engineering group while staying hands-on in distributed backend design, Rust/Go services, and production observability.",
        "Shipped a satellite-imagery pond mapping pipeline covering 18,000+ aquaculture sites remotely, eliminating manual field verification bottlenecks.",
      ],
    },
    {
      role: "Backend Engineer",
      organization: "Vision+ (Indonesia)",
      period: "Sep 2020 — Jun 2021",
      highlights: [
        "Built low-latency streaming catalog and personalization APIs serving 2M+ monthly active users with end-to-end distributed tracing.",
      ],
    },
    {
      role: "Python Engineer",
      organization: "PT. Daya Gagas Indonesia (Indonesia)",
      period: "Feb 2020 — Jun 2020",
    },
    {
      role: "Software Engineer",
      organization: "7Langit (Indonesia)",
      period: "Oct 2019 — Nov 2019",
    },
  ],
  credentials: [
    {
      period: "2021 – 2023",
      title: "M.Sc. in Computer Science (Systems & Machine Learning)",
      subtitle:
        "Institut Teknologi Bandung — Thesis on adaptive scheduling for latency-sensitive inference pipelines",
    },
    {
      period: "2025 – 2027",
      title: "Professional Cloud Developer",
      subtitle: "Google Cloud — Issued Nov 2025, Credential ID 8dd52fe6a1",
    },
    {
      period: "2024 – Present",
      title: "Workshop Program Reviewer",
      subtitle:
        "MLSys and NeurIPS Workshops on Systems for ML and Reliable Agents",
    },
  ],
  technicalStack: [
    {
      category: "Languages",
      items: [
        { name: "Rust", primary: true },
        { name: "Python", primary: true },
        { name: "Go", primary: true },
        { name: "TypeScript", primary: true },
        { name: "C++" },
        { name: "SQL" },
      ],
    },
    {
      category: "Systems",
      items: [
        { name: "Tokio" },
        { name: "Axum" },
        { name: "FastAPI" },
        { name: "gRPC" },
        { name: "Apache Arrow" },
        { name: "io_uring" },
      ],
    },
    {
      category: "Data & Queues",
      items: [
        { name: "PostgreSQL" },
        { name: "DuckDB" },
        { name: "BigQuery" },
        { name: "Redis" },
        { name: "Kafka" },
        { name: "RabbitMQ" },
      ],
    },
    {
      category: "Cloud & Infra",
      items: [
        { name: "GCP" },
        { name: "Docker" },
        { name: "Kubernetes" },
        { name: "CI/CD" },
      ],
    },
    {
      category: "Observability",
      items: [
        { name: "OpenTelemetry" },
        { name: "Jaeger" },
        { name: "Grafana" },
        { name: "Prometheus" },
      ],
    },
    {
      category: "AI & Research",
      items: [
        { name: "PyTorch" },
        { name: "vLLM" },
        { name: "Vertex AI" },
        { name: "Agentic Systems" },
        { name: "RAG" },
        { name: "Evals" },
      ],
    },
  ],
  footer: {
    summary:
      "Senior Software Engineer & Research Scientist. M.Sc., ITB. Based in Jakarta, Indonesia.",
    copyright: "2026 Reza Pratama",
    updatedText: "Updated December 2026 — Jakarta, UTC+7",
    sections: [
      { label: "Overview", href: "#top" },
      { label: "Research", href: "#research" },
      { label: "Experience", href: "#experience" },
      { label: "Education", href: "#education" },
      { label: "Stack", href: "#stack" },
    ],
  },
};
