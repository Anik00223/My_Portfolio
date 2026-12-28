export type ProjectCategory =
  | "All"
  | "AI & NLP"
  | "Research"
  | "Computer Vision"
  | "Product";

export type ProjectStatusTone =
  | "presented"
  | "deployed"
  | "prototype"
  | "concept"
  | "ongoing"
  | "planned";

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  status: string;
  statusTone: ProjectStatusTone;
  categories: ProjectCategory[];
  year: string;
  summary: string;
  stack: string[];
  editableNote?: string;
  caseStudyHref?: string;
  repoHref?: string;
  liveHref?: string;
  featured?: boolean;
}

export interface FlagshipCaseStudy {
  slug: "wastelens-ai" | "fitforge" | "dailyearn";
  number: string;
  title: string;
  tagline: string;
  status: string;
  year: string;
  accent: string;
  accentSoft: string;
  summary: string;
  problem: string;
  highlights: { label: string; value: string; note: string }[];
  architectureSteps: { step: string; title: string; detail: string }[];
  verifiedStack: string[];
  limitations: string[];
  repoHref?: string;
  liveHref?: string;
  extraLink?: { label: string; href: string };
  screenshot?: { src: string; alt: string; caption: string };
  mobileScreenshot?: { src: string; alt: string };
  honestNote?: string;
}

export interface PortalItem {
  id: string;
  number: string;
  title: string;
  editorialSubtitle: string;
  domainFilter: ProjectCategory;
  targetSection: "work" | "research";
  glyph: string;
  accent: string;
  tagline: string;
  projectsCountLabel: string;
  previewTags: string[];
}

export interface ClariMedExample {
  id: "assamese" | "bengali";
  languageLabel: string;
  scriptLabel: string;
  scenarioLabel: string;
  instructionText: string;
  instructionEnglish: string;
  patientReplyText: string;
  patientReplyEnglish: string;
  outcome: "PASS" | "RETRY" | "REFER";
  outcomeNote: string;
  slots: {
    key: "Drug" | "Dose" | "Frequency" | "Duration" | "Route" | "Food";
    expected: string;
    extracted: string;
    status: "matched" | "mismatch" | "fallback";
  }[];
}

