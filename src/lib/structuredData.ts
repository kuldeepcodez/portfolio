// Facts about both sites in schema.org form, for search engines and AI tools.
// Built from business.ts and data.ts, so only edit those.
import { business, cvUrl, services, siteUrl } from "./business";
import { education, experiences, personal, skills } from "./data";

const businessId = `${siteUrl}/#business`;
const personId = `${cvUrl}/#person`;

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: business.name,
      publisher: { "@id": businessId },
    },
    {
      "@type": "Organization",
      "@id": businessId,
      name: business.name,
      url: `${siteUrl}/`,
      logo: `${siteUrl}/logo-icon-512.png`,
      image: `${siteUrl}/banner.jpg`,
      description: `One-person software studio in ${business.region} that builds and maintains Android apps, web applications and business websites.`,
      email: business.email,
      address: {
        "@type": "PostalAddress",
        addressRegion: "Punjab",
        addressCountry: "IN",
      },
      founder: {
        "@type": "Person",
        "@id": personId,
        name: business.proprietor,
        url: `${cvUrl}/`,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
          },
        })),
      },
    },
  ],
};

export const profileJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${cvUrl}/#website`,
      url: `${cvUrl}/`,
      name: personal.name,
    },
    {
      "@type": "ProfilePage",
      "@id": `${cvUrl}/#profile`,
      url: `${cvUrl}/`,
      isPartOf: { "@id": `${cvUrl}/#website` },
      mainEntity: {
        "@type": "Person",
        "@id": personId,
        name: personal.name,
        url: `${cvUrl}/`,
        image: `${cvUrl}/developer_avatar.jpeg`,
        jobTitle: personal.role,
        description: `${personal.role} in ${personal.location}, working with Laravel, Node.js, React and AWS.`,
        email: personal.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Mohali",
          addressRegion: "Punjab",
          addressCountry: "IN",
        },
        worksFor: { "@type": "Organization", name: experiences[0].company },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: education[0].institution,
        },
        knowsAbout: [
          ...skills.Backend,
          ...skills.Frontend,
          ...skills["Cloud & DevOps"],
          ...skills.Databases,
        ],
        sameAs: personal.socials.map((social) => social.url),
      },
    },
  ],
};
