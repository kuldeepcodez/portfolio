"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp, fadeIn } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { personal, certifications } from "@/lib/data";

export function About() {
  const linkedinUrl = personal.socials.find(
    (s) => s.label.toLowerCase() === "linkedin"
  )?.url || "#";

  return (
    <section id="about" className="section" aria-label="About me">
      <div className="container">
        <SectionLabel index="01" label="About" />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "4rem",
          }}
          className="about-grid"
        >
          {/* Bio */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.h2
              variants={fadeUp}
              style={{
                fontSize: "clamp(2rem, 5vw, 3.75rem)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: "var(--fg)",
                marginBottom: "2.5rem",
              }}
            >
              {personal.aboutHeading.line1}
              <br />
              {personal.aboutHeading.line2}{" "}
              <em
                style={{
                  fontFamily: "var(--font-serif)",
                  fontStyle: "italic",
                  fontWeight: 400,
                  color: "var(--accent)",
                }}
              >
                {personal.aboutHeading.italic}
              </em>
            </motion.h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {personal.bio.map((paragraph, i) => (
                <motion.p
                  key={i}
                  variants={fadeUp}
                  style={{
                    fontSize: "1rem",
                    lineHeight: 1.85,
                    color: "var(--fg-secondary)",
                    maxWidth: "60ch",
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {linkedinUrl !== "#" && (
              <motion.div variants={fadeUp} style={{ marginTop: "2.5rem" }}>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontSize: "0.9375rem",
                    fontWeight: 600,
                    color: "var(--accent)",
                    transition: "opacity 0.2s ease",
                  }}
                >
                  View LinkedIn profile
                  <span aria-hidden="true">→</span>
                </a>
              </motion.div>
            )}
          </motion.div>

          {/* Stats + Certs sidebar */}
          <motion.aside
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-20px" }}
            aria-label="Quick stats"
          >
            {/* Stats */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                borderTop: "1px solid var(--border)",
                borderLeft: "1px solid var(--border)",
                marginBottom: "2.5rem",
              }}
              className="stats-grid"
            >
              {personal.stats.map((stat, i) => (
                <motion.div
                  key={i}
                  variants={fadeIn}
                  style={{
                    padding: "1.75rem 1.5rem",
                    borderRight: "1px solid var(--border)",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Location + Certifications */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "2rem",
              }}
              className="about-meta-grid"
            >
              <motion.div variants={fadeIn}>
                <p
                  style={{
                    fontFamily: "var(--font-inter), monospace",
                    fontSize: "0.6875rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "var(--fg-muted)",
                    marginBottom: "0.6rem",
                  }}
                >
                  Location
                </p>
                <p style={{ fontSize: "0.9375rem", color: "var(--fg-secondary)" }}>
                  {personal.location}
                </p>
              </motion.div>

              {certifications.length > 0 && (
                <motion.div variants={fadeIn}>
                  <p
                    style={{
                      fontFamily: "var(--font-inter), monospace",
                      fontSize: "0.6875rem",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--fg-muted)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    Certifications
                  </p>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    {certifications.map((cert) => (
                      <li
                        key={cert}
                        style={{
                          fontSize: "0.875rem",
                          color: "var(--fg-secondary)",
                          paddingLeft: "0.75rem",
                          borderLeft: "2px solid var(--border-strong)",
                        }}
                      >
                        {cert}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
