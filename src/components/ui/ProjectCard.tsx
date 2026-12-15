"use client";

import { motion } from "framer-motion";
import type { Project } from "@/lib/data";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="bento-card"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        padding: "2.25rem",
      }}
    >
      <div>
        {/* Header Metadata */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1.5rem",
            flexWrap: "wrap",
            gap: "0.5rem",
          }}
        >
          <span className="tech-tag" style={{ color: "var(--accent)" }}>
            {project.role}
          </span>
          <span
            style={{
              fontSize: "0.75rem",
              fontFamily: "monospace",
              color: "var(--fg-muted)",
              fontWeight: 600,
            }}
          >
            {project.year}
          </span>
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: "1.5rem",
            fontWeight: 800,
            color: "var(--fg)",
            marginBottom: "0.5rem",
            letterSpacing: "-0.03em",
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            fontSize: "0.9rem",
            color: "var(--fg-secondary)",
            marginBottom: "1.75rem",
            lineHeight: 1.45,
          }}
        >
          {project.subtitle}
        </p>

        {/* Structured content details */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
            borderTop: "1px solid var(--border)",
            paddingTop: "1.5rem",
            marginBottom: "2rem",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "0.65rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--fg)",
                display: "block",
                marginBottom: "0.25rem",
              }}
            >
              Challenge
            </span>
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--fg-secondary)",
                lineHeight: 1.6,
              }}
            >
              {project.challenge}
            </p>
          </div>
          <div>
            <span
              style={{
                fontSize: "0.65rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--fg)",
                display: "block",
                marginBottom: "0.25rem",
              }}
            >
              Solution
            </span>
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--fg-secondary)",
                lineHeight: 1.6,
              }}
            >
              {project.solution}
            </p>
          </div>
          <div>
            <span
              style={{
                fontSize: "0.65rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--accent)",
                display: "block",
                marginBottom: "0.25rem",
              }}
            >
              Outcome
            </span>
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--fg-secondary)",
                lineHeight: 1.6,
              }}
            >
              {project.outcome}
            </p>
          </div>
        </div>
      </div>

      <div>
        {/* Tech tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.5rem" }}>
          {project.tech.map((t) => (
            <span key={t} className="tech-tag" style={{ fontSize: "0.6875rem" }}>
              {t}
            </span>
          ))}
        </div>

        {/* Project links */}
        {project.links.length > 0 && (
          <div style={{ display: "flex", gap: "1rem", borderTop: "1px solid var(--border)", paddingTop: "1.25rem" }}>
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  color: "var(--accent)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.25rem",
                }}
              >
                {link.label}
                <span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}
