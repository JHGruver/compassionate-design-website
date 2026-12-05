"use client";

import { ReactNode, useRef } from "react";
import { motion, useInView, useReducedMotion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { revealVariants, reducedVariants } from "@/lib/motion";

type AnimationType = keyof typeof revealVariants;

interface AnimatedContainerProps {
  children: ReactNode;
  animation?: AnimationType;
  customVariants?: Variants;
  className?: string;
  delay?: number;
  once?: boolean;
  amount?: number;
}

export function AnimatedContainer({
  children,
  animation = "fadeInUp",
  customVariants,
  className,
  delay = 0,
  once = true,
  amount = 0.15,
}: AnimatedContainerProps) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  // A small negative bottom margin makes reveals fire as content enters the
  // viewport on phones too, instead of waiting for tall blocks to be 30% visible.
  const isInView = useInView(ref, { once, amount, margin: "0px 0px -8% 0px" });

  const variants = reduce ? reducedVariants : customVariants || revealVariants[animation];

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      custom={delay}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export default AnimatedContainer;
