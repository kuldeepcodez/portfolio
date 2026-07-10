import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Instrument_Serif } from "next/font/google";
import "./globals.css";
import { personal } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${personal.name} — ${personal.role}`,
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
    title: `${personal.name} — ${personal.role}`,
    description: personal.tagline,
    siteName: personal.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.name} — ${personal.role}`,
    description: personal.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

import { ViewsCounter } from "@/components/ui/ViewsCounter";
import { Chatbot } from "@/components/ui/Chatbot";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
        <ViewsCounter />
        <Chatbot />
      </body>
    </html>
  );
}