export interface TechGroup {
  id: string;
  label: string;
  description: string;
  angleDeg: number;
  accent: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface WorkExperienceItem {
  company: string;
  designation: string;
  period: string;
  duration: string;
  description: string;
}

/**
 * SINGLE SOURCE OF TRUTH — EDIT PORTFOLIO CONTENT HERE
 *
 * Note on email: Prompt text listed `dasa81211@gmail.com` while the uploaded
 * PDF resume lists `dasa8211@gmail.com`. Update `SITE_PROFILE.email` once confirmed.
 */
export const SITE_PROFILE = {
  name: "Anik Das",
  shortName: "Anik",
  initials: "AD",
  location: "Cachar, Assam, India",
  timezone: "Asia/Kolkata",
  degree: "B.Tech, Computer Science & Engineering",
  specialization: "Specialization: Artificial Intelligence & Machine Learning",
  university: "Assam Down Town University",
  duration: "2024 – 2028",
  email: "dasa81211@gmail.com",
  phone: "+91 8011917644",
  phoneHref: "tel:+918011917644",
  github: "https://github.com/Anik00223",
  linkedin: "https://www.linkedin.com/in/anik-das-893080395/",
  resumePath: "/anik-das-resume.pdf",
  portraitPath: "/images/anik-portrait.jpg",
  amritPhotoPath: "/images/amrit-2026.jpg",
  tagline:
    "Research-driven thinking. Engineering-focused execution. Building technology with purpose.",
  heroRoles: [
    "AI/ML Developer",
    "AI Researcher",
    "Software Developer",
    "Creative Technologist",
  ],
  heroLead:
    "An AI/ML developer and researcher exploring the intersection of intelligence, engineering and creativity.",
  contactFormEndpoint: "",
};

/**
 * WORK EXPERIENCE — COMPANY-ONLY, CONFIDENTIALITY-SAFE
 * Keep strictly general: company name, official designation, verified dates.
 */
export const WORK_EXPERIENCE: WorkExperienceItem[] = [
  {
    company: "Yaag Udyog Private Limited",
    designation: "AI/ML Intern",
    period: "23 Jul 2026 – 12 Aug 2026",
    duration: "3 weeks",
    description:
      "Professional internship experience involving technology development and practical engineering work.",
  },
];

/**
 * THREE PRIMARY PRIORITY FLAGSHIPS — Verified directly from local project source code.
 */
export const PRIORITY_FLAGSHIPS: FlagshipCaseStudy[] = [
  {
    slug: "wastelens-ai",
    number: "01",
    title: "WasteLens AI",
    tagline: "Dual-Head Waste Classification with Client-Side OOD Rejection",
    status: "Completed Capstone · Shipped",
    year: "2026",
    accent: "#1F9D76",
    accentSoft: "#6BE0B8",
    summary:
      "Zero-backend browser waste classifier combining a frozen MobileNetV2 backbone with dual softmax + sigmoid out-of-distribution (OOD) rejection heads in TensorFlow.js 4.22.0.",
    problem:
      "Standard softmax classifiers force non-waste objects and cluttered scenes into a waste bin with high confidence. WasteLens adds a dedicated rejection head (threshold 0.0702) and explicit Supported / Uncertain / Unsupported verdict states — running 100% locally in the browser for privacy.",
    highlights: [
      { label: "Test Accuracy", value: "98.13%", note: "Held-out split (1,233 images)" },
      { label: "Macro F1", value: "0.9721", note: "4-class taxonomy" },
      { label: "Rejection AUROC", value: "0.9997", note: "99.64% OOD @ 1.78% FRR" },
      { label: "Automated Tests", value: "102", note: "42 Pytest + 60 JS decision tests" },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "224×224 Client Preprocessing",
        detail: "TensorFlow.js decodes RGB locally, resizes bilinearly to 224×224, and scales to [-1, 1] matching Keras training parity (Δmax < 3.64e-6).",
      },
      {
        step: "02",
        title: "Frozen MobileNetV2 + Shared fc_256",
        detail: "ImageNet-pretrained backbone feeds GlobalAveragePooling2D, Dropout(0.2), and Dense(256, ReLU) with 328,964 trainable parameters.",
      },
      {
        step: "03",
        title: "Dual-Head Softmax + Sigmoid OOD",
        detail: "Outputs 4-bin probabilities (recyclable, organic, hazardous, general trash) alongside a calibrated rejection score gated at 0.0702.",
      },
      {
        step: "04",
        title: "3-State Verdict & Experimental Multi-Region",
        detail: "Returns Supported, Uncertain, or Unsupported. Optional 8-window fixed spatial crop heuristic is clearly flagged as experimental (not trained detection).",
      },
    ],
    verifiedStack: [
      "Python",
      "TensorFlow / Keras",
      "TensorFlow.js 4.22.0",
      "MobileNetV2",
      "OOD Rejection",
      "HTML / JS",
      "Pytest",
      "Vercel",
    ],
    limitations: [
      "Trained mostly on plain-background single items — real-world surfaces (e.g., banana peel on cluttered table) can trigger false rejections.",
      "Glossy manufactured non-waste items (e.g., phones) can occasionally bypass rejection as recyclable.",
      "Multi-Region Analysis uses 8 fixed spatial proposal windows, not a trained bounding-box detector.",
    ],
    repoHref: "https://github.com/Anik00223/WasteLens",
    extraLink: {
      label: "Open Colab Demo",
      href: "https://colab.research.google.com/drive/1SYnsyTtRQYxvIsuwC-NXcvBxJwGxq8nQ?usp=sharing",
    },
    screenshot: {
      src: "/images/wastelens-demo.jpg",
      alt: "WasteLens browser app classifying batteries as Hazardous locally via TensorFlow.js",
      caption: "Verified WasteLens client-side web demo (Hazardous classification, 100% browser inference).",
    },
    mobileScreenshot: {
      src: "/images/wastelens-mobile.jpg",
      alt: "WasteLens mobile web interface",
    },
  },
  {
    slug: "fitforge",
    number: "02",
    title: "FitForge",
    tagline: "Django + Agno Multi-Agent Fitness & Nutrition Platform",
    status: "Full-Stack Build · Verified Codebase",
    year: "2026",
    accent: "#3B6DFF",
    accentSoft: "#8FB0FF",
    summary:
      "Modular Django fitness platform orchestrating specialized Diet Specialist and Fitness Coach AI agents via Agno (NVIDIA Llama 3.3 70B Instruct) alongside workout tracking, nutrition logs, REST APIs, Redis caching, and Docker.",
    problem:
      "Generic workout generators ignore dietary style, Indian meal staples, allergies, and progressive overload tracking. FitForge separates accounts, tracking, nutrition, and AI planning into modular Django apps backed by hardened production settings and rate-limited agent orchestration.",
    highlights: [
      { label: "Backend Core", value: "Django 4.2", note: "+ DRF 3.15.1 REST API" },
      { label: "Agent Model", value: "Llama 3.3", note: "70B Instruct via agno[nvidia]" },
      { label: "Core Apps", value: "4 Modules", note: "accounts, tracker, nutrition, ai_planner" },
      { label: "Hardening", value: "Redis + Docker", note: "WhiteNoise, Gunicorn, HSTS, throttles" },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "Modular Django App Routing",
        detail: "Splits user accounts, landing/workout tracker, nutrition logging, AI planner, and DRF /api/ endpoints with session auth and anon/user throttling.",
      },
      {
        step: "02",
        title: "Agno Diet & Fitness Agents",
        detail: "DietAgent outputs 7-day Indian & international meal plans with macros, hydration, and shopping lists; FitnessAgent creates 7-day plans with warm-up, RPE, and cool-down.",
      },
      {
        step: "03",
        title: "Rate Limiting & Retry Guardrails",
        detail: "Thread-locked 3-second minimum interval limiter and exponential retry decorator (max_retries=2) wrap every outbound agent call.",
      },
      {
        step: "04",
        title: "Production-Ready Runtime",
        detail: "Configured for PostgreSQL (psycopg2-binary) or SQLite dev, django-redis caching, WhiteNoise static compression, Gunicorn WSGI, and Docker Compose.",
      },
    ],
    verifiedStack: [
      "Python",
      "Django 4.2",
      "Django REST Framework",
      "Agno 1.2.6",
      "NVIDIA Llama 3.3 70B",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Gunicorn",
    ],
    limitations: [
      "Local source repository has no public GitHub remote configured yet — link pending.",
      "Module docstring inside agents.py still references Gemini 2.0 Flash, whereas the active instantiated agents use Nvidia(meta/llama-3.3-70b-instruct).",
    ],
    honestNote:
      "Stack verified directly from FitForge/requirements.txt, docker-compose.yml, config/urls.py, and apps/ai_planner/agents.py.",
  },
  {
    slug: "dailyearn",
    number: "03",
    title: "DailyEarn AI",
    tagline: "Deterministic Hyper-Local Daily Income Decision Engine for Bharat",
    status: "Deployed Production App · 2026",
    year: "2026",
    accent: "#D47126",
    accentSoft: "#F2AC74",
    summary:
      "Converts location, skills, available hours, capital, vehicle, and daily income target into math-backed feasibility verdicts, net-earnings breakdowns, gap levers, and 7-day execution plans — keeping LLMs strictly out of financial arithmetic.",
    problem:
      "AI side-hustle wrappers routinely hallucinate rupee earnings while ignoring fuel costs, platform fees, raw materials, or tier-3 platform availability. DailyEarn computes every rupee deterministically in TypeScript and uses AI only for constrained qualitative tips.",
    highlights: [
      { label: "Backend Tests", value: "98 / 98", note: "Passing Vitest unit suite" },
      { label: "Verified Load", value: "250 Users", note: "211 RPS · 0% 5xx (single instance)" },
      { label: "AI Failover", value: "3-Tier", note: "Groq → NVIDIA → deterministic" },
      { label: "City Registry", value: "5 Cities", note: "Audited locintel-v1 (OSM precision)" },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "Deterministic Financial Engines",
        detail: "TypeScript engines compute gross/net income, platform fees, dynamic fuel formulas, and 42% raw-ingredient margins — zero LLM math.",
      },
      {
        step: "02",
        title: "8-Factor Scoring & Location Intel",
        detail: "Weighted scoring incorporates locintel-v1 (city-level OSM precision, tier coverage, platform availability restrictions) with honest neutral fallback.",
      },
      {
        step: "03",
        title: "Resilient AI Synthesis & Coalescing",
        detail: "Groq (qwen/qwen3.8-27b) primary, NVIDIA fallback, deterministic last — verified identical deterministic recommendation signatures across all 3 paths.",
      },
      {
        step: "04",
        title: "Interactive Simulator & 7-Day Plan",
        detail: "React 18 + Zustand client lets users adjust hours, pricing, and fuel in real time, inspect target-gap levers, and log real-world outcome feedback.",
      },
    ],
    verifiedStack: [
      "TypeScript",
      "React 18",
      "Vite 6",
      "Express 5",
      "Drizzle ORM",
      "PostgreSQL 16",
      "Groq",
      "NVIDIA AI",
      "Zustand",
      "Vitest",
    ],
    limitations: [
      "Redis is not yet configured in production on Render (in-memory rate-limit/cache fallback active; single-instance scope).",
      "Measured load ceiling is 250 concurrent users / 211 RPS / 0 5xx — 100K scale is explicitly NOT_VERIFIED.",
      "Frontend URL verified HTTP 200 live; backend Render API health endpoint timed out during audit (possible free-tier cold start).",
      "Location Intelligence covers 5 audited cities; other cities fall back neutrally without fabricating localities.",
    ],
    repoHref: "https://github.com/Anik00223/DailyEarn-AI",
    liveHref: "https://dailyearn-ai-2.onrender.com",
    extraLink: {
      label: "API Health Check",
      href: "https://dailyearn-ai-1.onrender.com/api/health",
    },
    honestNote:
      "All metrics sourced directly from DailyEarn-AI/docs/SUNSTONE_RELEASE_EVIDENCE.md (runtime commit 17be6e8).",
  },
];

