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
      "For your customers or your staff, from the first screen to the Google Play listing.",
  },
  {
    title: "Web software",
    description:
      "Stock systems, dashboards and customer portals that open in any browser.",
  },
  {
    title: "Business websites",
    description:
      "A site that loads fast, says what you do and makes it easy to contact you.",
  },
  {
    title: "Backends and integrations",
    description:
      "Databases, logins and APIs, connected to payments, SMS or phone calls.",
  },
  {
    title: "Hosting",
    description:
      "Setting up servers, releasing updates and moving older systems to the cloud.",
  },
  {
    title: "Support",
    description:
      "Fixes and new features for software you already have, even if someone else built it.",
  },
];

// Categories only: no client names and no claims about past projects.
export const workTypes = [
  { title: "Stock and warehouse", description: "Goods in, goods out, what's left and where it is." },
  { title: "Booking and staffing", description: "Shifts, appointments and who is free to take them." },
  { title: "Marketplaces", description: "Buyers, sellers, orders and payouts." },
  { title: "Billing", description: "Online payments, subscriptions and invoices." },
  { title: "Calls and SMS", description: "Alerts, call routing and delivery reports." },
  { title: "Accounts", description: "Expenses, budgets and monthly reports." },
  { title: "Music and media", description: "Libraries, playlists and listener accounts." },
  { title: "Connected devices", description: "Readings from machines, shown as they arrive." },
];

export const steps = [
  {
    title: "You tell me the problem.",
    description: "A few lines by email is enough. A photo of the register helps.",
  },
  {
    title: "We agree what gets built.",
    description: "You know the cost and the time before any work starts.",
  },
  {
    title: "You try it while I build it.",
    description: "You use early versions, so changes are still easy to make.",
  },
  {
    title: "It goes live.",
    description: "If you want me to look after it, we agree that separately.",
  },
];
