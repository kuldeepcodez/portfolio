import type { Metadata } from "next";
import { cvUrl } from "@/lib/business";
import { personal } from "@/lib/data";

const title = `${personal.name}, ${personal.role.toLowerCase()}`;

export const metadata: Metadata = {
  metadataBase: new URL(cvUrl),
  alternates: { canonical: cvUrl },
  title,
  description: `${personal.name} is a ${personal.role.toLowerCase()} in ${personal.location}. ${personal.summary}`,
  keywords: [
    personal.name,
    personal.role,
    "Software Engineer",
    "Full-Stack Developer",
    "Laravel",
    "Node.js",
    "React",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    url: cvUrl,
    title,
    description: personal.summary,
    siteName: personal.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: personal.summary,
  },
};

export default function CvLayout({ children }: { children: React.ReactNode }) {
  return children;
}
