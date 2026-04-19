"use client";

import Link from "next/link";
import {
  House,
  User,
  ShieldCheck,
  FileText,
  Users,
  BookOpen,
  Phone,
} from "lucide-react";

const links = [
  { href: "/", label: "Home", icon: House },
  { href: "/about", label: "About", icon: User },
  { href: "/coverage", label: "Coverage", icon: ShieldCheck },
  { href: "/quote", label: "Quote", icon: FileText },
  { href: "/agents", label: "Work With Us", icon: Users },
  { href: "/resources", label: "Resources", icon: BookOpen },
  { href: "/contact", label: "Contact", icon: Phone },
];

export function Navbar() {
  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-yellow-300/10 bg-[#0b0616]">
      <div className="border-b border-yellow-300/10 px-6 py-6">
        <p className="text-xs uppercase tracking-[0.35em] text-yellow-300/80">
          Veluxe
        </p>
        <h1 className="mt-1 text-xl font-semibold tracking-[0.16em] text-white">
          Legacy Group
        </h1>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-4 py-6">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition hover:bg-purple-500/10 hover:text-white"
            >
              <Icon className="h-5 w-5 text-yellow-300" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-yellow-300/10 p-4">
        <Link
          href="/quote"
          className="block rounded-xl bg-gradient-to-r from-yellow-300 to-yellow-500 px-4 py-3 text-center text-sm font-semibold text-black"
        >
          Get Quote
        </Link>
      </div>
    </aside>
  );
}