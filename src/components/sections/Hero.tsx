"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { personal } from "@/lib/data";

export function Hero() {
  return (
    <section
      className="section"
      style={{
        minHeight: "100dvh",
        display: "flex",
        alignItems: "center",
        paddingTop: "5rem",
        position: "relative",
      }}
      aria-label="Introduction"
    >
      <div className="container">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "1.5rem",
          }}
          className="hero-bento-grid"
        >
          {/* Main Info Card */}
          <motion.div
            variants={fadeUp}
            className="bento-card hero-main-card"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: "360px",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "2rem",
                  flexWrap: "wrap",
                }}
              >
                <span className="tech-badge-orange" style={{
                  background: "var(--accent-light)",
                  color: "var(--accent)",
                  padding: "0.25rem 0.6rem",
                  borderRadius: "6px",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  border: "1px solid rgba(249, 115, 22, 0.15)"
                }}>
                  {personal.role}
                </span>
                <span
                  style={{
                    width: "1px",
                    height: "1rem",
                    background: "var(--border-strong)",
                  }}
                />
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--fg-muted)",
                  }}
                >
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: personal.availableForWork ? "#10b981" : "var(--fg-muted)",
                      display: "inline-block",
                    }}
                  />
                  {personal.availableForWork ? "Available for contracts" : "Currently employed"}
                </span>
              </div>

              <h1
                style={{
                  fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                  fontWeight: 900,
                  letterSpacing: "-0.04em",
                  lineHeight: 1.05,
                  color: "var(--fg)",
                  marginBottom: "1.5rem",
                }}
              >
                {personal.name}
              </h1>

              <p
                style={{
                  fontSize: "1.1rem",
                  lineHeight: 1.65,
                  color: "var(--fg-secondary)",
                  maxWidth: "58ch",
                }}
              >
                {personal.tagline}
              </p>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginTop: "2.5rem" }}>
              <a href="#work" className="btn-primary">
                View projects <span aria-hidden="true">→</span>
              </a>
              <a href="#contact" className="btn-secondary">
                Get in touch
              </a>
            </div>
          </motion.div>

          {/* Quick Context Card */}
          <motion.div
            variants={fadeUp}
            className="bento-card hero-context-card"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              background: "var(--bg-alt)",
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: "var(--fg-muted)",
                  marginBottom: "1rem",
                }}
              >
                Active Role
              </h3>
              <p
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: "var(--fg)",
                  marginBottom: "1.5rem",
                  lineHeight: 1.4,
                }}
              >
                Software Developer at enAct eServices Pvt Ltd
              </p>

              <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1.5rem", marginTop: "1rem" }}>
                <h3
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "var(--fg-muted)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Location
                </h3>
                <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--fg-secondary)" }}>
                  {personal.location}
                </p>
              </div>
            </div>

            <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem", marginTop: "1.5rem" }}>
              <a
                href={`mailto:${personal.email}`}
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  color: "var(--accent)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.25rem",
                }}
              >
                {personal.email}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </motion.div>

          {/* Stats Bento Card (Unified Row) */}
          <motion.div
            variants={fadeUp}
            className="bento-card hero-stats-card"
            style={{
              display: "grid",
              gap: "1.5rem",
              textAlign: "center",
            }}
          >
            {personal.stats.map((stat, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <span className="stat-value" style={{ color: "var(--accent)" }}>
                  {stat.value}
                </span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
