"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp, fadeIn } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { personal } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="section" aria-label="Contact">
      <div className="container">
        <SectionLabel index="05" label="Contact" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          style={{ maxWidth: "800px" }}
        >
          {/* Large heading */}
          <motion.h2
            variants={fadeUp}
            style={{
              fontSize: "clamp(2.5rem, 8vw, 6rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "var(--fg)",
              marginBottom: "2rem",
            }}
          >
            {personal.contactHeading.line1}
            <br />
            {personal.contactHeading.line2}{" "}
            <em
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontWeight: 400,
                color: "var(--accent)",
              }}
            >
              {personal.contactHeading.italic}
            </em>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            style={{
              fontSize: "1rem",
              lineHeight: 1.8,
              color: "var(--fg-secondary)",
              maxWidth: "50ch",
              marginBottom: "3.5rem",
            }}
          >
            I&apos;m open to interesting projects, collaborations, and conversations.
            If you have something worth building, I&apos;d love to hear about it.
          </motion.p>

          {/* Email CTA */}
          <motion.div variants={fadeUp} style={{ marginBottom: "4rem" }}>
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
                  fontSize: "clamp(1.125rem, 3vw, 1.75rem)",
                  fontWeight: 600,
                  color: "var(--fg)",
                  letterSpacing: "-0.01em",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "var(--fg)")
                }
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
              gap: "2.5rem",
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
                  fontSize: "0.9375rem",
                  fontWeight: 600,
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
