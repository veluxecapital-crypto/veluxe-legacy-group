import { AgentForm } from "@/components/agent-form";
import { SectionHeader } from "@/components/section-header";
import { SiteShell } from "@/components/site-shell";
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  "Modern luxury brand positioning",
  "Structured sales support and guidance",
  "Quote request and lead capture systems",
  "Training, onboarding, and growth pathways",
  "Digital-first experience for clients and agents",
  "A platform built to scale beyond a basic agency",
];

export default function AgentsPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionHeader
              eyebrow="Work With Veluxe"
              title="A recruiting page built for agents who want more than a generic agency."
              description="Position Veluxe as a serious platform opportunity with support, structure, and brand power."
            />

            <div className="mt-8 grid gap-4">
              {benefits.map((benefit) => (
                <Card key={benefit}>
                  <CardContent className="p-4">
                    <p className="text-sm leading-6 text-white/75">{benefit}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <AgentForm />
        </div>
      </section>
    </SiteShell>
  );
}