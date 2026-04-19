import { ResourceGrid } from "@/components/resource-grid";
import { SectionHeader } from "@/components/section-header";
import { SiteShell } from "@/components/site-shell";

export default function ResourcesPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl py-12">
        <SectionHeader
          eyebrow="Resources"
          title="Content that educates, builds trust, and reinforces the brand."
          description="These resource blocks can become blog posts, learning pages, downloadable guides, or videos later."
        />
        <ResourceGrid />
      </section>
    </SiteShell>
  );
}