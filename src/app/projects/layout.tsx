import type { Metadata } from "next";
import { site } from "@/data/resumedata";

const title = `Projects | ${site.name}`;
const description =
  "Archive of projects across GenAI, machine learning, cloud, data analytics, and full-stack development.";

// Next replaces the parent openGraph object instead of merging it, so every field is repeated here.
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: { type: "website", url: "/projects", siteName: site.name, title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function ProjectsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
