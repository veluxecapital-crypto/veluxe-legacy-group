import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export function Hero() {
  return (
    <section className="py-8 md:py-12">
      <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-yellow-300/80">
            Luxury Protection. Modern Legacy Planning.
          </p>

          <h1 className="mt-5 text-4xl font-semibold leading-tight text-white md:text-6xl">
            Protect Families.
            <br />
            <span className="text-yellow-300">Build Legacies.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
            Veluxe Legacy Group is a premium life insurance brand built to give
            families and agents a clear, modern, and trustworthy experience.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/quote"
              className="rounded-xl bg-gradient-to-r from-yellow-300 to-yellow-500 px-6 py-3 text-sm font-semibold text-black"
            >
              Get Quote
            </Link>

            <Link
              href="/agents"
              className="rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-white/80"
            >
              Work With Us
            </Link>
          </div>
        </div>

        <Card>
          <CardContent>
            <p className="text-xs uppercase tracking-[0.35em] text-yellow-300/80">
              Quick Access
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-white">
              Choose Your Path
            </h3>

            <div className="mt-6 grid gap-3">
              <Link
                href="/quote"
                className="rounded-xl border border-yellow-300/10 bg-black/10 px-4 py-4 text-sm text-white/75 transition hover:bg-white/5"
              >
                Get a Quote
              </Link>
              <Link
                href="/coverage"
                className="rounded-xl border border-yellow-300/10 bg-black/10 px-4 py-4 text-sm text-white/75 transition hover:bg-white/5"
              >
                Explore Coverage
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border border-yellow-300/10 bg-black/10 px-4 py-4 text-sm text-white/75 transition hover:bg-white/5"
              >
                Book a Call
              </Link>
              <Link
                href="/agents"
                className="rounded-xl border border-yellow-300/10 bg-black/10 px-4 py-4 text-sm text-white/75 transition hover:bg-white/5"
              >
                Join Veluxe
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}