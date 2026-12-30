// ─── Central Content Data ─────────────────────────────────────
// Single source of truth. Edit here to update the entire site.

export const personalInfo = {
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
    "https://jainam-chheda.vercel.app",
  name: "Jainam Chheda",
  title: "Business Design · Operations · Analytics",
  tagline: "Turning operational complexity into clear decisions.",
  positionStatement:
    "I combine process analysis, data, and structured problem-solving to improve workflows and support better business decisions.",
  location: "Mumbai, India",
  email: "jbchheda03@gmail.com",
  linkedin: "https://www.linkedin.com/in/jainam-chheda",
  github: "https://github.com/jainam03",
  resumeUrl: "/resume-latest.pdf",
  openToWork: false,
  seekingRole: "Former Procurement Analyst Intern @ Roquette",
};

export const about = {
  headline: "Business design student. Operations analyst. Structured problem-solver.",
  paragraphs: [
    "Second-year PGDM (Business Design) student at WeSchool with a B.E. in Information Technology and experience in procurement analytics and process analysis.",
    "I diagnose ambiguous operational problems through journey mapping, VA/NVA analysis and stakeholder research, and turn findings into dashboards, digital workflows and AI-enabled prototypes. Seeking operations, supply chain, analytics and process improvement roles.",
  ],
  traits: [
    "Process Analysis",
    "Root Cause Analysis",
    "Data-led Decisions",
    "Stakeholder Collaboration",
  ],
};

export const education = [
  {
    degree: "PGDM – Business Design",
    institution: "WeSchool (Prin. L.N. Welingkar Institute)",
    period: "2025 – 2027",
    location: "Mumbai",
    grade: "8.17 / 10",
    highlights: [
      "Major: Design Thinking, Strategy & Consulting",
      "Functional Concentration: Operations",
      "Projects span process analysis (QSR, DigiYatra), analytics (procurement) and sustainability analysis (C&D waste).",
    ],
  },
  {
    degree: "B.E. – Information Technology",
    institution: "Shah & Anchor Kutchhi Engineering College",
    period: "2020 – 2024",
    location: "Mumbai",
    grade: "76.20%",
    highlights: [
      "Published 1 research paper in a peer-reviewed journal",
      "Runners-up at Global Deepfake Discovery Hackathon (Cyber Peace Foundation)",
    ],
  },
];

type ProjectArtifactBase = {
  type: "presentation" | "prototype";
  label: string;
  available: boolean;
  unavailableReason?: string;
};

export type ProjectArtifact =
  | (ProjectArtifactBase & { mode: "storage-pdf"; storageKey: string })
  | (ProjectArtifactBase & {
      mode: "pdf" | "external" | "iframe";
      url: string;
    });

export type ProjectFocus = "operations" | "analytics" | "product" | "technology";

export type Project = {
  id: string;
  slug: string;
  title: string;
  domain: string;
  projectType: string;
  focusAreas: ProjectFocus[];
  teamContext?: string;
  period: string;
  summary: string;
  tags: string[];
  impact: string;
  problem: string;
  approach: string;
  tools: string[];
  insights: string[];
  outcome: string;
  artifacts?: ProjectArtifact[];
};