export type DoorRoomId = "flagship" | "research" | "ai-systems" | "product";

export interface DoorConfig {
  id: DoorRoomId;
  plaqueTitle: string;
  plaqueSub?: string;
  roomTitle: string;
  roomSubtitle: string;
  kicker: string;
  color: string;
  colorDark: string;
  frameColor: string;
  sideOfDetails: "right" | "left";
  bullets: string[];
  projectIds: string[];
}

export const DOOR_ROOMS: DoorConfig[] = [
  {
    id: "flagship",
    plaqueTitle: "FLAGSHIP",
    plaqueSub: "TOP 3 BUILDS",
    roomTitle: "Priority Flagships",
    roomSubtitle:
      "My three strongest engineering builds—verified directly from source code, automated test suites, and production deployments.",
    kicker: "WASTELENS AI · FITFORGE · DAILYEARN AI",
    color: "#1E6E58",
    colorDark: "#124234",
    frameColor: "#338C73",
    sideOfDetails: "right",
    bullets: [
      "WasteLens AI — 98.13% test acc · 0.9997 OOD AUROC",
      "FitForge — Django 4.2 + Agno + Llama 3.3 70B",
      "DailyEarn AI — 98/98 tests · 250 users / 0% 5xx",
      "Dedicated case-study pages for all 3 flagships",
      "Honest limitations & verified metrics only",
    ],
    projectIds: ["wastelens-ai", "fitforge", "dailyearn"],
  },
  {
    id: "research",
    plaqueTitle: "RESEARCH",
    plaqueSub: "AMRIT 2026",
    roomTitle: "Research Flagship",
    roomSubtitle:
      "Peer-reviewed inquiry exploring how patients understand prescribed medication instructions in Assamese and Bengali, presented orally at AMRIT 2026.",
    kicker: "EVIDENCE, EVALUATION & HONEST METRICS",
    color: "#5E6471",
    colorDark: "#383C45",
    frameColor: "#787F8D",
    sideOfDetails: "right",
    bullets: [
      "Accepted oral presentation at AMRIT 2026",
      "300 prescribed scenarios · 33 tracks · 4 routes",
      "9,108 evaluated replies (~67% unseen wording)",
      "0.7% false acceptance rate (P4 + slot-based)",
      "14.8% false escalation · 6.75% false block",
    ],
    projectIds: ["clarimed-ai"],
  },
  {
    id: "ai-systems",
    plaqueTitle: "AI &",
    plaqueSub: "CONCEPTS",
    roomTitle: "AI Systems & Roadmap",
    roomSubtitle:
      "Additional concepts and planned flagship initiatives framed transparently without exaggerating unfinished functionality.",
    kicker: "CONCEPTS & IN-DEVELOPMENT PROJECTS",
    color: "#2E6DB8",
    colorDark: "#1C4982",
    frameColor: "#4881C7",
    sideOfDetails: "left",
    bullets: [
      "JeevanAI — 3D body & multilingual voice concept",
      "Sentinel AI — Planned flagship (in development)",
      "Rehab AI — Planned project (in development)",
      "Honest lifecycle status tags on every entry",
      "Editable roadmap slots in src/data/portfolio.ts",
    ],
    projectIds: ["jeevan-ai", "sentinel-ai", "rehab-ai"],
  },
  {
    id: "product",
    plaqueTitle: "PRODUCT",
    plaqueSub: "ENGINEERING",
    roomTitle: "Product Engineering",
    roomSubtitle:
      "End-to-end applications built across TypeScript, React, Express, Django, PostgreSQL, TensorFlow.js, and Java.",
    kicker: "FROM FIRST SKETCH TO DEPLOYMENT",
    color: "#D37227",
    colorDark: "#964A12",
    frameColor: "#DF843D",
    sideOfDetails: "left",
    bullets: [
      "DailyEarn AI — Live deployed Render decision app",
      "WasteLens AI — Zero-backend browser TF.js app",
      "FitForge — Modular Django + DRF + Docker platform",
      "HealthMate — Java software engineering project",
      "Production hardening, tests & honest caveats",
    ],
    projectIds: ["dailyearn", "wastelens-ai", "fitforge", "healthmate"],
  },
];

