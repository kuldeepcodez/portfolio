import type { Metadata } from "next";
import { business, cvUrl, services, steps, workTypes } from "@/lib/business";
import { StockPicture } from "@/components/business/StockPicture";
import styles from "@/components/business/business.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const mailto = `mailto:${business.email}?subject=${encodeURIComponent("Project enquiry")}`;

export default function BusinessHome() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div>
            <h1 className={styles.heroTitle}>
              I turn registers and spreadsheets into apps.
            </h1>
            <p className={styles.lead}>
              {business.name} is {business.proprietor}, a software developer in{" "}
              {business.region}. I build Android apps, web software and websites
              for businesses, and look after them once they&apos;re live.
            </p>
            <a href={mailto} className="button">
              Email me about your project
            </a>
          </div>
          <StockPicture />
        </div>
      </section>

      <section id="services" className={styles.section}>
        <div className="container">
          <h2>What I can do for you</h2>
          <dl className={styles.ledger}>
            {services.map((service) => (
              <div key={service.title}>
                <dt>{service.title}</dt>
                <dd>{service.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="systems" className={`${styles.section} ${styles.blue}`}>
        <div className={`container ${styles.split}`}>
          <div>
            <h2>Systems I can build</h2>
            <p className={styles.intro}>
              If yours isn&apos;t listed, ask. Most of these start as a notebook
              or an Excel file.
            </p>
          </div>
          <ul className={styles.systems}>
            {workTypes.map((type) => (
              <li key={type.title}>
                <h3>{type.title}</h3>
                <p>{type.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="process" className={styles.section}>
        <div className={`container ${styles.split}`}>
          <h2>How a project goes</h2>
          <ol className={styles.steps}>
            {steps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong> {step.description}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className={`${styles.section} ${styles.red}`}>
        <div className="container">
          <h2>Tell me what you need</h2>
          <p className={styles.intro}>
            Write to me in plain words. I read and answer every project email
            myself.
          </p>
          <a href={mailto} className={styles.email}>
            {business.email}
          </a>
          <p className={styles.founder}>
            Want to know who you&apos;d be working with?{" "}
            <a href={cvUrl}>See {business.proprietor}&apos;s portfolio</a>.
          </p>
        </div>
      </section>
    </>
  );
}