export const projects: Project[] = [
  {
    id: "p6",
    slug: "digiyatra-passenger-journey",
    title: "DigiYatra — Passenger Journey & Check-in Redesign",
    domain: "Product & Process Analysis",
    projectType: "Product proposal",
    focusAreas: ["product", "operations"],
    teamContext: "Group 9 team project",
    period: "Aug '26 – Sept '26",
    summary:
      "Analyzed passenger friction in DigiYatra and proposed a clearer boarding-pass flow with API/PNR-enabled auto-sync.",
    tags: ["Journey Mapping", "UX Audit", "API / PNR Integration", "Biometric Recovery"],
    impact: "Proposed single booking entry · API/PNR sync concept · Clearer recovery guidance",
    problem:
      "The passenger journey had broken boarding-pass uploads, confusing 'Hub & Spoke' language, overlapping calls to action, and biometric errors that could leave travelers blocked.",
    approach:
      "Reviewed the frequent-flyer and first-time-traveler journeys, mapped process, cognitive, UI, and technical friction, then prioritized a single prominent booking action and an API/PNR-enabled boarding-pass sync concept.",
    tools: ["Passenger Journey Analysis", "UX Audit", "Persona Mapping", "Product Roadmapping", "Success Metric Design"],
    insights: [
      "Different travelers face different friction: frequent flyers value speed, while first-time travelers need simpler navigation and clearer guidance.",
      "The deck prioritizes a single clear entry point first, then auto-sync and simpler terminology.",
      "Native check-in and reduced support tickets are proposed outcomes; they were not measured in a live rollout.",
    ],
    outcome:
      "Proposed a phased redesign: simplify labels and calls to action, add API/PNR-based booking and boarding-pass sync, clarify biometric recovery, and track adoption, funnel drop-off, and support-ticket change.",
    artifacts: [
      {
        type: "presentation",
        label: "View Presentation",
        mode: "storage-pdf",
        storageKey: "digiyatra",
        available: true,
      },
    ],
  },
  {
    id: "p1",
    slug: "qsr-process-analysis",
    title: "Process Analysis — QSR & Retail",
    domain: "Operations",
    projectType: "Process analysis",
    focusAreas: ["operations", "analytics"],
    period: "Jul '25 – Dec '25",
    summary:
      "Used Gemba observation and time-motion analysis to map QSR operations and quantify process waste and customer lead time.",
    tags: ["Lean", "Time-Motion Study", "Process Mapping", "QSR"],
    impact: "72.88% non-value-added activity · 31-minute lead time · 8.59% process cycle efficiency",
    problem:
      "The observed QSR process had a 31-minute lead time and substantial non-value-added activity, pointing to bottlenecks and process gaps.",
    approach:
      "Conducted a Gemba walk and time-motion study to map the as-is process, quantify non-value-added activity, and design a more efficient to-be workflow.",
    tools: ["Time-Motion Study", "Lean / VSM", "MS Excel", "Process Mapping"],
    insights: [
      "72.88% of observed activity was non-value-added.",
      "Process cycle efficiency was 8.59%, highlighting a large improvement opportunity.",
    ],
    outcome:
      "Designed to-be workflows addressing the measured process gaps and inefficiencies.",
    artifacts: [
      {
        type: "presentation",
        label: "View Presentation",
        mode: "storage-pdf",
        storageKey: "qsr",
        available: true,
      },
    ],
  },
  {
    id: "p7",
    slug: "loopsociety-complaint-management",
    title: "LoopSociety — Housing-Society Complaint Management",
    domain: "Product & Process Design",
    projectType: "Workflow prototype",
    focusAreas: ["product", "operations"],
    teamContext: "Group project (2 members)",
    period: "Dec '26",
    summary:
      "Surveyed residents and committee members, then built a complaint management prototype with duplicate detection, assignment and resolution tracking.",
    tags: ["Survey Research", "Process Design", "Workflow Design", "AI Prototype"],
    impact: "17/20 and 18/20 survey respondents reported complaint and recurring-issue gaps",
    problem:
      "Residents reported complaints getting lost in informal communication channels (17/20 survey respondents), and recurring issues were poorly coordinated within wings (18/20 respondents).",
    approach:
      "Surveyed residents and committee members, then built a housing-society complaint management prototype in Google AI Studio with resident- and committee-facing workflows.",
    tools: ["Google AI Studio", "Survey Research", "Workflow Design"],
    insights: [
      "Fragmented complaint handling affected committee coordination.",
      "Structured tracking and handover workflows make recurring issues visible.",
    ],
    outcome:
      "Prototype with duplicate detection, complaint assignment, resolution tracking and handover workflows.",
    artifacts: [
      {
        type: "presentation",
        label: "View Presentation",
        mode: "storage-pdf",
        storageKey: "loopsociety",
        available: true,
      },
      {
        type: "prototype",
        label: "View Prototype",
        mode: "external",
        url: "https://loopsociety.ai.studio/",
        available: true,
      },
    ],
  },
  {
    id: "p2",
    slug: "customised-gifting-platform",
    title: "Customised Gifting Platform — UX Digitisation",
    domain: "Product & UX",
    projectType: "Workflow prototype",
    focusAreas: ["product"],
    period: "Nov '25 – Jan '26",
    summary:
      "Mapped a gifting platform's order lifecycle and designed an AI-enabled coordination prototype.",
    tags: [
      "UX Research",
      "Workflow Design",
      "AI Prototype",
      "Stakeholder Mapping",
    ],
    impact: "Workflow prototype designed for handoffs across 3 stakeholder groups",
    problem:
      "The platform had fragmented coordination across customers, vendors, and manufacturers — causing fulfilment delays, poor order visibility, and repeated alignment failures at handoff points.",
    approach:
      "Conducted multi-stakeholder primary research (customers, vendors, manufacturers) to map the full order lifecycle. Identified visibility gaps and coordination bottlenecks at each handoff. Designed an AI-enabled workflow prototype for real-time order tracking, exception handling, and cross-stakeholder communication.",
    tools: [
      "Stakeholder Interviews",
      "Workflow Mapping",
      "Figma",
      "Notion",
      "AI Prototype Design",
    ],
    insights: [
      "Fulfilment failures clustered at handoff points — not in execution itself, but in transition ownership.",
      "Standard tracking tools lacked exception-awareness; alerts were reactive, not predictive.",
    ],
    outcome:
      "Delivered an AI-enabled workflow prototype for clearer order visibility, exception handling, and handoff ownership.",
    artifacts: [
      {
        type: "presentation",
        label: "View Presentation",
        mode: "storage-pdf",
        storageKey: "gifting",
        available: true,
      },
      {
        type: "prototype",
        label: "View Prototype",
        mode: "external",
        url: "https://wrapcraft.lovable.app",
        available: true,
      },
    ],
  },
  {
    id: "p3",
    slug: "construction-demolition-waste",
    title: "C&D Waste Lifecycle Analysis — GCL Project",
    domain: "Sustainability & Analytics",
    projectType: "Lifecycle analysis",
    focusAreas: ["operations", "analytics"],
    period: "Nov '25 – Apr '26",
    summary:
      "Mapped the construction and demolition waste lifecycle and identified traceability gaps and opportunities to improve process visibility.",
    tags: [
      "Lifecycle Analysis",
      "Workflow Analysis",
      "Sustainability",
      "Prototype",
    ],
    impact: "End-to-end lifecycle map · stakeholder and material flow analysis",
    problem:
      "The C&D waste lifecycle had process gaps, operational risks, and limited traceability across collection, transportation, processing, and disposal.",
    approach:
      "Mapped end-to-end material and stakeholder flows to identify inefficiencies and traceability gaps, then assessed technology-enabled interventions for improved visibility and control.",
    tools: [
      "Workflow Analysis",
      "Stakeholder Mapping",
      "Material Flow Analysis",
      "Prototype Design",
    ],
    insights: [
      "Process and traceability gaps appeared across multiple stages of the waste lifecycle.",
      "Stakeholder and material-flow mapping helped surface opportunities to improve visibility and resource use.",
    ],
    outcome:
      "Delivered a lifecycle analysis with proposed interventions to improve process visibility, resource utilization, and operational control.",
    artifacts: [
      {
        type: "presentation",
        label: "View Presentation",
        mode: "storage-pdf",
        storageKey: "traceCarbon",
        available: true,
      },
      {
        type: "prototype",
        label: "View Prototype",
        mode: "external",
        url: "https://tracecarbon-sustainability.vercel.app/",
        available: true,
      },
    ],
  },
  {
    id: "p4",
    slug: "fakebreaker-audio-deepfake-detection",
    title: "FakeBreaker — Audio Deepfake Detection",
    domain: "AI / ML Research",
    projectType: "Research and model project",
    focusAreas: ["technology", "analytics"],
    period: "Aug '23 – May '24",
    summary:
      "Developed an audio deepfake detection app using Python, Flask, and PyTorch, evaluated on 3,695 labelled audio samples with ~90% accuracy.",
    tags: ["Python", "Flask", "PyTorch", "RNN", "Audio Processing"],
    impact: "3,695 labelled audio samples · ~90% accuracy · NFSU publication · Hackathon runners-up",
    problem:
      "With the proliferation of AI-generated audio, distinguishing real from deepfake voice content is a high-stakes security challenge — yet accessible, accurate detection tools remain scarce.",
    approach:
      "Developed an audio deepfake detection application using Python, Flask, and PyTorch to classify recordings as authentic or fake with confidence scores; evaluated on 3,695 labelled audio samples, achieving approximately 90% accuracy.",
    tools: [
      "Python",
      "Flask",
      "PyTorch",
      "RNN / Deep Learning",
      "Audio Preprocessing",
    ],
    insights: [
      "The project focused on measurable model evaluation across labelled real and deepfake audio samples.",
      "The work contributed to a co-authored review paper published in the NFSU Journal of Cyber Security & Digital Forensics.",
    ],
    outcome:
      "Functional deepfake detection model. Co-authored a review paper published in the NFSU Journal of Cyber Security & Digital Forensics (Jun '24). Team placed Runners-up at the Global Deepfake Discovery Hackathon organised by Cyber Peace Foundation (Mar '24).",
    artifacts: [
      {
        type: "prototype",
        label: "View Prototype",
        mode: "external",
        url: "https://fakebreaker.vercel.app/",
        available: true,
      },
    ],
  },
];

