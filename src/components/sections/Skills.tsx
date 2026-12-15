"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { skills } from "@/lib/data";
import { SkillGroup } from "@/components/ui/SkillGroup";

export function Skills() {
  return (
    <section
      id="skills"
      className="section"
      style={{ background: "var(--bg-alt)" }}
      aria-label="Skills"
    >
      <div className="container">
        <SectionLabel index="04" label="Skills" />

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
          What I work with
        </motion.h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {Object.entries(skills).map(([category, items]) => (
            <motion.div key={category} variants={fadeUp} className="bento-card">
              <SkillGroup category={category} skills={items} />
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{
            marginTop: "3.5rem",
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.05em",
            color: "var(--fg-muted)",
            fontStyle: "italic",
          }}
        >
          No progress bars. No star ratings. Confidence through work, not decoration.
        </motion.p>
      </div>
    </section>
  );
}
