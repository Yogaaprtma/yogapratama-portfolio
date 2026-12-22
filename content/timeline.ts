import type { TimelineItem } from "./types";

// Data asli dari pengalaman kerja saat ini (PT Optima Multi Sinergi) & CV Yoga Adi Pratama.
export const timeline: TimelineItem[] = [
  {
    type: "experience",
    title: "Junior Programmer",
    org: "PT Optima Multi Sinergi",
    location: "Semarang, Central Java, Indonesia",
    period: "Sep 2025 – Present",
    badge: "Contract",
    description:
      "Developing and maintaining Hospital Management Information System (SIMRS) modules across clinical, pharmacy, and executive workflows, alongside production healthcare and banking REST API integrations.",
    highlights: [
      "Develop and maintain SIMRS modules across Medical, Pharmacy, and Executive Dashboard — including EMR/SOAP, prescription editing, real-time room availability, and PDF/Excel reporting.",
      "Build and maintain the Bank Papua Virtual Account REST API (Lumen 10, dual-scope JWT, Swagger, Docker) covering 15-digit VA generation, inquiry/payment webhooks, and automated VA expiration.",
      "Maintain BPJS Kesehatan API bridging (VClaim SEP, referral lookup, PRB, e-Rekam Medis, pharmacy stock) with encrypted-response decryption and Swagger documentation.",
      "Contribute finance and master-data modules to the next-generation Laravel 11 hospital system rebuild (Octane, Redis, RabbitMQ).",
    ],
    stack: [
      "Laravel",
      "Lumen",
      "Swagger",
      "Docker",
      "Redis",
      "RabbitMQ",
      "BPJS API",
      "Bank Papua API",
    ],
  },
  {
    type: "experience",
    title: "Site Programmer (Placement at RSUD Bagas Waras, Klaten)",
    org: "PT Jasamedika Saranatama",
    location: "Bandung / Klaten, Indonesia",
    period: "Apr 2025 – Jul 2025",
    badge: "Contract",
    description:
      "Maintained and improved two production versions of the hospital's Management Information System (SIMRS), working independently on site while coordinating with the hospital IT department and Jasamedika's central engineering team.",
    highlights: [
      "Completed 20+ production maintenance, bug-fixing, and feature enhancement tasks across hospital workflows.",
      "Supported two application architectures: v1 (Laravel, AngularJS, PostgreSQL) and v2 (Laravel, Vue.js, MongoDB).",
      "Managed source control and structured task tracking using GitLab.",
    ],
    stack: ["Laravel", "AngularJS", "Vue.js", "PostgreSQL", "MongoDB", "GitLab"],
  },
  {
    type: "experience",
    title: "Fullstack Web Developer & Web Developer Mentor",
    org: "Bengkel Koding — Universitas Dian Nuswantoro",
    location: "Semarang, Indonesia",
    period: "Feb 2024 – Jan 2025",
    badge: "Mentor & Fullstack",
    description:
      "Mentored Informatics Engineering students in web development fundamentals while engineering an internal Laravel platform to streamline departmental internship workflows.",
    highlights: [
      "Delivered hands-on mentoring in HTML, CSS, JavaScript, Bootstrap, PHP, and MySQL for students in the Bengkel Koding web development track.",
      "Authored and evaluated quizzes, mid-term exams, and final project assessments to track student technical progression.",
      "Architected and built the Laravel-based Internship Management System (Kerja Praktek), streamlining submissions, advisor selection, logbooks, and exam workflows for students, lecturers, and coordinators.",
    ],
    stack: ["Laravel", "PHP", "JavaScript", "Bootstrap", "MySQL"],
  },
  {
    type: "experience",
    title: "Fullstack Web Developer (MSIB Independent Campus)",
    org: "PT Amanah Karya Indonesia",
    location: "Depok, Indonesia",
    period: "Feb 2024 – Jun 2024",
    badge: "MSIB",
    description:
      "Collaborated within a project engineering team during the MSIB Independent Campus program to architect and deliver SINATA (Final Assignment Information System) for university final-project workflows.",
    highlights: [
      "Engineered fullstack Laravel modules supporting multi-role workflows for students, lecturers, program heads, and administrators.",
      "Implemented proposal submission, approval tracking, advisor assignment, supervision logbooks, and automated PDF report generation.",
      "Managed DevOps responsibilities including environment configuration, application hosting, and deployment setup.",
    ],
    stack: ["Laravel", "PHP", "MySQL", "Git", "DevOps"],
  },
  {
    type: "education",
    title: "Bachelor of Informatics Engineering",
    org: "Universitas Dian Nuswantoro",
    location: "Semarang, Indonesia",
    period: "Jun 2021 – Feb 2025",
    badge: "Cum Laude · GPA 3.82",
    description:
      "Graduated Cum Laude (GPA 3.82/4.00) from the Excellent Class program (Batch 2021). Built a strong academic foundation in Web Programming, Software Engineering, Database Systems, and end-to-end software projects.",
    stack: ["Software Engineering", "Web Programming", "Database Systems"],
  },
  {
    type: "education",
    title: "Website Developer Program (MSIB)",
    org: "Amanah Corporation",
    location: "Depok, Indonesia",
    period: "Feb 2024 – Jun 2024",
    badge: "Independent Study",
    description:
      "Completed an intensive mentored web engineering track covering Git version control, PHP, JavaScript, ERD & SQL database design, Laravel architecture (Eloquent ORM, Authentication, Middleware), and team project delivery.",
    stack: ["Laravel", "PHP", "SQL & ERD", "Git"],
  },
];
