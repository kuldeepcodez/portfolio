"use client";

import { MotionConfig } from "framer-motion";

// Turns off movement for visitors whose device asks for reduced motion.
export function MotionPreferences({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
