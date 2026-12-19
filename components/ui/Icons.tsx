import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const stroke = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};
const fill = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true };

export const GithubIcon = (p: P) => (
  <svg {...fill} {...p}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.02 1.76 2.68 1.25 3.34.96.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);
export const LinkedinIcon = (p: P) => (
  <svg {...fill} {...p}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2 3.77-2 4 0 4.78 2.6 4.78 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z" />
  </svg>
);
export const InstagramIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
  </svg>
);
export const WhatsappIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6L3 21z" />
    <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-.8.8a3.5 3.5 0 0 1-1.5-1.5l.8-.8-1-2z" />
  </svg>
);
export const MailIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="M3.5 7l8.5 6 8.5-6" />
  </svg>
);
export const CodeIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
  </svg>
);
export const PlugIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0V8zM12 18v3" />
  </svg>
);
export const DatabaseIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <ellipse cx="12" cy="6" rx="8" ry="3" />
    <path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
  </svg>
);
export const ArrowIcon = (p: P) => (
  <svg {...stroke} width={16} height={16} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const ArrowUpIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
);
export const CheckIcon = (p: P) => (
  <svg {...stroke} width={16} height={16} {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
export const DownloadIcon = (p: P) => (
  <svg {...stroke} width={17} height={17} {...p}>
    <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </svg>
);
export const BriefcaseIcon = (p: P) => (
  <svg {...stroke} width={18} height={18} {...p}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);
export const GraduationIcon = (p: P) => (
  <svg {...stroke} width={18} height={18} {...p}>
    <path d="M2 10l10-5 10 5-10 5-10-5z" />
    <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
  </svg>
);
export const LayersIcon = (p: P) => (
  <svg {...stroke} width={20} height={20} {...p}>
    <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z" />
    <path d="M3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5" />
  </svg>
);
export const TerminalIcon = (p: P) => (
  <svg {...stroke} width={20} height={20} {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <path d="M7 9l3 3-3 3M13 15h4" />
  </svg>
);
export const MapPinIcon = (p: P) => (
  <svg {...stroke} width={16} height={16} {...p}>
    <path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);
export const ExternalLinkIcon = (p: P) => (
  <svg {...stroke} width={16} height={16} {...p}>
    <path d="M14 4h6v6M10 14L20 4M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
  </svg>
);
export const AwardIcon = (p: P) => (
  <svg {...stroke} width={18} height={18} {...p}>
    <circle cx="12" cy="9" r="5" />
    <path d="M9 13.5L7.5 21l4.5-2.5L16.5 21 15 13.5" />
  </svg>
);
export const UsersIcon = (p: P) => (
  <svg {...stroke} width={20} height={20} {...p}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 19.5a6.5 6.5 0 0 1 13 0" />
    <path d="M16 5.5a3 3 0 0 1 0 5.5M18 14a5 5 0 0 1 3.5 5.5" />
  </svg>
);

const social: Record<string, (p: P) => React.JSX.Element> = {
  Email: MailIcon,
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  Instagram: InstagramIcon,
  WhatsApp: WhatsappIcon,
};

export function SocialIcon({ name, ...p }: { name: string } & P) {
  const Icon = social[name] ?? MailIcon;
  return <Icon {...p} />;
}

const service: Record<string, (p: P) => React.JSX.Element> = {
  "Web Development": CodeIcon,
  "API Integration": PlugIcon,
  "API & System Integration": PlugIcon,
  "Database Design": DatabaseIcon,
};

export function ServiceIcon({ name, ...p }: { name: string } & P) {
  const Icon = service[name] ?? CodeIcon;
  return <Icon width={24} height={24} {...p} />;
}

const skill: Record<string, (p: P) => React.JSX.Element> = {
  Frontend: LayersIcon,
  Backend: CodeIcon,
  "Backend & APIs": CodeIcon,
  Database: DatabaseIcon,
  "Tools & Workflow": TerminalIcon,
  "DevOps & Workflow": TerminalIcon,
};

export function SkillIcon({ name, ...p }: { name: string } & P) {
  const Icon = skill[name] ?? CodeIcon;
  return <Icon width={20} height={20} {...p} />;
}
