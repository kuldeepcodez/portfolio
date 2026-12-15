import type { Metadata } from "next";
import { business, cvUrl, services, steps, workTypes } from "@/lib/business";
import { JsonLd } from "@/components/ui/JsonLd";
import { businessJsonLd } from "@/lib/structuredData";
import styles from "@/components/business/business.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const mailto = `mailto:${business.email}?subject=${encodeURIComponent("Project enquiry")}`;

export default function BusinessHome() {
  return (
    <>
      <JsonLd data={businessJsonLd} />
      <section className={styles.hero}>
        <div className="glow-orb glow-orb-1" />
        <div className="glow-orb glow-orb-2" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <h1 className={styles.heroTitle}>
            Apps, websites and software, built by the person you talk to.
          </h1>
          <p className={styles.lead}>
            {business.name} is a one-person software studio in {business.region}.
            Tell me what your business needs. I&apos;ll plan it, build it and
            help keep it running.
          </p>
          <div className={styles.actions}>
            <a href={mailto} className="btn-primary">
              Email me about a project
            </a>
            <a href="#services" className="btn-secondary">
              See services
            </a>
          </div>
        </div>
      </section>

      <section id="services" className={styles.section}>
        <div className="container">
          <h2 className={styles.heading}>Services</h2>
          <dl className={styles.serviceList}>
            {services.map((service) => (
              <div key={service.title} className={styles.serviceRow}>
                <dt>{service.title}</dt>
                <dd>{service.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="work" className={`${styles.section} ${styles.sectionAlt}`}>
        <div className="container">
          <h2 className={styles.heading}>Types of work</h2>
          <p className={styles.intro}>
            The kinds of systems I can help with. If yours isn&apos;t here, ask
            anyway.
          </p>
          <ul className={styles.workGrid}>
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
        <div className="container">
          <h2 className={styles.heading}>How it works</h2>
          <ol className={styles.steps}>
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={`container ${styles.contact}`}>
          <div>
            <h2 className={styles.heading}>Have something to build?</h2>
            <p className={styles.intro}>
              Email me what you need and when you need it.
            </p>
            <a href={mailto} className={styles.email}>
              {business.email}
            </a>
          </div>
          <div className={styles.founder}>
            <h3>Who you&apos;ll work with</h3>
            <p>
              {business.name} was founded by {business.proprietor}, a full-stack
              developer. There&apos;s no account manager in between: the person
              who answers your email writes the code.
            </p>
            <a href={cvUrl}>See {business.proprietor}&apos;s portfolio</a>
          </div>
        </div>
      </section>
    </>
  );
}
