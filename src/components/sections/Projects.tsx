"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="work" className="section" aria-label="Selected projects">
      <div className="container">
        <SectionLabel index="02" label="Selected Work" />

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-semibold tracking-tight mb-16"
          style={{ color: "var(--fg)" }}
        >
          Things I&apos;ve built
        </motion.h2>

        <div>
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
