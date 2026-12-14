// Edit this file to update everything on the site.

export const profile = {
  name: "Sohan Naik",
  role: "HR Tech & Transformation Consultant",
  headline: "Executive MBA, Masters' Union · Best Startup Award Winner",
  heroLead: "I question how HR works — then",
  heroAccent: "rebuild it.",
  tagline:
    "I help organisations redesign how HR works — operating models, org structures, learning and the technology that runs them.",
  location: "Mumbai, India",
  email: "nsohan472@gmail.com",
  github: "https://github.com/nsohan472-lang",
  linkedin: "https://www.linkedin.com/in/sohan-n-201598138",
  resume: "/Sohan_Naik_Resume.pdf",
};

// Shown in the card beside your name at the top of the page.
export const snapshot: { label: string; value: string; detail: string }[] = [
  { label: "Currently", value: "PwC India", detail: "Experienced Senior Consultant, People & Organisation" },
  { label: "Previously", value: "KPMG · Darwinbox · Courseplay", detail: "HR technology consulting and product" },
  { label: "Education", value: "Executive MBA, Masters' Union", detail: "2026 · Best Startup Award" },
];

export const stats: { value: string; label: string }[] = [
  { value: "8+", label: "years in HR consulting & HR-tech" },
  { value: "18+", label: "HRMS implementations delivered" },
  { value: "60%", label: "cut in manual effort & screening time" },
  { value: "1,800", label: "employees supported through change" },
];

export const about = [
  "I'm an HR transformation and technology consultant with 8+ years across PwC, KPMG and HR-tech product firms. I've led GCC set-up, organisation restructuring and learning transformation for manufacturing, oil & gas and public-sector clients.",
  "Before consulting, I spent five years inside HR-tech companies — implementing Darwinbox for 18 clients, owning a learning platform as product manager, and running B2B SaaS delivery. That mix lets me work on both sides: the HR process and the product that runs it.",
  "Most recently I co-founded Workwise, a conversational AI platform for HR and finance workflows, which won the Best Startup Award at Masters' Union.",
];

export const featured = {
  title: "Workwise",
  role: "Co-Founder, Operations · Masters' Union Executive MBA, 2026",
  award: "Winner, Best Startup Award — Masters' Union",
  description:
    "A conversational AI execution layer that runs HR and finance workflows from Slack and Teams, with governed approvals and audit receipts.",
  points: [
    "Built the MVP with live expense management and tax declaration journeys, integrated with HRIS and finance systems",
    "Owned the 12-month product roadmap",
  ],
  tags: ["Conversational AI", "HR workflows", "Slack / Teams", "Product"],
};

export const work: {
  title: string;
  client: string;
  metric: string;
  metricLabel: string;
  result: string;
  tags: string[];
}[] = [
  {
    title: "GCC set-up & GenAI hiring",
    metric: "60%",
    metricLabel: "less candidate screening time",
    client: "Leading manufacturing client · PwC",
    result:
      "Re-engineered 12 hire-to-retire processes and defined the GCC operating model, service catalogue, SLAs and governance. Drove a GenAI touchless hiring platform: screening time down 60%, recruiter productivity up 50%.",
    tags: ["GCC", "Operating model", "GenAI"],
  },
  {
    title: "Learning transformation",
    metric: "20%",
    metricLabel: "shorter L&D cycle time",
    client: "Oil & gas major, ~51% market share · PwC",
    result:
      "Optimised the L&D process framework from needs analysis to LMS workflows, cutting cycle time by 20%. Ran impact assessment, communications and adoption for 1,800 employees across 5 locations.",
    tags: ["L&D", "Change management"],
  },
  {
    title: "Organisation restructuring",
    metric: "25",
    metricLabel: "positions rationalised",
    client: "Semi-government enterprises · KPMG",
    result:
      "Redesigned org structure, spans & layers and role architecture; rationalised 25 positions and aligned grading and reporting lines to mandate and strategy.",
    tags: ["Org design", "Role architecture"],
  },
  {
    title: "HRMS implementations",
    metric: "18",
    metricLabel: "full-suite go-lives",
    client: "18 clients · Darwinbox",
    result:
      "Full-suite HRMS across NGO, fintech, insurance, pharma and manufacturing — requirements to go-live. Cut manual intervention by 60% and enabled a 30% manpower reduction.",
    tags: ["Darwinbox", "HRMS", "Implementation"],
  },
];

