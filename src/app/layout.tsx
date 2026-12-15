import type { Metadata } from "next";
import { Anek_Latin } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/business";
import { Chatbot } from "@/components/ui/Chatbot";

const anek = Anek_Latin({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anek",
  display: "swap",
});

// Shared by both sites. Titles and descriptions live in
// (business)/layout.tsx and cv/layout.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={anek.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
