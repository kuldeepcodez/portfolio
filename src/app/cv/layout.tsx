import type { Metadata } from "next";
import { MotionPreferences } from "@/components/ui/MotionPreferences";
import { ViewsCounter } from "@/components/ui/ViewsCounter";
import { cvUrl } from "@/lib/business";
import { personal } from "@/lib/data";

const title = `${personal.name} — ${personal.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(cvUrl),
  alternates: { canonical: cvUrl },
  title,
  description: `${personal.tagline} ${personal.name} is a ${personal.role} based in ${personal.location}.`,
  keywords: [
    personal.name,
    personal.role,
    "Software Engineer",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "React",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    url: cvUrl,
    title,
    description: personal.tagline,
    siteName: personal.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: personal.tagline,
  },
};

export default function CvLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionPreferences>
      {children}
      <ViewsCounter />
    </MotionPreferences>
  );
}
