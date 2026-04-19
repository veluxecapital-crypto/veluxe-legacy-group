import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#07040f] text-white">
      <Navbar />
      <div className="ml-64 min-h-screen">
        <main className="mx-auto w-full max-w-7xl px-8 py-10">{children}</main>
        <Footer />
      </div>
    </div>
  );
}