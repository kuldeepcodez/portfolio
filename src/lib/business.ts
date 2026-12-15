// ============================================================
// BUSINESS DATA: content for the KuldeepCodez site (main domain).
// The personal portfolio on cv.kuldeepcodez.com uses data.ts.
// ============================================================

export const siteUrl = "https://www.kuldeepcodez.com";
export const cvUrl = "https://cv.kuldeepcodez.com";

type BusinessDetails = {
  name: string;
  proprietor: string;
  region: string;
  email: string;
  address: string | null;
  phone: string | null;
  udyamNumber: string | null;
};

export const business: BusinessDetails = {
  name: "KuldeepCodez",
  proprietor: "Kuldeep Kumar",
  region: "Punjab, India",
  email: "kuldeepcodez@gmail.com",

  // Anything set below becomes public in the site footer.
  // Leave as null to keep it off the site. If you fill these in, copy them
  // exactly as they appear on the Udyam certificate and D&B record.
  address: null,
  phone: null,
  udyamNumber: null,
};

export const services = [
  {
    title: "Android apps",
    description:
      "Apps for your customers or your staff, from the first screen to the Google Play listing.",
  },
  {
    title: "Web applications",
    description:
      "Dashboards, portals and internal tools that replace spreadsheets and paper registers.",
  },
  {
    title: "Business websites",
    description:
      "Fast, clear sites that explain what you do and make it easy to contact you.",
  },
  {
    title: "Backend and APIs",
    description:
      "The database, logins and business rules behind an app, including payments, SMS and calls.",
  },
  {
    title: "Hosting and deployment",
    description:
      "Server setup, releases and moving an existing system to the cloud.",
  },
  {
    title: "Maintenance and support",
    description:
      "Bug fixes, updates and new features for software you already have, even if someone else built it.",
  },
];

// Categories only: no client names and no claims about past projects.
export const workTypes = [
  {
    title: "Stock and warehouse",
    description: "Goods in and out, stock levels, storage locations.",
  },
  {
    title: "Booking and staffing",
    description: "Shifts, appointments, matching people to jobs.",
  },
  {
    title: "Marketplaces",
    description: "Buyers and sellers, listings, orders, payouts.",
  },
  {
    title: "Payments and billing",
    description: "Online checkout, subscriptions, invoices.",
  },
  {
    title: "Calls and messaging",
    description: "SMS alerts, call routing, delivery tracking.",
  },
  {
    title: "Finance tracking",
    description: "Expenses, budgets, reports.",
  },
  {
    title: "Media and streaming",
    description: "Audio libraries, playlists, user accounts.",
  },
  {
    title: "Connected devices",
    description: "Collecting device data and showing it live.",
  },
];

export const steps = [
  {
    title: "Tell me the problem",
    description:
      "Send a few lines about your business and what you need. You don't need a technical brief.",
  },
  {
    title: "Agree the plan",
    description:
      "We settle what gets built, what it costs and how long it takes before any work starts.",
  },
  {
    title: "See it as it's built",
    description:
      "You try working versions along the way, so changes happen early.",
  },
  {
    title: "Launch and look after it",
    description:
      "I put it live. If you want ongoing support, we agree that separately.",
  },
];