export const CLARIMED_DATA = {
  shortTitle: "ClariMed AI",
  fullTitle:
    "ClariMed AI: Verifying Multilingual Medication Understanding in Assamese and Bengali through Slot-Grounded Teach-Back.",
  venueShort: "AMRIT 2026",
  venueFull:
    "4th International Conference on Advanced Computing, Machine Learning, Robotics and Internet Technologies",
  venueMeta: "23–24 Dec 2026 · Bipin Pal Auditorium, Assam University, Silchar",
  presentationType: "Accepted Oral Research Presentation",
  slots: [
    {
      name: "Drug",
      description: "Verifies the prescribed medication identity without confusion or substitution.",
    },
    {
      name: "Dose",
      description: "Checks exact quantity or unit count reported back by the patient.",
    },
    {
      name: "Frequency",
      description: "Confirms timing cadence (e.g., once vs. twice daily) across phrasing variants.",
    },
    {
      name: "Duration",
      description: "Validates course length or total days of intended administration.",
    },
    {
      name: "Route",
      description: "Ensures correct administration route across the four evaluated routes.",
    },
    {
      name: "Food",
      description: "Grounds meal-timing instructions (before, after, or with food).",
    },
  ],
  workflowStages: [
    {
      step: "01",
      title: "Generate Patient-Facing Instructions",
      short: "Generate",
      detail:
        "Produce clear medication instructions rendered across target regional phrasing in Assamese and Bengali.",
    },
    {
      step: "02",
      title: "Extract Patient Responses",
      short: "Extract",
      detail:
        "Capture the patient's teach-back reply expressing how they intend to take the prescribed medicine.",
    },
    {
      step: "03",
      title: "Identify Medication Slots",
      short: "Slot Parse",
      detail:
        "Map patient phrasing onto the six grounded medication fields: Drug, Dose, Frequency, Duration, Route, and Food.",
    },
    {
      step: "04",
      title: "Detect Contradictions",
      short: "Contradict",
      detail:
        "Compare extracted patient slot values against the prescribed specification to surface mismatches or omissions.",
    },
    {
      step: "05",
      title: "Apply Fallback Verification",
      short: "Fallback",
      detail:
        "Invoke fallback verification when colloquial or unseen wording introduces ambiguity beyond primary slot matching.",
    },
    {
      step: "06",
      title: "Decide: Pass, Retry, or Refer",
      short: "Decide",
      detail:
        "Route each teach-back reply conservatively: Pass if grounded, Retry to clarify gaps, or Refer when safety risk remains.",
    },
  ],
  scaleMetrics: [
    { value: "300", label: "Prescribed Scenarios", note: "Structured regimen specifications" },
    { value: "33", label: "Evaluation Tracks", note: "Spanning four administration routes" },
    { value: "9,108", label: "Patient Replies", note: "Teach-back responses evaluated" },
    { value: "~8,000", label: "Instruction Renderings", note: "Nearly 8,000 multilingual renderings" },
    { value: "~67%", label: "Unseen Wording", note: "Replies using phrasing absent during development" },
  ],
  safetyMetrics: [
    {
      id: "far",
      label: "False Acceptance Rate",
      value: 0.7,
      display: "0.7%",
      config: "P4 + Slot-Based Verification",
      meaning:
        "Proportion of incorrect or contradicted understandings mistakenly marked safe to pass.",
      tone: "emerald" as const,
      maxScale: 25,
    },
    {
      id: "fer",
      label: "False Escalation Rate",
      value: 14.8,
      display: "14.8%",
      config: "Conservative Safety Trade-off",
      meaning:
        "Share of valid understandings escalated to refer for human confirmation under cautious thresholds.",
      tone: "amber" as const,
      maxScale: 25,
    },
    {
      id: "fbr",
      label: "False Block Rate",
      value: 6.75,
      display: "6.75%",
      config: "P4 + Slot-Based Verification",
      meaning:
        "Share of correct patient teach-back replies blocked from passing directly on the initial turn.",
      tone: "cobalt" as const,
      maxScale: 25,
    },
  ],
  illustrativeExamples: [
    {
      id: "assamese",
      languageLabel: "Assamese",
      scriptLabel: "অসমীয়া",
      scenarioLabel: "Illustrative teach-back walkthrough · Dose / Food check",
      instructionText:
        "এই ঔষধটো দিনে দুবাৰকৈ, খোৱাৰ পিছত, পাঁচ দিনৰ বাবে ১টা টেবলেট মুখেৰে খাওক।",
      instructionEnglish:
        "Take 1 tablet by mouth, twice daily, after food, for 5 days. (Illustrative example phrasing)",
      patientReplyText:
        "মই দিনত দুবাৰ এটাকৈ টেবলেট খাম, ভাত খোৱাৰ আগতে, পাঁচ দিন।",
      patientReplyEnglish:
        "I will take one tablet twice a day, before eating rice, for five days. (Contradicts food slot)",
      outcome: "RETRY",
      outcomeNote:
        "Food-timing slot contradiction detected (expected: after food; extracted: before food). Prompt targeted retry.",
      slots: [
        { key: "Drug", expected: "Reference Drug", extracted: "Matched reference", status: "matched" },
        { key: "Dose", expected: "1 tablet", extracted: "1 tablet (এটাকৈ)", status: "matched" },
        { key: "Frequency", expected: "2× daily", extracted: "2× daily (দিনত দুবাৰ)", status: "matched" },
        { key: "Duration", expected: "5 days", extracted: "5 days (পাঁচ দিন)", status: "matched" },
        { key: "Route", expected: "Oral", extracted: "Oral (খাম)", status: "matched" },
        { key: "Food", expected: "After food", extracted: "Before food (খোৱাৰ আগতে)", status: "mismatch" },
      ],
    },
    {
      id: "bengali",
      languageLabel: "Bengali",
      scriptLabel: "বাংলা",
      scenarioLabel: "Illustrative teach-back walkthrough · All slots grounded",
      instructionText:
        "এই ওষুধটি প্রতিদিন দুইবার, খাবারের পরে, ৫ দিন ধরে ১টি করে ট্যাবলেট মুখে খাবেন।",
      instructionEnglish:
        "Take 1 tablet by mouth, twice daily, after meals, for 5 days. (Illustrative example phrasing)",
      patientReplyText:
        "আমি রোজ সকালে ও রাতে খাওয়ার পর একটা করে বড়ি পাঁচ দিন মুখে খাব।",
      patientReplyEnglish:
        "I will take one pill orally every morning and night after meals for five days. (Colloquial phrasing verified via fallback)",
      outcome: "PASS",
      outcomeNote:
        "All six medication slots align after fallback normalization of colloquial morning/night phrasing.",
      slots: [
        { key: "Drug", expected: "Reference Drug", extracted: "Matched reference", status: "matched" },
        { key: "Dose", expected: "1 tablet", extracted: "1 pill (একটা বড়ি)", status: "matched" },
        { key: "Frequency", expected: "2× daily", extracted: "Morning & night", status: "fallback" },
        { key: "Duration", expected: "5 days", extracted: "5 days (পাঁচ দিন)", status: "matched" },
        { key: "Route", expected: "Oral", extracted: "Oral (মুখে খাব)", status: "matched" },
        { key: "Food", expected: "After food", extracted: "After meals (খাওয়ার পর)", status: "matched" },
      ],
    },
  ] satisfies ClariMedExample[],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "wastelens-ai",
    number: "01",
    title: "WasteLens AI",
    subtitle: "Dual-Head Waste Classification with OOD Rejection",
    status: "Completed Capstone · Shipped",
    statusTone: "deployed",
    categories: ["Computer Vision", "Product", "AI & NLP"],
    year: "2026",
    summary:
      "Browser-based 4-class waste classifier using frozen MobileNetV2 and a dual-head OOD rejection gate (98.13% test acc, 0.9997 AUROC) running locally in TensorFlow.js 4.22.0.",
    stack: ["Python", "TensorFlow", "TensorFlow.js", "MobileNetV2", "OOD Detection"],
    caseStudyHref: "/projects/wastelens-ai",
    repoHref: "https://github.com/Anik00223/WasteLens",
    featured: true,
  },
  {
    id: "fitforge",
    number: "02",
    title: "FitForge",
    subtitle: "Django + Agno Multi-Agent Fitness & Nutrition Platform",
    status: "Full-Stack Build · 2026",
    statusTone: "deployed",
    categories: ["Product", "AI & NLP"],
    year: "2026",
    summary:
      "Modular Django 4.2 + DRF fitness platform orchestrating DietAgent and FitnessAgent via Agno (NVIDIA Llama 3.3 70B Instruct) with Redis caching, PostgreSQL support, and Docker.",
    stack: ["Python", "Django", "DRF", "Agno", "Llama 3.3 70B", "Redis", "Docker"],
    caseStudyHref: "/projects/fitforge",
    featured: true,
  },
  {
    id: "dailyearn",
    number: "03",
    title: "DailyEarn AI",
    subtitle: "Deterministic Hyper-Local Income Decision Engine",
    status: "Deployed Production App · 2026",
    statusTone: "deployed",
    categories: ["Product", "AI & NLP"],
    year: "2026",
    summary:
      "Full-stack decision engine converting city, skills, time, and capital into math-backed rupee earnings plans, with Groq→NVIDIA→deterministic failover and 98/98 passing tests.",
    stack: ["TypeScript", "React 18", "Express 5", "PostgreSQL", "Drizzle", "Groq", "NVIDIA"],
    caseStudyHref: "/projects/dailyearn",
    repoHref: "https://github.com/Anik00223/DailyEarn-AI",
    liveHref: "https://dailyearn-ai-2.onrender.com",
    featured: true,
  },
  {
    id: "clarimed-ai",
    number: "04",
    title: "ClariMed AI",
    subtitle: "Slot-Grounded Multilingual Medication Verification",
    status: "Oral Presentation · AMRIT 2026",
    statusTone: "presented",
    categories: ["AI & NLP", "Research"],
    year: "2026",
    summary:
      "Multilingual AI verification system evaluating patient understanding of prescribed medication instructions in Assamese and Bengali across six grounded slots.",
    stack: ["NLP", "Multilingual Verification", "Slot Grounding", "Teach-Back"],
    caseStudyHref: "/projects/clarimed-ai",
    featured: true,
  },
  {
    id: "jeevan-ai",
    number: "05",
    title: "JeevanAI",
    subtitle: "Multilingual Voice-Enabled Medical Assistant Concept",
    status: "Concept & Prototype",
    statusTone: "concept",
    categories: ["AI & NLP", "Product"],
    year: "2026",
    summary:
      "Exploration pairing a multilingual voice interaction interface with an interactive 3D human-body representation.",
    stack: ["Three.js", "Voice UI Concept", "Multilingual UX", "3D Interaction"],
    editableNote:
      "Concept visualization only — no clinical validation or diagnostic claims are made.",
  },
  {
    id: "healthmate",
    number: "06",
    title: "HealthMate",
    subtitle: "Java-Based Software Development Project",
    status: "Software Project · Editable",
    statusTone: "prototype",
    categories: ["Product"],
    year: "Java",
    summary:
      "Additional software engineering project implemented in Java. Module details and screenshots remain editable from the data layer.",
    stack: ["Java", "Software Engineering", "Editable Scope"],
    editableNote:
      "Editable placeholder in src/data/portfolio.ts — add verified modules and repo link anytime.",
  },
  {
    id: "sentinel-ai",
    number: "07",
    title: "Sentinel AI",
    subtitle: "Planned Flagship Project",
    status: "In Development",
    statusTone: "planned",
    categories: ["AI & NLP"],
    year: "Upcoming",
    summary:
      "Planned flagship AI initiative currently in early framing and development. Architecture notes will be published once finalized.",
    stack: ["Scope TBD", "In Development"],
    editableNote:
      "Editable placeholder in src/data/portfolio.ts — not presented as a finished product.",
  },
  {
    id: "rehab-ai",
    number: "08",
    title: "Rehab AI",
    subtitle: "AI-Focused Rehabilitation Project",
    status: "In Development",
    statusTone: "planned",
    categories: ["AI & NLP", "Computer Vision"],
    year: "Upcoming",
    summary:
      "Planned AI-focused rehabilitation project under development. Core methodology and milestones remain editable pending implementation.",
    stack: ["Scope TBD", "In Development"],
    editableNote:
      "Editable placeholder in src/data/portfolio.ts — no clinical claims or unverified features are listed.",
  },
];

