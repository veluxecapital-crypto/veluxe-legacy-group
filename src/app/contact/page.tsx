import { ContactGrid } from "@/components/contact-grid";
import { SectionHeader } from "@/components/section-header";
import { SiteShell } from "@/components/site-shell";

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl py-12">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            eyebrow="Contact"
            title="Make the next step obvious."
            description="This page routes people to calls, email, booking, and future portal access without cluttering the rest of the site."
          />
          <ContactGrid />
        </div>
      </section>
    </SiteShell>
  );
}