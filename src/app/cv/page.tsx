import Image from "next/image";
import { Mark } from "@/components/brand/Mark";
import { ViewsCounter } from "@/components/ui/ViewsCounter";
import styles from "@/components/cv/cv.module.css";
import portrait from "@/assets/kuldeep.jpg";
import {
  articles,
  certifications,
  education,
  experiences,
  personal,
  projects,
  skills,
} from "@/lib/data";

const mailto = `mailto:${personal.email}`;

export default function Cv() {
  return (
    <>
      <div className={styles.top}>
        <header className={`container ${styles.header}`}>
          <a href="#top" aria-label="Back to top">
            <Mark className={styles.mark} />
          </a>
          <nav className={styles.nav} aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <section id="top" className={`container ${styles.hero}`}>
          <div>
            <h1 className={styles.name}>{personal.name}</h1>
            <p className={styles.role}>
              {personal.role} in {personal.location.split(",")[0]},{" "}
              {personal.experience.replace(" ", "\u00a0")} of experience
            </p>
            <p className={styles.summary}>{personal.summary}</p>
            {personal.availableForWork && <p>Available for new work</p>}
            <div className={styles.links}>
              <a href={mailto} className="button">Email me</a>
              {personal.socials.map((social) => (
                <a key={social.label} href={social.url}>{social.label}</a>
              ))}
            </div>
          </div>
          <Image
            src={portrait}
            alt={`Portrait of ${personal.name}`}
            className={styles.portrait}
            sizes="(min-width: 800px) 316px, 180px"
            priority
          />
        </section>
      </div>

      <main id="main-content">
        <section className={`container ${styles.about}`} aria-label="About me">
          {personal.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section id="work" className={`container ${styles.section}`}>
          <h2>Work</h2>
          <div className={styles.projects}>
            {projects.map((project, index) => (
              <article key={project.id} className={styles.project}>
                <div>
                  <h3>{project.title}</h3>
                  <p className={styles.meta}>
                    {project.role}
                    <br />
                    {project.year}
                  </p>
                </div>
                <div>
                  <p className={styles.subtitle}>{project.subtitle}</p>
                  <p className={styles.outcome}>{project.outcome}</p>
                  <details open={index === 0}>
                    <summary>How I did it</summary>
                    <p>{project.challenge}</p>
                    <p>{project.solution}</p>
                  </details>
                  <p className={styles.meta}>Built with {project.tech.join(", ")}</p>
                  {project.links.map((link) => (
                    <a key={link.url} href={link.url} className={styles.link}>
                      {link.label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className={styles.band}>
          <div className={`container ${styles.split}`}>
            <h2>Experience</h2>
            <div className={styles.jobs}>
              {experiences.map((job) => (
                <article key={job.id}>
                  <h3>
                    {job.role}, {job.company}
                  </h3>
                  <p className={styles.period}>
                    {job.period}
                    {job.type !== "Internship" && `, ${job.type.toLowerCase()}`}
                  </p>
                  <p>{job.description}</p>
                </article>
              ))}
              {education.map((item) => (
                <article key={item.id}>
                  <h3>{item.degree}</h3>
                  <p className={styles.period}>{item.period}</p>
                  <p>{item.institution}</p>
                </article>
              ))}
              {certifications.length > 0 && (
                <article>
                  <h3>Certificates</h3>
                  <p>{certifications.join(", ")}</p>
                </article>
              )}
            </div>
          </div>
        </section>

        <section id="skills" className={`container ${styles.section}`}>
          <h2>Skills</h2>
          <dl className={styles.skills}>
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        {articles.length > 0 && (
          <section id="writing" className={`container ${styles.section}`}>
            <h2>Writing</h2>
            <div className={styles.projects}>
              {articles.map((article) => (
                <article key={article.id} className={styles.project}>
                  <div>
                    <h3>
                      {article.link ? (
                        <a href={article.link}>{article.title}</a>
                      ) : (
                        article.title
                      )}
                    </h3>
                    <p className={styles.meta}>
                      {article.date}, {article.readTime} read
                    </p>
                  </div>
                  <p>{article.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section id="contact" className={styles.contact}>
          <div className="container">
            <h2>Get in touch</h2>
            <p>
              I&apos;m happy to talk about projects and collaborations. Email
              reaches me fastest.
            </p>
            <a href={mailto} className={styles.email}>{personal.email}</a>
          </div>
        </section>
      </main>

      <footer className={`container ${styles.footer}`}>
        <p>
          © {new Date().getFullYear()} {personal.name}
        </p>
        <ViewsCounter />
      </footer>
    </>
  );
}
