import { QuoteForm } from "@/components/quote-form";
import { SectionHeader } from "@/components/section-header";
import { SiteShell } from "@/components/site-shell";

export default function QuotePage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl py-12"> lg:grid-cols-[0.95fr_1.05fr]">
        <SectionHeader
          eyebrow="Quote Request"
          title="Start the quote process with a clean intake experience."
          description="This version is built as a smart lead intake system and can later connect to CRM automations, booking pages, SMS/email follow-up, or a real-time quote engine."
        />
        <QuoteForm />
      </section>
    </SiteShell>
  );
}