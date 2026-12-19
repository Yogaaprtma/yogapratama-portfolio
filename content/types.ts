export type ProjectCategory = "Web Apps" | "Backend & APIs" | "Mobile Apps";
export type ProjectFilter = ProjectCategory;

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  description?: string;
  stack: string[];
  /** URL penuh. Kosong = tombol repo disembunyikan. */
  repo?: string;
  /** URL situs aktif. Kosong = tombol live site disembunyikan. */
  liveUrl?: string;
  featured: boolean;
  /** TODO Yoga: lengkapi peran & masalah per proyek jika ingin lebih detail. */
  role?: string;
  problem?: string;
  features?: string[];
  images?: { src: string; alt: string }[];
};

export type Certificate = {
  title: string;
  issuer: string;
  year: number;
  image?: string;
  verifyUrl?: string;
  portrait?: boolean;
  featured?: boolean;
};

export type TimelineItem = {
  type: "education" | "experience";
  title: string;
  org: string;
  location?: string;
  period: string;
  badge?: string;
  description: string;
  highlights?: string[];
  stack?: string[];
};

export type SkillGroup = {
  category: string;
  summary: string;
  items: string[];
};

export type Service = {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
};

export type SocialLink = { label: string; href: string };
