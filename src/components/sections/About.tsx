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
            gap: "1.5rem",
          }}
          className="about-grid"
        >
          {/* Main Bio Bento Card */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="bento-card"
            style={{
              padding: "3rem 2.5rem",
            }}
          >
            <motion.h2
              variants={fadeUp}
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 850,
                letterSpacing: "-0.04em",
                lineHeight: 1.1,
                color: "var(--fg)",
                marginBottom: "2.5rem",
              }}
            >
              {personal.aboutHeading.line1}
              <br />
              {personal.aboutHeading.line2}{" "}
              <span
                style={{
                  color: "var(--accent)",
                }}
              >
                {personal.aboutHeading.italic}
              </span>
            </motion.h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {personal.bio.map((paragraph, i) => (
                <motion.p
                  key={i}
                  variants={fadeUp}
                  style={{
                    fontSize: "1rem",
                    lineHeight: 1.75,
                    color: "var(--fg-secondary)",
                    maxWidth: "65ch",
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {linkedinUrl !== "#" && (
              <motion.div variants={fadeUp} style={{ marginTop: "3rem" }}>
                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  View LinkedIn profile <span aria-hidden="true">→</span>
                </a>
              </motion.div>
            )}
          </motion.div>

          {/* Details & Info Sidebar */}
          <motion.aside
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-20px" }}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gridTemplateRows: "auto 1fr",
              gap: "1.5rem",
            }}
            className="about-sidebar-grid"
          >
            {/* Stats Card */}
            <div
              className="bento-card"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "1rem",
                textAlign: "center",
              }}
            >
              {personal.stats.map((stat, i) => (
                <motion.div key={i} variants={fadeIn}>
                  <span className="stat-value" style={{ color: "var(--accent)" }}>
                    {stat.value}
                  </span>
                  <span className="stat-label">{stat.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Meta Info (Location & Credentials) */}
            <div
              className="bento-card"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "2rem",
                background: "var(--bg-alt)",
              }}
            >
              <motion.div variants={fadeIn}>
                <p
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    color: "var(--fg)",
                    borderBottom: "1px solid var(--border-strong)",
                    paddingBottom: "0.5rem",
                    marginBottom: "0.75rem",
                  }}
                >
                  Location
                </p>
                <p style={{ fontSize: "0.95rem", color: "var(--fg-secondary)", fontWeight: 500 }}>
                  {personal.location}
                </p>
              </motion.div>

              {certifications.length > 0 && (
                <motion.div variants={fadeIn}>
                  <p
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      color: "var(--fg)",
                      borderBottom: "1px solid var(--border-strong)",
                      paddingBottom: "0.5rem",
                      marginBottom: "0.75rem",
                    }}
                  >
                    Certifications
                  </p>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {certifications.map((cert) => (
                      <li
                        key={cert}
                        style={{
                          fontSize: "0.85rem",
                          color: "var(--fg-secondary)",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                        }}
                      >
                        <span
                          style={{
                            width: "4px",
                            height: "4px",
                            borderRadius: "50%",
                            background: "var(--accent)",
                          }}
                        />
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
