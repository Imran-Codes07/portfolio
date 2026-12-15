// Single source of truth for the site's content.
// Keep every claim here defensible in an interview: no invented numbers.

export const SITE_URL = "https://portfolio-ashy-phi-38.vercel.app";

export const PROFILE = {
  name: "Muhammad Imran",
  role: "AI Engineer",
  location: "Islamabad, Pakistan",
  timezone: "PKT, UTC+5",
  emails: ["ik8453800@gmail.com", "muhammadimranf23@nutech.edu.pk"],
  linkedin: "https://www.linkedin.com/in/muhammad-imran-02515b323/",
  github: "https://github.com/Imran-Codes07",
  resume: "/Muhammad_Imran_Resume.pdf",
};

export type Status = "live" | "beta" | "building" | "done" | "archived";

export const STATUS_LABEL: Record<Status, string> = {
  live: "live",
  beta: "beta",
  building: "building",
  done: "done",
  archived: "archived",
};

export const PROOF = [
  { value: "30+", title: "Tables secured", sub: "Row Level Security · Placefy", label: "Supabase tables locked down in 21 audited migrations" },
  { value: "21", title: "Migrations shipped", sub: "Four gates each", label: "security migrations, each through four checks" },
  { value: "$0.026", title: "Per AI-written article", sub: "Updater.sk pipeline", label: "to write and file one Slovak news article with AI" },
  { value: "Top 4", title: "Model Kombat", sub: "NaSCon'26 AI agents", label: "Model Kombat AI agent competition, NaSCon'26" },
];

export const PLACEFY = {
  gates: [
    { name: "Read-only audit", detail: "Map every policy and who can touch which row before changing anything." },
    { name: "Edge-case review", detail: "Owners, staff, guests and admins: what breaks for each role." },
    { name: "Rolled-back dry run", detail: "Run the migration inside a transaction, check, roll back." },
    { name: "On-device check", detail: "Verify the real app on a real phone before merge." },
  ],
  bugs: [
    "Any signed-in user could claim ownership of any festival",
    "Quiz-master keys came from a predictable generator",
    "Gallery uploads silently overwrote business avatars",
    "An opening time of 24:00 was read as noon",
    "Signup and verification emails never arrived (SMTP)",
  ],
  shipped: [
    "Figma-to-Flutter reskin of about 30 screens, logic untouched",
    "Quiz Master, Event Organizer and Festivals modules",
    "Paid event promotion: Stripe Checkout, webhooks, impression and click tracking, sponsored ranking",
    "v3 glass UI on a design-token system",
    "GitHub Actions to Firebase Hosting with a preview URL for every pull request",
    "iOS builds through TestFlight",
  ],
  stack: ["Flutter", "Dart", "go_router", "Supabase", "PostgreSQL", "RLS", "Stripe", "GitHub Actions", "Firebase Hosting", "TestFlight"],
};

export const UPDATER = {
  steps: [
    { k: "RSS", d: "Curated feeds pulled on a cron schedule" },
    { k: "Dedupe", d: "Checked against everything already published" },
    { k: "Claude", d: "Writes the full article in Slovak" },
    { k: "Supabase", d: "Saved as a draft, retried per item" },
    { k: "Review", d: "A human edits and approves" },
    { k: "Publish", d: "Live on updater.sk" },
  ],
  tokensIn: 1857,
  tokensOut: 1358,
  cost: "$0.026",
  stack: ["Next.js", "TypeScript", "Tailwind", "Supabase", "PostgreSQL", "n8n", "Claude API", "Gemini", "Vercel"],
};

export type Category = "Client work" | "Research" | "Projects";

export type IndexItem = {
  name: string;
  category: Category;
  kind: string;
  body: string;
  tags: string[];
  status: Status;
  badge?: string;
};

