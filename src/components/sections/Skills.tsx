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
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: "var(--fg)",
            marginBottom: "4rem",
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
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "3rem",
          }}
        >
          {Object.entries(skills).map(([category, items]) => (
            <motion.div key={category} variants={fadeUp}>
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
            fontFamily: "var(--font-inter), monospace",
            fontSize: "0.75rem",
            fontWeight: 500,
            letterSpacing: "0.06em",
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
