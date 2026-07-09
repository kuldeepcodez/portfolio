"use client";

import { motion } from "framer-motion";
import { fadeIn } from "@/lib/motion";

interface SectionLabelProps {
  index: string;
  label: string;
  className?: string;
}

export function SectionLabel({ index, label, className = "" }: SectionLabelProps) {
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={`eyebrow ${className}`}
    >
      <span className="eyebrow-index" aria-hidden="true">{index}</span>
      <span className="eyebrow-line" aria-hidden="true" />
      <span className="eyebrow-label">{label}</span>
    </motion.div>
  );
}