export const RESEARCH_HIGHLIGHTS = {
  sectionTitle: "Beyond Building. Exploring. Researching. Creating.",
  leadership: {
    title: "Organizer | Google Gemini Student Sessions",
    period: "Jul – Oct 2026",
    summary:
      "Organized three student sessions each month from July through October 2026 (12 sessions in total), introducing practical uses of Gemini and generative AI while coordinating scheduling, participant communication, and engagement.",
    months: [
      { month: "Jul 2026", sessions: 3, focus: "Session Cohort 01" },
      { month: "Aug 2026", sessions: 3, focus: "Session Cohort 02" },
      { month: "Sep 2026", sessions: 3, focus: "Session Cohort 03" },
      { month: "Oct 2026", sessions: 3, focus: "Session Cohort 04" },
    ],
  },
  recognition: [
    {
      title: "Sunstone Builders — National 1st Place",
      detail:
        "Won 1st Place nationally in a subsequent competition; recognized with Board Developer and Best Project awards.",
      badge: "1st Place",
    },
    {
      title: "Sunstone Builders — National 2nd Place",
      detail:
        "Secured National 2nd Place in the first-year builders competition.",
      badge: "2nd Place",
    },
    {
      title: "LeetCode 100-Day Streak",
      detail:
        "Consistent problem-solving milestone strengthening data structures, algorithms, and coding discipline.",
      badge: "100 Days",
    },
  ],
  certifications: [
    { title: "Claude 101", issuer: "Anthropic", period: "Apr 2026" },
    {
      title: "Introduction to Data Science",
      issuer: "Cisco Networking Academy",
      period: "Sep 2025",
    },
    {
      title: "Full Stack Development Summer Training Program",
      issuer: "Coding Blocks × Sunstone, Assam Down Town University",
      period: "Summer Program",
    },
    { title: "Git", issuer: "Sunstone", period: "Feb 2025 – Feb 2026" },
  ],
};

