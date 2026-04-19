import { ContactGrid } from "@/components/contact-grid";
import { CoverageGrid } from "@/components/coverage-grid";
import { Hero } from "@/components/hero";
import { ResourceGrid } from "@/components/resource-grid";
import { SectionHeader } from "@/components/section-header";
import { SiteShell } from "@/components/site-shell";
import { Card, CardContent } from "@/components/ui/card";

const whyVeluxe = [
  {
    title: "Luxury Presentation",
    description:
      "A premium visual experience that makes the brand feel elevated, modern, and trustworthy from the first click.",
  },
  {
    title: "Clear Routing",
    description:
      "The site acts like a clean information hub, then sends visitors to the right place for quoting, booking, or joining.",
  },
  {
    title: "Built to Scale",
    description:
      "The structure is designed to support future calculators, quoting tools, CRM connections, and portal experiences.",
  },
];

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />

      <section className="mt-8">
        <div className="grid gap-4 md:grid-cols-3">
          {whyVeluxe.map((item) => (
            <Card key={item.title}>
              <CardContent>
                <p className="text-xs uppercase tracking-[0.28em] text-yellow-200/75">
                  Why Veluxe
                </p>
                <h3 className="mt-3 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/65">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <SectionHeader
          eyebrow="Coverage Options"
          title="A premium front door to the protection paths your visitors need to understand."
          description="Each coverage area acts like an information page with a strong next step."
        />
        <CoverageGrid />
      </section>

      <section className="mt-20">
        <SectionHeader
          eyebrow="Resources"
          title="Educational content gives the site authority and builds trust."
          description="These can route to blog posts, guides, videos, or separate information pages later."
        />
        <ResourceGrid />
      </section>

      <section className="mt-20 mb-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            eyebrow="Contact"
            title="Keep the site clean, but make the next step obvious."
            description="This is where visitors go when they want to reach out, book a call, or move deeper into the Veluxe experience."
          />
          <ContactGrid />
        </div>
      </section>
    </SiteShell>
  );
}