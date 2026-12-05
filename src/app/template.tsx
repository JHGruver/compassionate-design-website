"use client";

import { motion, useReducedMotion } from "framer-motion";
import { pageVariants } from "@/lib/motion";

// A template re-mounts on every navigation, so each page eases in the same way.
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={pageVariants}
      initial={reduce ? false : "initial"}
      animate="enter"
    >
      {children}
    </motion.div>
  );
}
