import type { Metadata } from "next";
import { MotionPreferences } from "@/components/ui/MotionPreferences";
import { ViewsCounter } from "@/components/ui/ViewsCounter";
import { cvUrl } from "@/lib/business";
import { personal } from "@/lib/data";

const title = `${personal.name} | ${personal.role}, Laravel, Node.js, React`;
const description = `${personal.name} is a ${personal.role.toLowerCase()} in ${personal.location}, building web systems with Laravel, Node.js, React and AWS. See projects, experience and skills.`;

export const metadata: Metadata = {
  metadataBase: new URL(cvUrl),
  alternates: { canonical: cvUrl },
  title,
  description,
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "profile",
    firstName: "Kuldeep",
    lastName: "Kumar",
    locale: "en_IN",
    url: cvUrl,
    title,
    description,
    siteName: personal.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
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
