import type { Metadata } from "next";
import { CertificateGallery } from "@/components/certificates/CertificateGallery";
import { Section } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { certificates } from "@/content/certificates";

export const metadata: Metadata = {
  title: "Certificates",
  description: "Certificates and credentials earned by Yoga Adi Pratama.",
  alternates: { canonical: "/certificates" },
};

export default function CertificatesPage() {
  return (
    <>
      <PageHeader
        label="Credentials"
        title="Certificates & Credentials"
        description="National competency certifications, training programs, and professional credentials."
        backHref="/#certifications"
        backLabel="Back to Certifications"
      />
      <Section className="!pt-10">
      <div>
        {certificates.length === 0 ? (
          <p className="rounded-media border border-line bg-surface p-10 text-center text-muted shadow-card">Certificates will be added soon.</p>
        ) : (
          <CertificateGallery items={certificates} />
        )}
      </div>
      </Section>
    </>
  );
}
