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
          className="text-4xl md:text-5xl font-semibold tracking-tight mb-16"
          style={{ color: "var(--fg)" }}
        >
          Where I&apos;ve worked
        </motion.h2>

        <div className="space-y-0">
          {experiences.map((exp, index) => (
            <TimelineItem
              key={exp.id}
              experience={exp}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>

        {/* Education */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-20 pt-12 border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <h3
            className="font-mono text-xs tracking-widest uppercase mb-8"
            style={{ color: "var(--fg-muted)" }}
          >
            Education
          </h3>
          {education.map((edu) => (
            <motion.div
              key={edu.id}
              variants={fadeUp}
              className="grid md:grid-cols-[200px_1fr] gap-6 md:gap-16"
            >
              <p
                className="font-mono text-sm md:text-right"
                style={{ color: "var(--fg-muted)" }}
              >
                {edu.period}
              </p>
              <div>
                <p
                  className="text-base font-medium mb-1"
                  style={{ color: "var(--fg)" }}
                >
                  {edu.degree}
                </p>
                <p
                  className="text-sm"
                  style={{ color: "var(--fg-secondary)" }}
                >
                  {edu.institution}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
