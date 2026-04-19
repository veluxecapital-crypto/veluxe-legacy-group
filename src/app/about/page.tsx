import { SectionHeader } from "@/components/section-header";
import { SiteShell } from "@/components/site-shell";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="py-6">
        <SectionHeader
          eyebrow="About"
          title="Veluxe Legacy Group exists to make protection feel modern, intentional, and powerful."
          description="This page is where your founder story, mission, and bigger vision should live."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardContent>
              <h3 className="text-xl font-semibold text-yellow-300">Mission</h3>
              <p className="mt-4 leading-7 text-white/65">
                Protect families, create clarity, and help people build lasting
                financial security through life insurance and legacy planning.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <h3 className="text-xl font-semibold text-yellow-300">Vision</h3>
              <p className="mt-4 leading-7 text-white/65">
                Build a brand that feels bigger than a traditional agency by
                combining trust, design, technology, education, and opportunity.
              </p>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardContent>
              <h3 className="text-xl font-semibold text-yellow-300">
                Why Veluxe
              </h3>
              <p className="mt-4 max-w-4xl leading-7 text-white/65">
                Veluxe Legacy Group is built to feel different from outdated
                insurance websites. It should feel premium, clear, modern, and
                growth-driven while supporting families and agents within a
                stronger brand.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </SiteShell>
  );
}