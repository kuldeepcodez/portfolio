import type { Metadata } from "next";
import { BusinessHeader } from "@/components/business/BusinessHeader";
import { BusinessFooter } from "@/components/business/BusinessFooter";
import { business } from "@/lib/business";

const title = `${business.name} | App, web and software development`;
const description =
  "KuldeepCodez builds and maintains Android apps, web applications and business websites. Founded by Kuldeep Kumar in Punjab, India.";

export const metadata: Metadata = {
  title: { default: title, template: `%s | ${business.name}` },
  description,
  openGraph: {
    type: "website",
    title,
    description,
    siteName: business.name,
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function BusinessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BusinessHeader />
      <main id="main-content">{children}</main>
      <BusinessFooter />
    </>
  );
}
