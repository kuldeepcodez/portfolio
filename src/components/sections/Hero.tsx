"use client";

import Image from "next/image";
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
        flexDirection: "column",
        justifyContent: "center",
        paddingTop: "5rem",
        paddingBottom: "5rem",
        position: "relative",
        overflow: "hidden",
      }}
      aria-label="Introduction"
    >
      {/* Background glow orbs */}
      <div className="glow-orb glow-orb-1" />
      <div className="glow-orb glow-orb-2" />

      <div className="container" style={{ position: "relative", zIndex: 10, flex: 1, display: "flex", alignItems: "center" }}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          style={{ width: "100%" }}
        >
          {/* Two Column Split */}
          <div className="hero-split-grid" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "3rem", alignItems: "center" }}>

            {/* ── Left Column ── */}
            <motion.div variants={fadeUp} style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>

              {/* Category pill — replaces "Hi, I'm" */}
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "var(--fg-muted)",
                padding: "0.35rem 0.85rem",
                borderRadius: "100px",
                fontSize: "0.72rem",
                fontFamily: "monospace",
                letterSpacing: "0.1em",
                marginBottom: "1.75rem",
              }}>
                <span style={{ color: "var(--accent)" }}>▸</span> PORTFOLIO
              </div>

              {/* Name */}
              <h1
                style={{
                  fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                  fontWeight: 900,
                  letterSpacing: "-0.04em",
                  lineHeight: 1.05,
                  marginBottom: "0.5rem",
                  // Inline, because the h1 colour in globals.css beats Tailwind's text-transparent.
                  color: "transparent",
                  // Keeps the tail of the "p" inside the gradient.
                  paddingBottom: "0.1em",
                }}
                className="bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent"
              >
                {personal.name}
              </h1>

              {/* Role */}
              <h2 style={{
                fontSize: "clamp(1.4rem, 3.5vw, 2rem)",
                fontWeight: 800,
                color: "var(--fg)",
                letterSpacing: "-0.02em",
                marginBottom: "0.4rem",
              }}>
                {personal.role}
              </h2>

              {/* Experience sub-label */}
              <p style={{
                fontSize: "0.8rem",
                fontWeight: 600,
                color: "var(--accent)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: "2rem",
              }}>
                {personal.experience}
              </p>

              {/* Tagline */}
              <p style={{
                fontSize: "1.15rem",
                lineHeight: 1.75,
                color: "var(--fg-secondary)",
                maxWidth: "50ch",
                marginBottom: "3rem",
              }}>
                {personal.tagline}
              </p>

              {/* Action Buttons */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginBottom: "3rem" }}>
                <a href={`mailto:${personal.email}`} className="btn-primary">
                  Say Hey
                  <svg style={{ width: "1rem", height: "1rem" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </a>
                <a href="#work" className="btn-secondary">
                  View projects
                  <svg style={{ width: "1rem", height: "1rem" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>

              {/* Social icons */}
              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                {personal.socials.map((social, i) => (
                  <a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: "var(--fg-muted)", transition: "color 0.2s ease" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--fg)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--fg-muted)")}
                    aria-label={social.label}
                  >
                    {social.label === "GitHub" ? (
                      <svg style={{ width: "1.5rem", height: "1.5rem" }} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                      </svg>
                    ) : social.label === "LinkedIn" ? (
                      <svg style={{ width: "1.5rem", height: "1.5rem" }} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                      </svg>
                    ) : null}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* ── Right Column: Avatar ── */}
            <motion.div variants={fadeUp} style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative" }}>
              {/* Outer pulse glow */}
              <div style={{
                position: "absolute",
                width: "min(440px, 90vw)",
                height: "min(440px, 90vw)",
                borderRadius: "50%",
                background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
                opacity: 0.12,
                filter: "blur(24px)",
                zIndex: 0,
              }} className="animate-pulse" />

              {/* Circular frame */}
              <div style={{
                position: "relative",
                width: "min(420px, 88vw)",
                height: "min(420px, 88vw)",
                borderRadius: "50%",
                overflow: "hidden",
                border: "4px solid rgba(255,255,255,0.05)",
                boxShadow: "0 24px 60px rgba(0,0,0,0.7), 0 0 40px rgba(249,115,22,0.12)",
                zIndex: 1,
                background: "var(--bg-alt)",
              }}>
                <Image
                  src="/developer_avatar.jpeg"
                  alt={`${personal.name}, ${personal.role.toLowerCase()}, working at a laptop`}
                  width={592}
                  height={592}
                  sizes="(max-width: 477px) 88vw, 420px"
                  loading="eager"
                  fetchPriority="high"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll down indicator */}
      <div style={{
        position: "absolute",
        bottom: "2rem",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.4rem",
        color: "var(--fg-muted)",
        fontSize: "0.7rem",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        zIndex: 10,
      }}>
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg style={{ width: "1.1rem", height: "1.1rem" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </div>

    </section>
  );
}
