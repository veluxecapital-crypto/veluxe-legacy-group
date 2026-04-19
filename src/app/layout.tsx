import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Veluxe Legacy Group | Luxury Protection. Modern Legacy Planning.",
  description:
    "Veluxe Legacy Group is a premium life insurance brand designed to educate, guide, and connect families and agents to the right next step.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Global background glow */}
        <div className="pointer-events-none fixed inset-0 z-0">
          <div className="absolute left-[10%] top-[10%] h-[300px] w-[300px] rounded-full bg-purple-600/10 blur-[120px]" />
          <div className="absolute right-[10%] top-[20%] h-[300px] w-[300px] rounded-full bg-yellow-400/10 blur-[120px]" />
          <div className="absolute bottom-[10%] left-[35%] h-[260px] w-[260px] rounded-full bg-fuchsia-500/10 blur-[120px]" />
        </div>

        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}