/** Timeline — deliberately excludes company details so Yaag Udyog appears only in Work Experience. */
export const TIMELINE_ITEMS = [
  {
    year: "2024",
    phase: "Foundation",
    title: "Started B.Tech CSE (AI & ML)",
    org: "Assam Down Town University",
    detail:
      "Began formal study in computer science specializing in artificial intelligence and machine learning (2024 – 2028).",
  },
  {
    year: "2025",
    phase: "Discipline",
    title: "Data Science, Git & First National Recognition",
    org: "Sunstone Builders · Cisco Networking Academy",
    detail:
      "Completed Introduction to Data Science (Sep 2025), ongoing Git training, and earned National 2nd Place in the first-year Sunstone Builders competition.",
  },
  {
    year: "2026 · H1",
    phase: "Full-Stack & AI",
    title: "National 1st Place & Product Training",
    org: "Sunstone Builders · Coding Blocks × Sunstone · Anthropic",
    detail:
      "Awarded National 1st Place with Board Developer and Best Project honors; completed Claude 101 (Apr 2026) and Full Stack Development Summer Training.",
  },
  {
    year: "2026 · Jul–Oct",
    phase: "Leadership",
    title: "Organizer | Google Gemini Student Sessions",
    org: "12 Sessions Across 4 Months",
    detail:
      "Hosted three practical generative AI and Gemini sessions every month for juniors, managing scheduling, outreach, and engagement.",
  },
  {
    year: "2026 · Builds",
    phase: "Flagships",
    title: "WasteLens AI, FitForge & DailyEarn AI",
    org: "Applied ML, Full-Stack & Decision Engines",
    detail:
      "Shipped dual-head browser OOD classification (WasteLens AI), a modular Django + Agno agent platform (FitForge), and a deterministic income decision engine deployed on Render (DailyEarn AI).",
  },
  {
    year: "2026 · Dec",
    phase: "Research",
    title: "Oral Research Presentation at AMRIT 2026",
    org: "Assam University, Silchar (23–24 Dec 2026)",
    detail:
      "Presented ClariMed AI — verifying multilingual medication understanding in Assamese and Bengali through slot-grounded teach-back.",
  },
];