export const INDEX: IndexItem[] = [
  {
    name: "AutoSense PK",
    category: "Projects",
    kind: "Final year project",
    body: "OBD-II diagnostics and workshop management for Pakistani workshops: an Android app reads live telemetry and fault codes, and a RAG assistant explains each fault in English or Urdu with its sources. Team of four.",
    tags: ["Android", "OBD-II", "PostgreSQL", "RAG", "Urdu NLP"],
    status: "building",
  },
  {
    name: "Model Kombat",
    category: "Research",
    kind: "AI competition, NaSCon'26",
    body: "Trained a Street Fighter II agent in Keras on scripted sparring and human play data, built to fight with all 12 characters from either side.",
    tags: ["Keras", "Behavior cloning", "Game AI"],
    status: "done",
    badge: "Top 4",
  },
  {
    name: "Quantization and multilingual safety",
    category: "Research",
    kind: "Research, with Inshal Adil",
    body: "Measured how quantizing Qwen2.5-3B-Instruct changes its jailbreak resistance across 10 languages from MultiJail, judged by Llama Guard 3. Built a resumable Colab harness with attack-success scoring and Cohen's kappa checks on the judge.",
    tags: ["Qwen2.5", "Llama Guard 3", "MultiJail", "Colab"],
    status: "done",
  },
  {
    name: "Servemind · Felix AI",
    category: "Client work",
    kind: "Founder & MLOps engineer",
    body: "Led a five-person team on a platform where developers upload a model and get hosting, scaling, an API and a web UI, plus a marketplace to try and rate models. Owned technical sign-off; audited the inference container and caught a warm-up race and a missing health check.",
    tags: ["MLOps", "Docker", "Model serving", "Pitch deck"],
    status: "archived",
  },
  {
    name: "Real-estate voice agent",
    category: "Client work",
    kind: "Freelance",
    body: "Answers inbound calls about availability, bookings and reservations. Raised the client's operational throughput by 60% within two weeks of going live.",
    tags: ["Voice AI", "LLM agents", "Automation"],
    status: "done",
  },
  {
    name: "Agentic inbox",
    category: "Client work",
    kind: "Freelance",
    body: "Classifies a whole Gmail inbox: flags spam, routes job applications to HR, answers routine questions and archives priority threads to Google Docs. Manual triage went to zero.",
    tags: ["n8n", "LLM classification", "Gmail API"],
    status: "done",
  },
  {
    name: "RAG agent with LoRA",
    category: "Projects",
    kind: "Project",
    body: "Adapted Mistral-7B with LoRA for a narrow retrieval task and built a Gradio harness to compare prompts.",
    tags: ["Mistral-7B", "LoRA", "PyTorch", "Hugging Face"],
    status: "done",
  },
  {
    name: "Motion from WiFi signals",
    category: "Projects",
    kind: "Project",
    body: "Random Forest on WiFi Channel State Information that detects movement in a room at over 95% accuracy, with a live signal viewer.",
    tags: ["scikit-learn", "Signal processing"],
    status: "done",
  },
  {
    name: "Voice emotion detection",
    category: "Projects",
    kind: "Project",
    body: "Web app that classifies a speaker's emotion from Librosa audio features behind a Flask API.",
    tags: ["Librosa", "Flask", "Audio ML"],
    status: "done",
  },
];

export const PRINCIPLES = [
  {
    title: "Audit before I build.",
    body: "I read the system as it is, policies, data and edge cases, before I change a line. Most of Placefy's worst bugs were found this way, not by users.",
  },
  {
    title: "A real device is the test.",
    body: "Unit tests are the floor. A change is done when it works in the actual app, on an actual phone, for every role that touches it.",
  },
  {
    title: "Nothing irreversible without a yes.",
    body: "Database migrations get a dry run and an explicit approval. Secrets never go into chats, tools or commits.",
  },
  {
    title: "Put the human where the model is weakest.",
    body: "Claude writes Updater's Slovak articles; an editor catches what it gets wrong, and those fixes go back into the prompts.",
  },
  {
    title: "AI agents, under gates.",
    body: "I use coding agents like Claude Code daily, behind the same review, lint and test gates as my own code.",
  },
];

export const EXPERIENCE = [
  {
    when: "Jul 2026 - now",
    role: "AI Developer, intern then contract",
    org: "BitPot s.r.o. · Nitra, Slovakia (remote)",
    body: "Lead developer on Placefy; built Updater.sk and its content automation.",
  },
  {
    when: "2024 - now",
    role: "AI Automation Engineer, freelance",
    org: "Client projects · UPsolutions on Fiverr and Upwork",
    body: "Voice agents, inbox automation, n8n and Make.com workflows, model APIs.",
  },
  {
    when: "May - Aug 2026",
    role: "Founder & MLOps Engineer",
    org: "Servemind (Felix AI)",
    body: "Model hosting and marketplace platform; team of five.",
  },
  {
    when: "Jul - Aug 2026",
    role: "Researcher",
    org: "Quantization and multilingual LLM safety",
    body: "Qwen2.5-3B, MultiJail, Llama Guard 3.",
  },
];

export const EDUCATION = [
  {
    when: "2023 - 2027",
    title: "BS Artificial Intelligence",
    org: "National University of Technology (NUTECH), Islamabad",
  },
  {
    when: "2020 - 2022",
    title: "Intermediate, Computer Science",
    org: "Punjab Group of Colleges",
  },
];

export const STACK = [
  {
    group: "Models",
    items: ["PyTorch", "TensorFlow / Keras", "scikit-learn", "Hugging Face", "LoRA", "NLP", "Computer vision", "Speech"],
  },
  {
    group: "LLMs & agents",
    items: ["Claude API", "OpenAI API", "Gemini", "RAG", "LangChain", "CrewAI", "n8n", "Make.com", "Llama Guard"],
  },
  {
    group: "MLOps & delivery",
    items: ["Docker", "MLflow", "FastAPI", "GitHub Actions", "Firebase Hosting", "Vercel", "Render", "GCP"],
  },
  {
    group: "Apps & data",
    items: ["Flutter", "Dart", "Next.js", "TypeScript", "Python", "PostgreSQL", "Supabase", "Stripe"],
  },
];

export const CASES = [
  {
    slug: "placefy",
    title: "Placefy",
    kicker: "Lead developer · Flutter + Supabase",
    line: "A local discovery app for Nitra, Slovakia, with six kinds of user on one database.",
    metric: "21",
    metricLabel: "audited security migrations",
    status: "beta" as Status,
    statusText: "iOS TestFlight + web",
  },
  {
    slug: "updater",
    title: "Updater.sk",
    kicker: "Sole engineer · n8n + Claude API",
    line: "A Slovak news site that writes itself every day, with a human editor in the loop.",
    metric: "$0.026",
    metricLabel: "per published article",
    status: "live" as Status,
    statusText: "live at updater.sk",
  },
];
