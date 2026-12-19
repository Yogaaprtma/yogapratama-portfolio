import { HomeSections } from "@/components/home/HomeSections";
import { profile, socials } from "@/content/profile";
import { SITE_URL } from "@/lib/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: SITE_URL,
    email: profile.email,
    sameAs: socials.filter((s) => s.href.startsWith("http") && !s.href.includes("wa.me")).map((s) => s.href),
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
