import { CoverageGrid } from "@/components/coverage-grid";
import { SectionHeader } from "@/components/section-header";
import { SiteShell } from "@/components/site-shell";

export default function CoveragePage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl py-12">
        <SectionHeader
          eyebrow="Coverage"
          title="Explore the protection paths Veluxe Legacy Group can guide people through."
          description="This page acts as an educational hub. Each option can later expand into its own dedicated page with examples, use cases, and quote paths."
        />

        <CoverageGrid />
      </section>
    </SiteShell>
  );
}