export const TECH_GROUPS: TechGroup[] = [
  {
    id: "programming",
    label: "Programming",
    description: "Core languages for algorithmic problem-solving and systems work.",
    angleDeg: -90,
    accent: "#1F9D76",
    items: [
      { name: "Python", context: "WasteLens AI, FitForge (Django/Agno), ML & NLP research" },
      { name: "TypeScript", context: "DailyEarn AI backend & frontend, portfolio" },
      { name: "Java", context: "HealthMate software project & OOP fundamentals" },
      { name: "C / C++", context: "Low-level coursework & competitive DSA" },
      { name: "JavaScript", context: "TensorFlow.js client inference & web UIs" },
    ],
  },
  {
    id: "ai-ml",
    label: "AI / ML",
    description: "Applied modeling, computer vision, NLP, and agent orchestration.",
    angleDeg: -30,
    accent: "#7C6CF0",
    items: [
      { name: "TensorFlow / Keras", context: "WasteLens AI MobileNetV2 dual-head OOD training" },
      { name: "TensorFlow.js", context: "WasteLens AI zero-backend browser inference" },
      { name: "NLP", context: "ClariMed AI slot-grounded multilingual verification" },
      { name: "Computer Vision", context: "Image classification, transfer learning & OOD detection" },
      { name: "Agno", context: "FitForge Diet & Fitness multi-agent orchestration" },
      { name: "Groq / NVIDIA AI", context: "DailyEarn AI failover & FitForge Llama 3.3 70B" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    description: "Interfaces balancing editorial clarity and real-time interaction.",
    angleDeg: 30,
    accent: "#3B6DFF",
    items: [
      { name: "React", context: "DailyEarn AI (React 18) & Next.js portfolio" },
      { name: "Vite", context: "DailyEarn AI frontend build toolchain" },
      { name: "Next.js", context: "App Router portfolio & static case-study pages" },
      { name: "Tailwind CSS", context: "Responsive styling & design tokens" },
      { name: "HTML / CSS", context: "Semantic markup, accessibility & motion" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description: "API design, orchestration services, and server runtimes.",
    angleDeg: 90,
    accent: "#D47126",
    items: [
      { name: "Django / DRF", context: "FitForge modular backend & throttled REST APIs" },
      { name: "Node.js / Express", context: "DailyEarn AI Express 5 API & deterministic engines" },
      { name: "REST APIs", context: "Structured JSON contracts & validation (Zod / DRF)" },
    ],
  },
  {
    id: "database",
    label: "Database",
    description: "Relational persistence, ORMs, and low-latency state caching.",
    angleDeg: 150,
    accent: "#2E8A73",
    items: [
      { name: "PostgreSQL", context: "DailyEarn AI (Drizzle ORM) & FitForge prod driver" },
      { name: "SQL / MySQL", context: "Relational querying & schema fundamentals" },
      { name: "Redis", context: "FitForge caching & DailyEarn rate-limit architecture" },
      { name: "Drizzle ORM", context: "DailyEarn AI type-safe SQL schema & migrations" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Core",
    description: "Version control, containers, testing, and CS fundamentals.",
    angleDeg: 210,
    accent: "#949CB0",
    items: [
      { name: "Git / GitHub", context: "Version control across WasteLens & DailyEarn AI" },
      { name: "Docker", context: "FitForge Dockerfile & Compose runtime" },
      { name: "Render / Vercel", context: "DailyEarn AI (Render) & WasteLens web (Vercel)" },
      { name: "Vitest / Pytest", context: "98/98 DailyEarn tests & 42 WasteLens Python tests" },
      { name: "DSA", context: "Reinforced by LeetCode 100-day streak" },
    ],
  },
];
