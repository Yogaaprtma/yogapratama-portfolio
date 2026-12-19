import type { Project, ProjectFilter } from "./types";

export const projects: Project[] = [
  {
    slug: "simrs-omedi-nabire",
    title: "SIMRS OMEDI Nabire",
    category: "Web Apps",
    summary:
      "Enterprise hospital SIMRS for RSUD Nabire across Medical, Pharmacy, and Executive Dashboard.",
    description:
      "An enterprise Hospital Management Information System (SIMRS OMEDI) deployed for RSUD Nabire and actively developed at PT Optima Multi Sinergi. Spanning three integrated modules — Medical (primary focus), Pharmacy, and Executive Dashboard — the platform powers end-to-end hospital clinical workflows, billing, prescription management, real-time bed availability monitoring, and external bridging with BPJS Kesehatan, Ministry of Health SATUSEHAT, and Bank Papua Virtual Account payments.",
    stack: [
      "Laravel 4",
      "jQuery",
      "MySQL",
      "Docker",
      "BPJS & SATUSEHAT API",
      "Bank Papua VA",
    ],
    featured: true,
    role: "Junior Programmer — PT Optima Multi Sinergi",
    problem:
      "RSUD Nabire required continuous feature development, UAT refinements, and regulatory compliance across interconnected hospital modules — uniting clinical medical records, pharmacy prescriptions, executive room monitoring, payment gateways, and national healthcare APIs in one production system.",
    features: [
      "Medical & Clinical Operations (Primary Focus): Developed and maintained hospital workflows across Outpatient (Rawat Jalan), Inpatient (Rawat Inap), ER (IGD), ICU, Hemodialysis, PONEK, and MCU — covering Electronic Medical Records (EMR / SOAP), clinical assessments, and surgical scheduling.",
      "Billing, Banking & Healthcare API Bridging: Integrated cashier and inpatient billing workflows with Bank Papua Virtual Account payments alongside real-time bridging for BPJS Kesehatan and Ministry of Health SATUSEHAT.",
      "Pharmacy & Executive Dashboard Modules: Built prescription editing features and supported UAT in the Pharmacy module, and developed real-time hospital room availability (ketersediaan kamar) displays for the Executive Dashboard.",
      "Hospital Reporting & Medical Documents: Delivered automated regulatory and executive PDF/Excel reports across clinical and operational units, plus standardized medical certificate printouts.",
    ],
    images: [
      {
        src: "/projects/simrs-omedi-nabire/cover-v2.webp",
        alt: "SIMRS OMEDI Nabire hospital management dashboard, inpatient listing, and risk register screens",
      },
    ],
  },
  {
    slug: "api-bank-papua",
    title: "API Bank Papua",
    category: "Backend & APIs",
    summary:
      "Lumen REST API bridging hospital billing with Bank Papua Virtual Account payments.",
    description:
      "A mission-critical banking integration API built on Laravel Lumen 10, PHP 8, JWT authentication, and Docker at PT Optima Multi Sinergi. Serves as the secure bidirectional payment gateway between SIMRS OMEDI Nabire and Bank Papua — handling hospital billing VA creation, real-time bank inquiry and flexible-amount payment callbacks, standardized response codes, interactive Swagger/OpenAPI documentation, and scheduled Virtual Account expiration via Supervisor cron jobs.",
    stack: ["Lumen 10", "PHP 8", "JWT Auth", "Swagger", "MySQL", "Docker"],
    featured: true,
    role: "Junior Programmer — PT Optima Multi Sinergi",
    problem:
      "RSUD Nabire needed a secure, auditable bridge between its legacy SIMRS billing system and Bank Papua's Virtual Account network — supporting room-coded 15-digit VA numbers, separate token scopes for hospital vs. bank clients, flexible payment amounts, and automatic expiration of unpaid bills.",
    features: [
      "Dual-Scope JWT Authentication: Separate token endpoints and middleware guards for Bank Papua (/getToken, bankpapua.auth) and SIMRS OMEDI (/omedi/getToken, omedi.auth) with 1-hour token lifetimes.",
      "15-Digit Virtual Account Generation: Generates structured 15-digit VA numbers incorporating hospital room/unit codes via POST /omedi/virtual-account.",
      "Real-Time Bank Inquiry & Flexible Payment Callback: Handles Bank Papua POST /inquiry and POST /bayar webhooks with flexible payment amount validation and standardized banking response codes.",
      "Automated Cron Expiration & Swagger Docs: Scheduled ExpireVirtualAccounts Artisan command managed via Docker Supervisor alongside interactive OpenAPI/Swagger documentation (swagger-lume).",
    ],
    images: [
      {
        src: "/projects/api-bank-papua/cover-v2.webp",
        alt: "API Bank Papua Virtual Account Gateway Swagger documentation and payment architecture showcase",
      },
    ],
  },
  {
    slug: "simrs-omedi-rebuild",
    title: "SIMRS OMEDI Rebuild",
    category: "Web Apps",
    summary:
      "Next-generation SIMRS OMEDI platform rebuilt on Laravel 11, Octane, Redis, and RabbitMQ.",
    description:
      "A modern full-platform rebuild of the legacy SIMRS OMEDI system on Laravel 11 at PT Optima Multi Sinergi. Engineered for high concurrency and observability with Laravel Octane, Reverb, Redis, RabbitMQ, OpenTelemetry, and Docker — modernizing hospital master data, finance and accounting modules, pharmacy, and clinical workflows.",
    stack: ["Laravel 11", "PHP 8", "Octane", "Redis", "RabbitMQ", "Docker"],
    featured: true,
    role: "Junior Programmer — PT Optima Multi Sinergi",
    problem:
      "Transitioning a large legacy Laravel 4 hospital system to a modern, maintainable, and high-throughput Laravel 11 architecture with cleaner relational schemas, soft-delete auditing, and modular finance/clinical domains.",
    features: [
      "Modern Laravel 11 Architecture: Built on PHP 8.2+, Laravel Octane, Reverb, Redis, RabbitMQ queues, and Docker for scalable hospital operations.",
      "Finance & Chart of Accounts Master Modules: Developed hierarchical accounting master data (Akun, Kelompok, Jenis, Objek, Rincian & Sub Rincian Objek), journal templates (Tagihan, Cair, Bendahara), bank, tax, supplier, and signatory modules.",
      "Data Integrity & Master Operations: Implemented soft-delete database migrations, structured data imports, combo endpoints, and reusable master CRUD workflows across hospital departments.",
    ],
    images: [
      {
        src: "/projects/simrs-omedi-rebuild/cover-real.webp",
        alt: "SIMRS OMEDI Rebuild portal, executive service dashboard, and outpatient registration screens",
      },
    ],
  },
  {
    slug: "api-bpjs",
    title: "API Bridging BPJS Kesehatan",
    category: "Backend & APIs",
    summary:
      "Lumen & Swagger API gateway bridging hospital SIMRS with BPJS Kesehatan VClaim and e-MR services.",
    description:
      "A centralized healthcare bridging microservice built with Laravel Lumen 10, PHP 8, JWT authentication, and interactive Swagger/OpenAPI documentation at PT Optima Multi Sinergi. Connects hospital SIMRS applications to BPJS Kesehatan national services with automated OpenSSL/LZ-String response decryption, activity logging, and standardized JSON responses.",
    stack: ["Lumen 10", "PHP 8", "JWT Auth", "Swagger", "LZ-String", "Docker"],
    featured: true,
    role: "Junior Programmer — PT Optima Multi Sinergi",
    problem:
      "Hospital systems must integrate cleanly with multiple BPJS Kesehatan APIs that require strict signature headers, encrypted compressed responses, and evolving endpoint specifications — demanding a unified, well-documented gateway service.",
    features: [
      "VClaim Bridging Endpoints: Developed and maintained VClaim APIs including SEP creation & internal SEP, Referral Lookup (Cari Rujukan), Reference data, and Potential PRB participant recaps.",
      "e-Rekam Medis & Pharmacy Stock APIs: Implemented BPJS Electronic Medical Record (e-MR) endpoints and Pharmacy stock update (Update Stok Obat) integration alongside Antrean, Aplicares, and i-Care services.",
      "Security, Decryption & OpenAPI Docs: Built JWT-protected endpoints with Guzzle HTTP clients, OpenSSL & LZ-String response decompression, Spatie activity logging, and Swagger/OpenAPI documentation (swagger-lume).",
    ],
    images: [
      {
        src: "/projects/api-bpjs/cover-v2.webp",
        alt: "API Bridging BPJS Kesehatan Swagger documentation and healthcare gateway showcase",
      },
    ],
  },
  {
    slug: "simrs-bagas-waras",
    title: "SIMRS RSUD Bagas Waras",
    category: "Web Apps",
    summary:
      "On-site production maintenance across two SIMRS generations at RSUD Bagas Waras, Klaten.",
    description:
      "On-site production maintenance and continuous improvement of the Hospital Management Information System (SIMRS) at RSUD Bagas Waras, Klaten during placement with PT Jasamedika Saranatama. Supported two generations of the hospital platform — Version 1 (Laravel, AngularJS, PostgreSQL) and Version 2 (Laravel, Vue.js, MongoDB) — resolving live issues, delivering incremental enhancements, and coordinating directly between hospital IT and the central engineering team.",
    stack: ["Laravel", "PostgreSQL", "AngularJS", "Vue", "MongoDB"],
    featured: true,
    role: "Site Programmer — PT Jasamedika Saranatama (RSUD Bagas Waras, Klaten)",
    problem:
      "RSUD Bagas Waras operated two active generations of its hospital information system that required dedicated on-site troubleshooting, rapid bug fixes, and workflow refinements without disrupting daily patient care.",
    features: [
      "Production Maintenance & Bug Fixing: Completed 20+ live maintenance, troubleshooting, and incremental enhancement tasks across clinical and hospital operational modules.",
      "Dual-Stack Platform Support: Maintained both Version 1 (Laravel, AngularJS, PostgreSQL) and Version 2 (Laravel, Vue.js, MongoDB) production environments.",
      "On-Site Hospital & Team Coordination: Collaborated daily with RSUD Bagas Waras IT staff and PT Jasamedika Saranatama's central engineering team using GitLab for source control and task tracking.",
    ],
    images: [
      {
        src: "/projects/simrs-bagas-waras/cover.webp",
        alt: "SIMRS RSUD Bagas Waras login, main hospital module portal, and outpatient list screens",
      },
    ],
  },
  {
    slug: "finova",
    title: "Finova — Personal Finance",
    category: "Web Apps",
    summary:
      "AI-powered personal finance & wealth management platform built with Laravel 13, Vue 3, and Inertia.",
    description:
      "A comprehensive personal finance, investment, and wealth management web application built with Laravel 13, Inertia.js, Vue 3, TypeScript, Tailwind CSS v4, and Chart.js. Combines net worth tracking, multi-account management, live stock & asset portfolio syncing, monthly budgeting, savings goals, split bills, recurring transactions, financial health scoring, and AI-powered natural language & receipt auto-fill.",
    stack: ["Laravel 13", "Vue 3", "Inertia.js", "TypeScript", "Tailwind CSS", "AI Integration"],
    featured: true,
    role: "Fullstack Web Developer",
    problem:
      "Managing daily expenses, multiple bank accounts, investment portfolios, budgets, and savings goals across separate spreadsheets and apps creates friction — requiring a unified, fast, and intelligent personal finance workspace.",
    features: [
      "Net Worth & Cash Flow Dashboard: Unified real-time overview of total net worth, bank/cash/e-wallet balances, 6-month cash flow trends, and monthly budget tracking.",
      "AI Quick Record & Bot Assistant: Natural-language chat input and receipt photo scanning (Auto-Fill) to log income, expenses, and transfers effortlessly alongside AI activity insights.",
      "Investment & Asset Portfolio Tracking: Tracks stock holdings (e.g., BBRI, BMRI) and physical assets with live market price synchronization (Sync Harga), unrealized P&L calculations, portfolio allocation charts, and CSV export.",
      "Complete Personal Finance Suite: Includes Budgets, Savings Goals, Liabilities, Receivables & Split Bills, Financial Calendar, Recurring Transactions, Financial Health Score & Simulations, plus Passkeys/Fortify authentication.",
    ],
    images: [
      {
        src: "/projects/finova/cover.webp",
        alt: "Finova personal finance dashboard, accounts management, and stock investment portfolio screens",
      },
    ],
  },
  {
    slug: "puskesmas-bulusan",
    title: "SI IMUN — Puskesmas Bulusan",
    category: "Web Apps",
    summary:
      "Child immunization education & public service portal for Puskesmas Bulusan, Semarang.",
    description:
      "A lightweight, responsive public health education web application (SI IMUN — Sistem Informasi Imunisasi) built for UPTD Puskesmas Bulusan, Semarang. Designed for parents and families to easily explore child immunization benefits, watch animated educational videos, verify vaccine myths vs. facts, follow catch-up immunization schedules (Program Kejar), and check live clinic operating hours and contact channels.",
    stack: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    liveUrl: "https://puskesmas-bulusan.my.id",
    featured: false,
    role: "Web Developer",
    problem:
      "Puskesmas Bulusan in Semarang needed an accessible, mobile-friendly digital portal to help parents understand child immunization schedules, address vaccine myths, and quickly find official clinic hours and consultation channels.",
    features: [
      "Immunization Education & Myth vs. Fact Hub: Clear, parent-friendly sections covering immunization introductions, Myth/Fact clarification, Catch-Up Immunization (Program Kejar), and KIA/KIPI guidelines.",
      "Interactive Animated Video Showcase: Built-in educational video section with child-friendly jingle guidance to help ease children's anxiety before vaccination visits.",
      "Live Service Hours & Direct Contact: Dynamic clinic operating schedule with active open/closed indicator, Google Maps navigation, WhatsApp/Instagram links, and public feedback form integration.",
      "Fast Static Mobile-First Build: Engineered with pure semantic HTML5, custom CSS3, and vanilla JavaScript for instant page loads on any smartphone.",
    ],
    images: [
      {
        src: "/projects/puskesmas-bulusan/cover.webp",
        alt: "SI IMUN Puskesmas Bulusan landing hero, interactive video education, and clinic service hours screens",
      },
    ],
  },
  {
    slug: "fashionpos",
    title: "FashionPOS — Smart Retail",
    category: "Web Apps",
    summary:
      "Modern retail Point-of-Sale, inventory, and CRM platform built with Laravel 12 and Livewire 4.",
    description:
      "A modern full-featured Point-of-Sale (POS) and retail management system crafted for fashion and apparel stores using Laravel 12, Livewire 4, Tailwind CSS v4, and Spatie Roles & Permissions. Combines fast cashier checkout with barcode scanning, product variants and bundles, customer display mode, automated restock intelligence, loyalty CRM, and PDF/Excel financial reporting.",
    stack: ["Laravel 12", "Livewire 4", "Tailwind CSS", "Spatie RBAC", "Barcode", "PDF & Excel"],
    featured: false,
    role: "Fullstack Web Developer",
    problem:
      "Apparel and retail stores juggle product size/color variants, cashier shift reconciliation, stock transfers, promotions, and customer loyalty — requiring an intuitive, fast POS workspace that unifies sales and inventory in real time.",
    features: [
      "Fast Retail POS & Customer Display: Livewire-powered cashier screen supporting barcode lookup, SKU search, size/color variants, bundle packages, cart hold, flexible discounts/vouchers, active shift sessions, and a dedicated Customer Display (Layar Pelanggan).",
      "Dual Login & Role Security: Supports standard email/password login alongside quick Cashier PIN access with granular role-based permissions via Spatie RBAC.",
      "Smart Inventory & Barcode Printing: Full product/variant catalog, automated barcode label generation (picqer/php-barcode-generator), low-stock alerts, Restock Assistant, and stock mutation tracking.",
      "Retail CRM & Executive Reporting: Tracks daily revenue, gross margin, 7D/30D/12M sales trends, loyalty members, customer receivables (Piutang & Kasbon), and exportable PDF/Excel reports.",
    ],
    images: [
      {
        src: "/projects/fashionpos/cover.webp",
        alt: "FashionPOS smart retail login, sales dashboard, and point-of-sale cashier screens",
      },
    ],
  },
  {
    slug: "fuel-delivery-system",
    title: "FuelDS — Fuel Delivery System",
    category: "Web Apps",
    summary:
      "Real-time fuel delivery tracking with GPS maps, anti-fraud geofencing, and digital POD.",
    description:
      "A decoupled real-time Fuel Delivery Tracking System (FuelDS) built with a Laravel 12 REST API + Reverb WebSocket backend and a React 19 PWA frontend. Enables logistics teams and customers to monitor fuel distribution live on interactive Leaflet maps, enforce anti-fraud geofence radius checks on drop-off, capture digital signatures and photo Proof of Delivery (POD), and generate delivery invoices.",
    stack: ["Laravel 12", "React 19", "Leaflet Maps", "Reverb WebSocket", "PWA", "Tailwind CSS"],
    featured: false,
    role: "Fullstack Web Developer",
    problem:
      "Fuel distribution requires strict accountability from dispatch to drop-off — preventing off-site delivery fraud, providing live driver visibility, and replacing paper delivery notes with verified digital Proof of Delivery.",
    features: [
      "Live GPS Tracking & WebSocket Updates: Real-time driver location streaming and instant status transitions powered by Laravel Reverb, Laravel Echo, and interactive React-Leaflet maps.",
      "Anti-Fraud Geofencing Validation: Automatic coordinate and safe-radius verification (e.g., 200m geofence) calculating exact distance to target before marking a delivery complete.",
      "Digital Proof of Delivery (POD) & Invoicing: Captures recipient details, digital signatures, photo evidence, delivery timelines, printable invoices, and one-click reorders.",
      "Role-Based Portal & Public Tracking: Secured with Laravel Sanctum, Spatie RBAC, Google 2FA, Firebase push alerts, and a login-free public tracking page alongside PWA offline readiness.",
    ],
    images: [
      {
        src: "/projects/fuel-apps/cover.webp",
        alt: "FuelDS login, live fuel delivery dashboard, and geofenced digital proof of delivery screens",
      },
    ],
  },
];

export const filters: ("All" | ProjectFilter)[] = [
  "All",
  "Web Apps",
  "Backend & APIs",
  "Mobile Apps",
];

export function matchesFilter(project: Project, filter: "All" | ProjectFilter): boolean {
  if (filter === "All") return true;
  return project.category === filter;
}

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  if (projects.length <= 1) return undefined;
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
