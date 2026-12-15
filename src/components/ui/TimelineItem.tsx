"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import type { Experience } from "@/lib/data";

interface TimelineItemProps {
  experience: Experience;
  isLast: boolean;
}

export function TimelineItem({ experience, isLast }: TimelineItemProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      style={{
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: "1.5rem",
        paddingBottom: isLast ? 0 : "3.5rem",
        marginBottom: isLast ? 0 : "3.5rem",
        borderBottom: isLast ? "none" : "1px solid var(--border)",
      }}
      className="timeline-grid"
    >
      {/* Left: Period + Type */}
      <div className="timeline-meta">
        <p
          style={{
            fontFamily: "var(--font-inter), monospace",
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "var(--fg)",
            letterSpacing: "0.01em",
          }}
        >
          {experience.period}
        </p>
        <span className="exp-type-badge">{experience.type}</span>
      </div>

      {/* Right: Content */}
      <div className="timeline-content">
        <h3
          style={{
            fontSize: "1.25rem",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "var(--fg)",
            marginBottom: "0.25rem",
          }}
        >
          {experience.role}
        </h3>
        <p
          style={{
            fontSize: "0.9375rem",
            fontWeight: 600,
            color: "var(--accent)",
            marginBottom: "1rem",
          }}
        >
          {experience.company}
        </p>
        <p
          style={{
            fontSize: "0.9375rem",
            lineHeight: 1.8,
            color: "var(--fg-secondary)",
            maxWidth: "60ch",
          }}
        >
          {experience.description}
        </p>
      </div>
    </motion.div>
  );
}
