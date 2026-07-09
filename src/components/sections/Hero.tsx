"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp, fadeIn } from "@/lib/motion";
import { personal } from "@/lib/data";

export function Hero() {
  return (
    <section
      className="section"
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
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
          style={{ maxWidth: "900px" }}
        >
          {/* Role + availability */}
          <motion.div
            variants={fadeIn}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.25rem",
              marginBottom: "2.5rem",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-inter), monospace",
                fontSize: "0.6875rem",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "var(--fg-muted)",
              }}
            >
              {personal.role}
            </span>
            <span
              style={{ width: "1px", height: "1rem", background: "var(--border-strong)" }}
              aria-hidden="true"
            />
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontFamily: "var(--font-inter), monospace",
                fontSize: "0.6875rem",
                fontWeight: 600,
                color: "var(--fg-muted)",
              }}
            >
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: personal.availableForWork ? "#4ade80" : "var(--fg-muted)",
                  flexShrink: 0,
                }}
                aria-hidden="true"
              />
              {personal.availableForWork ? "Open to opportunities" : "Currently employed"}
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(3.5rem, 11vw, 9.5rem)",
              fontWeight: 400,
              letterSpacing: "-0.035em",
              lineHeight: 0.92,
              color: "var(--fg)",
              marginBottom: "2.5rem",
            }}
          >
            {personal.name}
          </motion.h1>

          {/* Tagline */}
          <motion.div
            variants={fadeUp}
            style={{ display: "flex", alignItems: "flex-start", gap: "1.5rem", marginBottom: "3rem" }}
          >
            <div
              style={{ width: "3rem", height: "2px", background: "var(--accent)", flexShrink: 0, marginTop: "0.7rem" }}
              aria-hidden="true"
            />
            <p
              style={{
                fontSize: "clamp(1rem, 2vw, 1.25rem)",
                lineHeight: 1.6,
                color: "var(--fg-secondary)",
                maxWidth: "44ch",
                fontWeight: 400,
              }}
            >
              {personal.tagline}
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}
          >
            <a href="#work" className="btn-primary">
              View selected work <span aria-hidden="true">→</span>
            </a>
            <a href="#contact" className="btn-secondary">
              Get in touch
            </a>
          </motion.div>
        </motion.div>

        {/* Decorative lines — bottom right */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.4, delay: 1, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            position: "absolute",
            bottom: "4rem",
            right: "clamp(2rem, 5vw, 5rem)",
            transformOrigin: "right",
          }}
          aria-hidden="true"
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.5rem" }}>
            <div style={{ width: "8rem", height: "1px", background: "var(--border-strong)" }} />
            <div style={{ width: "5rem", height: "1px", background: "var(--accent)", opacity: 0.5 }} />
            <div style={{ width: "3rem", height: "1px", background: "var(--border)" }} />
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          style={{
            position: "absolute",
            bottom: "2rem",
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
          aria-hidden="true"
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem" }}>
            <span
              style={{
                fontFamily: "var(--font-inter), monospace",
                fontSize: "0.625rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--fg-muted)",
              }}
            >
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              style={{ width: "1px", height: "1.5rem", background: "var(--border-strong)" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
