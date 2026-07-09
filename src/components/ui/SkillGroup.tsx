"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/motion";

interface SkillGroupProps {
  category: string;
  skills: string[];
}

export function SkillGroup({ category, skills }: SkillGroupProps) {
  return (
    <div>
      <span className="skill-category-label">{category}</span>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}
      >
        {skills.map((skill) => (
          <motion.span key={skill} variants={fadeUp} className="skill-tag">
            {skill}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