export const experience: {
  title: string;
  org: string;
  period: string;
  points: string[];
}[] = [
  {
    title: "Experienced Senior Consultant, People & Organisation",
    org: "PwC India",
    period: "Jan 2025 — Present",
    points: [
      "HR Transformation Lead for GCC set-up at a leading manufacturing client, across talent acquisition and the employee lifecycle",
      "Led change management and learning process optimisation for a leading oil & gas player",
    ],
  },
  {
    title: "Senior Consultant, People & Change (HR Technology)",
    org: "KPMG India",
    period: "Apr 2023 — Jan 2025",
    points: [
      "Darwinbox Centre of Excellence lead: firm-wide SME for HRMS solution architecture and HR process design",
      "Led organisation restructuring for semi-government enterprises",
      "Owned engagements end-to-end across sales, presales and client implementation",
    ],
  },
  {
    title: "Product Manager",
    org: "Courseplay (Learning Experience Platform)",
    period: "Apr 2022 — Apr 2023",
    points: [
      "Drove product-market fit as product owner across strategy, UI/UX, GTM and pricing",
      "Built newsfeed, discussion forum, rewards integration and chatbot from scratch",
    ],
  },
  {
    title: "Solution Consultant",
    org: "Bahwan Cybertech",
    period: "Oct 2021 — Apr 2022",
    points: [
      "Delivered a 40% cost reduction for a client through B2B SaaS digital transformation",
    ],
  },
  {
    title: "Implementation Consultant",
    org: "Darwinbox",
    period: "Sep 2019 — Sep 2021",
    points: [
      "Implemented full-suite HRMS for 18 clients, cutting manual intervention by 60%",
      "Led product discovery, user stories and release management for a B2C travel product",
    ],
  },
  {
    title: "Business Analyst",
    org: "Zycus (Procurement SaaS)",
    period: "Jan 2018 — Sep 2019",
    points: [
      "Managed end-to-end product implementation with client CPOs, CFOs and integration teams",
    ],
  },
];

export const education: { degree: string; school: string; year: string }[] = [
  { degree: "Executive MBA, General Management", school: "Masters' Union, Gurugram", year: "2026" },
  { degree: "Executive Programme, Data-Driven Product Management", school: "IIM Lucknow", year: "2018" },
  { degree: "B.E., Telecommunication Engineering", school: "Don Bosco Institute of Technology, Mumbai", year: "2017" },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Consulting",
    items: [
      "HR transformation",
      "Shared services design",
      "Org restructuring",
      "L&D process design",
      "Process re-engineering",
      "Fit-gap analysis",
      "Change management",
    ],
  },
  {
    group: "Product",
    items: ["BRD / PRD", "User stories", "Product discovery", "Wireframing", "GTM & pricing"],
  },
  {
    group: "Tools",
    items: ["Darwinbox", "ServiceNow", "Remedyforce", "Jira", "Asana", "Zoho", "Figma", "QuickSight", "Excel"],
  },
];

export const certifications = [
  "Google Analytics",
  "Design Thinking (UI/UX)",
  "PSM",
  "PMP (in progress)",
];

export const languages = ["English", "Hindi", "Marathi", "Konkani"];

export const awards: { name: string; from: string }[] = [
  { name: "Best Startup Award", from: "Masters' Union" },
  { name: "Best Debut Award", from: "PwC" },
  { name: "Promising Employee of the Year", from: "Darwinbox" },
  { name: "Employee of the Month", from: "Zycus & Courseplay" },
];

// "How I think" section — personality traits.
export const traits: {
  lead: string;
  items: { title: string; text: string }[];
  qualities: { title: string; text: string; proof: string }[];
} = {
  lead: "I'm at my best where curiosity meets a healthy disregard for “that's how it's always been done.”",
  items: [
    {
      title: "Curious by default",
      text: "I started in telecom engineering, moved into procurement SaaS, implemented HR systems, built products, consulted for some of India's largest enterprises, and co-founded an AI startup. That path wasn't planned. I kept following the question “how does this actually work?” one layer deeper. I learn a domain by taking it apart, so I can talk to the CHRO about the process and to the engineer about the product.",
    },
    {
      title: "A constructive rebel",
      text: "I don't accept a process just because it exists. Most of my best work started by questioning something everyone had accepted: twelve hire-to-retire processes rebuilt from scratch, org structures redrawn, manual HR work that disappeared because we asked why it existed at all. I left the safety of a big-firm role to build Workwise because I believed HR work shouldn't need another portal. I challenge the default, but I always come back with a better alternative, not just an objection.",
    },
  ],
  qualities: [
    {
      title: "Fast learner across fields",
      text: "I get up to speed in a new domain quickly, because I learn by taking things apart.",
      proof: "Six roles across engineering, SaaS, HR tech, product and consulting in 8+ years.",
    },
    {
      title: "Works on both sides",
      text: "I can talk to the HR leader about the process and to the engineer about the product.",
      proof: "Darwinbox implementation, product manager at Courseplay, Darwinbox expert lead at KPMG.",
    },
    {
      title: "Builder",
      text: "Understanding something isn't enough. I like to make the thing.",
      proof: "Built the newsfeed, forum and chatbot at Courseplay, and the first version of Workwise.",
    },
    {
      title: "Gets to the root cause",
      text: "I keep asking why until I reach the real problem, not the symptom.",
      proof: "Fit-gap analysis, needs analysis and end-to-end process redesign.",
    },
    {
      title: "Brings people along with change",
      text: "Questioning the old way only matters if people adopt the new one.",
      proof: "Led change and adoption for 1,800 employees across 5 locations.",
    },
  ],
};
