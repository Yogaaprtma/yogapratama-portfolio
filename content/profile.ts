import type { Service, SkillGroup, SocialLink } from "./types";

export const profile = {
  name: "Yoga Adi Pratama",
  role: "Web Developer & Software Engineer",
  shortRole: "Software Engineer",
  availability: "Available for projects & opportunities",
  cardBadge: "Remote · On-site",
  headline: "Crafting Reliable Web Applications From Interface to Database.",
  intro:
    "I'm Yoga Adi Pratama — a Web Developer & Software Engineer who turns complex business requirements into clean, scalable, and user-friendly web applications. With 10+ projects delivered, I craft end-to-end digital solutions combining intuitive frontend interfaces with reliable backend APIs and well-structured databases.",
  aboutTitle: "Engineering Reliable Software From Concept to Production",
  about:
    "Web Developer & Software Engineer crafting clean, scalable web applications, enterprise API integrations, and dependable database architectures.",
  aboutParagraphs: [
    "My journey in software engineering began at Universitas Dian Nuswantoro, where I graduated with a Bachelor's degree in Informatics Engineering (GPA 3.82/4.00, Excellent Class Program). During university, I built a strong foundation in fullstack web development and database architecture — mentoring students in web fundamentals at Bengkel Koding and shipping multi-role web platforms during the MSIB Independent Campus program at PT Amanah Karya Indonesia.",
    "After graduating, I stepped into production engineering — first maintaining and improving live enterprise systems as a Site Programmer at PT Jasamedika Saranatama (RSUD Bagas Waras, Klaten), and now working as a Junior Programmer at PT Optima Multi Sinergi. Today, I develop end-to-end web features, complex enterprise modules such as Electronic Medical Records, and real-time API bridging across healthcare and banking ecosystems including BPJS Kesehatan and Bank Papua Virtual Account.",
    "Across every project — from e-commerce and internal business tools to large-scale information systems — I focus on clean architecture, dependable APIs, and intuitive user experiences that solve real operational challenges.",
  ],
  highlights: [
    "End-to-End Fullstack Web Development",
    "REST API & Enterprise System Integration",
    "Relational Database Architecture & Reporting",
    "Production Maintenance, Clean Code & Mentoring",
  ],
  roleChips: [
    "Web Developer",
    "Fullstack Developer",
    "Software Engineer",
  ],
  location: "Central Java, Indonesia",
  educationSummary: {
    degree: "B.Sc. Informatics Engineering",
    school: "Universitas Dian Nuswantoro",
    meta: "GPA 3.82 / 4.00 · Excellent Class",
  },
  stats: [
    { value: "1+", label: "Years Experience" },
    { value: "10+", label: "Projects Delivered" },
    { value: "5+", label: "Happy Clients" },
  ],
  email: "yogapratama010503@gmail.com",
  phone: "+62 821-1077-8946",
} as const;

export const socials: SocialLink[] = [
  { label: "Email", href: "mailto:yogapratama010503@gmail.com" },
  { label: "GitHub", href: "https://github.com/Yogaaprtma" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yoga-adi-pratama-dev/" },
  { label: "Instagram", href: "https://www.instagram.com/yogaaprtmaa___" },
  { label: "WhatsApp", href: "https://wa.me/6282110778946" },
];

export const services: Service[] = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Building responsive, scalable, and maintainable web applications — from e-commerce storefronts and academic portals to internal dashboards and enterprise information systems.",
    deliverables: ["Fullstack Web Apps", "Admin Dashboards", "Responsive UI"],
  },
  {
    number: "02",
    title: "API & System Integration",
    description:
      "Designing dependable RESTful APIs and third-party bridging — connecting web platforms seamlessly with payment gateways, banking Virtual Accounts, BPJS Kesehatan APIs, and enterprise webhooks.",
    deliverables: ["RESTful APIs", "Payment & Banking", "BPJS & Enterprise APIs"],
  },
  {
    number: "03",
    title: "Database Design",
    description:
      "Structuring, normalizing, and optimizing relational and NoSQL databases for high data integrity, reliable transactions, and fast exportable reporting.",
    deliverables: ["SQL & NoSQL", "Schema & ERD", "PDF / Excel Reports"],
  },
];

export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    summary: "Responsive interfaces, component architecture, and interactive web applications.",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Vue",
      "AngularJS",
      "Inertia.js",
      "Livewire",
      "Tailwind CSS",
      "Bootstrap",
      "jQuery",
    ],
  },
  {
    category: "Backend & APIs",
    summary: "Server-side architecture, authentication, ORM, and system-to-system API bridging.",
    items: [
      "PHP",
      "Laravel",
      "Lumen",
      "CodeIgniter",
      "Express.js",
      "Prisma",
      "REST API",
      "JWT Auth",
      "Swagger",
      "API Bridging",
    ],
  },
  {
    category: "Database",
    summary: "Relational modeling, NoSQL storage, caching, migrations, and query optimization.",
    items: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "ERD Design",
      "Migrations & Indexing",
      "Query Optimization",
    ],
  },
  {
    category: "DevOps & Workflow",
    summary: "Version control, containerization, deployment, and AI-accelerated delivery.",
    items: ["Git", "GitHub", "GitLab", "Docker", "Vercel", "Deployment", "AI-Assisted Workflow"],
  },
];

// Data asli dari CV Yoga Adi Pratama (public/cv.pdf).
export const softSkills = {
  title: "Professional & Soft Skills",
  summary:
    "Collaboration and execution habits honed through on-site client placements, developer mentoring, and team projects.",
  items: [
    "Problem Solving",
    "Teamwork & Collaboration",
    "Communication",
    "Adaptability",
    "Time Management",
    "Mentoring & Teaching",
  ],
} as const;