export type Experience = {
  role: string;
  organization: string;
  period: string;
  impact: string[];
  tools: string[];
};

export const experience: Experience[] = [
  {
    role: "Procurement Analyst Intern",
    organization: "Roquette",
    period: "May 2026 – Jul 2026",
    impact: [
      "Built a multi-source Power BI dashboard integrating pricing, inventory and demand-supply data into a unified decision-support view for purchase planning.",
      "Narrowed 30–35 candidate pricing drivers to 5–6 recurring demand-supply drivers with procurement stakeholders, using persona and journey mapping to align the dashboard to purchase-manager needs.",
      "Rebuilt the Power BI calendar model across three reporting conventions and built a Python/GitHub Actions extraction pipeline, with a documented Excel refresh process for handover.",
    ],
    tools: [
      "Power BI",
      "Procurement Analytics",
      "Demand Planning",
      "Python",
      "Excel",
    ],
  },
];

export type Skill = {
  category: string;
  items: string[];
  icon: string;
};

export const skills: Skill[] = [
  {
    category: "Operations & Process",
    icon: "⚙️",
    items: [
      "Process Analysis",
      "Workflow Design",
      "Process Mapping",
      "Process Improvement",
      "Lean (VA/NVA, Gemba, Cycle Efficiency)",
      "Demand-Supply Analysis",
      "Purchase Planning",
      "Requirements Gathering",
    ],
  },
  {
    category: "Data & Analytics",
    icon: "📊",
    items: [
      "Data Analysis",
      "Dashboard Development",
      "Power BI",
      "SQL (Basic)",
      "Python (Basic)",
      "MS Excel",
      "Tableau",
      "Business Intelligence",
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "💻",
    items: [
      "MS Excel",
      "Power BI",
      "Tableau",
      "SQL",
      "Python",
      "GitHub",
      "Notion",
      "Figma",
      "Canva",
    ],
  },
  {
    category: "Professional Skills",
    icon: "🎯",
    items: [
      "Structured Problem Solving",
      "Stakeholder Management",
      "Cross-functional Collaboration",
      "Communication",
      "Requirements Writing",
    ],
  },
];

export type Certification = {
  title: string;
  issuer: string;
  year: string;
};

export const certifications: Certification[] = [
  {
    title: "AI Fluency Framework & Foundation",
    issuer: "Anthropic",
    year: "2026",
  },
  {
    title: "Prompt Engineering Basics",
    issuer: "Coursera",
    year: "2025",
  },
];

export const aiTools = [
  "OpenAI Codex",
  "Claude",
  "GitHub Copilot",
  "Google AI Studio",
  "Gemini",
  "NotebookLM",
];

export const languages = ["English", "Hindi", "Gujarati", "Marathi"];
export const interests = ["Cricket", "Chess", "Music"];

export type Leadership = {
  role: string;
  organization: string;
  period: string;
  impact?: string;
};

export const leadership: Leadership[] = [
  {
    role: "Member, Management Council",
    organization: "WeSchool",
    period: "Apr '26 – Present",
  },
  {
    role: "Technical Secretary",
    organization: "IT Department Student Council",
    period: "Feb '23 – Sept '23",
    impact:
      "Led execution of 6 large-scale events with 208 participants — coordinated cross-functional teams, managed logistics, and ensured smooth on-ground operations.",
  },
];

export const achievements = [
  "Runners-up — Global Deepfake Discovery Hackathon, Cyber Peace Foundation (Mar '24)",
  "Top 50 — SIH 2025 Internal Hackathon at WeSchool; advanced to National Round (Dec '25)",
  "Publication — Co-authored review paper, NFSU Journal of Cyber Security & Digital Forensics (Jun '24)",
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];
