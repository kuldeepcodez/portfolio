"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp, fadeIn } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { articles, personal } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="section" aria-label="Contact">
      <div className="container">
        <SectionLabel index={articles.length > 0 ? "06" : "05"} label="Contact" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="bento-card"
          style={{
            padding: "3.5rem 3rem",
            maxWidth: "900px",
            marginInline: "auto",
          }}
        >
          {/* Large heading */}
          <motion.h2
            variants={fadeUp}
            style={{
              fontSize: "clamp(2.25rem, 6vw, 4.25rem)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
              color: "var(--fg)",
              marginBottom: "2rem",
            }}
          >
            {personal.contactHeading.line1}
            <br />
            {personal.contactHeading.line2}{" "}
            <span
              style={{
                color: "var(--accent)",
              }}
            >
              {personal.contactHeading.italic}
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            style={{
              fontSize: "1.05rem",
              lineHeight: 1.7,
              color: "var(--fg-secondary)",
              maxWidth: "52ch",
              marginBottom: "3rem",
            }}
          >
            I&apos;m open to interesting projects, collaborations, and conversations.
            If you have something worth building, I&apos;d love to hear about it.
          </motion.p>

          {/* Email CTA */}
          <motion.div variants={fadeUp} style={{ marginBottom: "3.5rem" }}>
            <a
              href={`mailto:${personal.email}`}
              aria-label={`Send email to ${personal.email}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "1rem",
              }}
              className="email-cta-link"
            >
              <span
                style={{
                  fontSize: "clamp(1.1rem, 2.5vw, 1.6rem)",
                  fontWeight: 700,
                  color: "var(--accent)",
                  letterSpacing: "-0.01em",
                  borderBottom: "2px solid var(--accent)",
                  paddingBottom: "0.25rem",
                }}
              >
                {personal.email}
              </span>
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            variants={fadeIn}
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "2rem",
              paddingTop: "2rem",
              borderTop: "1px solid var(--border)",
            }}
          >
            {personal.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  color: "var(--fg-secondary)",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "var(--fg)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "var(--fg-secondary)")
                }
              >
                {social.label}
                <span
                  style={{
                    fontFamily: "var(--font-inter), monospace",
                    fontSize: "0.75rem",
                    color: "var(--fg-muted)",
                  }}
                  aria-hidden="true"
                >
                  ↗
                </span>
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
