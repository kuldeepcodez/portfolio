"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { experiences, education } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="section" aria-label="Work experience">
      <div className="container">
        <SectionLabel index="03" label="Experience" />

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 850,
            letterSpacing: "-0.04em",
            color: "var(--fg)",
            marginBottom: "3.5rem",
          }}
        >
          My Journey
        </motion.h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "1.5rem",
          }}
          className="experience-bento-grid"
        >
          {/* Experience Bento Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bento-card"
            style={{
              padding: "2.5rem",
            }}
          >
            <h3
              style={{
                fontSize: "1.25rem",
                fontWeight: 800,
                color: "var(--fg)",
                marginBottom: "2.5rem",
                borderBottom: "1px solid var(--border)",
                paddingBottom: "0.75rem",
              }}
            >
              Professional Experience
            </h3>
            <div className="space-y-0">
              {experiences.map((exp, index) => (
                <TimelineItem
                  key={exp.id}
                  experience={exp}
                  isLast={index === experiences.length - 1}
                />
              ))}
            </div>
          </motion.div>

          {/* Education Bento Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bento-card"
            style={{
              padding: "2.5rem",
              background: "var(--bg-alt)",
            }}
          >
            <h3
              style={{
                fontSize: "1.25rem",
                fontWeight: 800,
                color: "var(--fg)",
                marginBottom: "2.5rem",
                borderBottom: "1px solid var(--border)",
                paddingBottom: "0.75rem",
              }}
            >
              Education & Credentials
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
              {education.map((edu) => (
                <div
                  key={edu.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr",
                    gap: "1rem",
                  }}
                  className="education-item-grid"
                >
                  <p
                    style={{
                      fontFamily: "var(--font-inter), monospace",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      color: "var(--accent)",
                    }}
                  >
                    {edu.period}
                  </p>
                  <div>
                    <h4
                      style={{
                        fontSize: "1.1rem",
                        fontWeight: 800,
                        color: "var(--fg)",
                        marginBottom: "0.4rem",
                      }}
                    >
                      {edu.degree}
                    </h4>
                    <p
                      style={{
                        fontSize: "0.9rem",
                        color: "var(--fg-secondary)",
                        fontWeight: 500,
                      }}
                    >
                      {edu.institution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
