import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-yellow-300/10 bg-[#0a0614]">
      <div className="mx-auto max-w-7xl px-8 py-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-yellow-300/80">
              Veluxe
            </p>
            <h3 className="mt-1 text-lg font-semibold tracking-[0.16em] text-white">
              Legacy Group
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/55">
              Premium protection, modern guidance, and a stronger brand experience
              for families and agents.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-200/80">
              Navigation
            </h4>
            <div className="mt-4 grid gap-2 text-sm text-white/60">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/coverage">Coverage</Link>
              <Link href="/quote">Quote</Link>
              <Link href="/agents">Work With Us</Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-200/80">
              Contact
            </h4>
            <div className="mt-4 grid gap-2 text-sm text-white/60">
              <p>(555) 000-0000</p>
              <p>info@veluxelegacygroup.com</p>
              <p>Houston, Texas</p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-yellow-300/10 pt-6 text-sm text-white/40">
          © 2026 Veluxe Legacy Group. All rights reserved.
        </div>
      </div>
    </footer>
  );
}