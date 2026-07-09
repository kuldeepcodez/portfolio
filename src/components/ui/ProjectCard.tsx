"use client";

import { motion } from "framer-motion";
import type { Project } from "@/lib/data";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      style={{
        borderTop: "1px solid var(--border)",
        paddingTop: "4rem",
        paddingBottom: "4rem",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "3rem",
        }}
        className="project-grid"
      >
        {/* ── Visual Side ── */}
        <div
          style={{ order: isEven ? 2 : 1 }}
          className="project-visual-col"
        >
          <div className="project-card-visual">
            {/* Structured abstract pattern — unique per project */}
            <svg
              width="220"
              height="160"
              viewBox="0 0 220 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              style={{ opacity: 0.35 }}
            >
              {index % 3 === 0 && (
                <>
                  <rect x="20" y="20" width="80" height="80" stroke="var(--border-strong)" strokeWidth="1.5" />
                  <rect x="60" y="60" width="80" height="80" stroke="var(--accent)" strokeWidth="1.5" />
                  <line x1="20" y1="20" x2="140" y2="140" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="4 4" />
                </>
              )}
              {index % 3 === 1 && (
                <>
                  <circle cx="80" cy="80" r="60" stroke="var(--border-strong)" strokeWidth="1.5" />
                  <circle cx="80" cy="80" r="32" stroke="var(--accent)" strokeWidth="1.5" />
                  <circle cx="80" cy="80" r="8" fill="var(--accent)" opacity="0.4" />
                  <line x1="20" y1="80" x2="140" y2="80" stroke="var(--border-strong)" strokeWidth="1" />
                  <line x1="80" y1="20" x2="80" y2="140" stroke="var(--border-strong)" strokeWidth="1" />
                </>
              )}
              {index % 3 === 2 && (
                <>
                  <polygon points="110,15 195,145 25,145" stroke="var(--border-strong)" strokeWidth="1.5" fill="none" />
                  <polygon points="110,55 165,135 55,135" stroke="var(--accent)" strokeWidth="1.5" fill="none" opacity="0.7" />
                  <circle cx="110" cy="80" r="10" stroke="var(--border-strong)" strokeWidth="1.5" fill="none" />
                </>
              )}
            </svg>
            <span className="project-card-number">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* ── Text Side ── */}
        <div
          style={{ order: isEven ? 1 : 2, display: "flex", flexDirection: "column", gap: "2rem" }}
          className="project-text-col"
        >
          {/* Header */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem", flexWrap: "wrap" }}>
              <span
                style={{
                  fontFamily: "var(--font-inter), monospace",
                  fontSize: "0.6875rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--fg-muted)",
                  backgroundColor: "var(--bg-alt)",
                  padding: "0.25rem 0.6rem",
                  borderRadius: "100px",
                  border: "1px solid var(--border)",
                }}
              >
                {project.year}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-inter), monospace",
                  fontSize: "0.6875rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                }}
              >
                {project.role}
              </span>
            </div>

            <h3
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                fontWeight: 700,
                letterSpacing: "-0.025em",
                color: "var(--fg)",
                lineHeight: 1.1,
                marginBottom: "0.5rem",
              }}
            >
              {project.title}
            </h3>
            <p style={{ fontSize: "0.9375rem", color: "var(--fg-secondary)", lineHeight: 1.5 }}>
              {project.subtitle}
            </p>
          </div>

          {/* Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {[
              { label: "Challenge", text: project.challenge },
              { label: "Approach", text: project.solution },
              { label: "Outcome", text: project.outcome },
            ].map(({ label, text }) => (
              <div key={label}>
                <p
                  style={{
                    fontFamily: "var(--font-inter), monospace",
                    fontSize: "0.6875rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                    marginBottom: "0.4rem",
                  }}
                >
                  {label}
                </p>
                <p style={{ fontSize: "0.875rem", lineHeight: 1.75, color: "var(--fg-secondary)", maxWidth: "56ch" }}>
                  {text}
                </p>
              </div>
            ))}
          </div>

          {/* Tech Tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {project.tech.map((t) => (
              <span key={t} className="tech-tag">{t}</span>
            ))}
          </div>

          {/* Links */}
          {project.links.length > 0 && (
            <div style={{ display: "flex", gap: "1.5rem" }}>
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "var(--accent)",
                    transition: "opacity 0.2s ease",
                  }}
                >
                  {link.label}
                  <span aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
