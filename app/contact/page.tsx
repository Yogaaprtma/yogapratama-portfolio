import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Section } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SocialIcon } from "@/components/ui/Icons";
import { profile, socials } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Yoga Adi Pratama for web development projects.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const whatsapp = socials.find((s) => s.label === "WhatsApp")!.href;
  return (
    <>
      <PageHeader
        label="Contact"
        title="Let's work together"
        description="Send a message and I will get back to you. You can also reach me directly."
      />
      <Section className="!pt-10">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
        <aside className="lg:col-span-4 lg:col-start-9" aria-label="Other ways to reach me">
          <h2 className="text-h3">Prefer a direct message?</h2>
          <ul className="mt-6 space-y-4">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-4 rounded-media border border-line bg-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent">
                  <SocialIcon name="Email" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-muted">Email</span>
                  <span className="block break-all font-semibold">{profile.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-media border border-line bg-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent">
                  <SocialIcon name="WhatsApp" />
                </span>
                <span>
                  <span className="block text-sm text-muted">WhatsApp</span>
                  <span className="block font-semibold">{profile.phone}</span>
                </span>
              </a>
            </li>
          </ul>
        </aside>
      </div>
      </Section>
    </>
  );
}
