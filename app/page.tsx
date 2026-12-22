import type { Metadata } from "next";
import { HomeSections } from "@/components/home/HomeSections";
import { profile, socials } from "@/content/profile";
import { SITE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const sameAs = socials
    .filter((s) => s.href.startsWith("http") && !s.href.includes("wa.me"))
    .map((s) => s.href);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: profile.name,
        alternateName: ["Yogaaprtma", "Yoga Pratama"],
        url: SITE_URL,
        image: `${SITE_URL}/yoga.png`,
        jobTitle: profile.role,
        description: profile.about,
        email: `mailto:${profile.email}`,
        address: {
          "@type": "PostalAddress",
          addressRegion: "Central Java",
          addressCountry: "ID",
        },
        worksFor: {
          "@type": "Organization",
          name: "PT Optima Multi Sinergi",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: profile.educationSummary.school,
        },
        knowsAbout: [
          "Web Development",
          "Fullstack Web Development",
          "Software Engineering",
          "Laravel",
          "Lumen",
          "PHP",
          "TypeScript",
          "React",
          "Next.js",
          "Vue.js",
          "REST API",
          "MySQL",
          "PostgreSQL",
          "MongoDB",
          "Docker",
        ],
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${SITE.name} — Portfolio`,
        description: SITE.description,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: SITE.title,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <HomeSections />
    </>
  );
}
