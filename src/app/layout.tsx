import "../styles/globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { site } from "@/data/resumedata";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const title = `${site.name} | ${site.jobTitle}`;
const description =
  "Dhawal Panchal is a senior AI/ML software engineer in Dallas, building agentic workflows, RAG systems, and full-stack platforms.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  openGraph: { type: "website", url: "/", siteName: site.name, title, description },
  twitter: { card: "summary_large_image", title, description },
  // Google Search Console ownership; removing it ends the verification.
  verification: { google: "O2fh6rkrsFEgrkv01_lMfLNxQROJgLQTwTjDKiMxK20" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body
        className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] [font-family:var(--font-body)]"
      >
        <MotionConfig reducedMotion="user">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-sky-300 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-slate-950"
          >
            Skip to content
          </a>
          {children}
        </MotionConfig>
      </body>
    </html>
  );
}
