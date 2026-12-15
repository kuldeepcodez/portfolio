import type { Metadata } from "next";
import { business } from "@/lib/business";
import styles from "@/components/business/business.module.css";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${business.name} handles information on this website.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="container">
      <article className={styles.prose}>
        <h1>Privacy policy</h1>
        <p>Last updated: 15 December 2026</p>
        <p>
          This policy covers www.kuldeepcodez.com and cv.kuldeepcodez.com, run by{" "}
          {business.name} (proprietor: {business.proprietor}). It does not cover
          mobile apps, which have their own policies.
        </p>

        <h2>What is collected</h2>
        <ul>
          <li>
            <strong>Emails you send.</strong> Your address and whatever you write,
            used to reply to you and to discuss or carry out work.
          </li>
          <li>
            <strong>Live chat.</strong> The chat box is provided by tawk.to. It
            may set cookies and collect your messages, IP address, browser
            details and the pages you visit. See the{" "}
            <a href="https://www.tawk.to/privacy-policy/">tawk.to privacy policy</a>.
          </li>
          <li>
            <strong>Hosting logs.</strong> The site is hosted by Vercel, which
            processes technical data such as IP addresses to deliver and protect
            it. See the{" "}
            <a href="https://vercel.com/legal/privacy-policy">Vercel privacy policy</a>.
          </li>
          <li>
            <strong>View count.</strong> The portfolio at cv.kuldeepcodez.com asks
            a third-party counter (countapi.mileshilliard.com) to add one to a
            total. Like any web request, this shares your IP address with that
            service.
          </li>
        </ul>

        <h2>How it is used</h2>
        <p>
          To answer enquiries, carry out work and keep the site running. Your
          information is not sold, and this site shows no advertising.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask for a copy of your information, or for it to be corrected or
          deleted, by emailing{" "}
          <a href={`mailto:${business.email}`}>{business.email}</a>. Some records
          may need to be kept where the law requires it.
        </p>

        <h2>Changes</h2>
        <p>Any changes will be posted on this page with a new date.</p>
      </article>
    </div>
  );
}
