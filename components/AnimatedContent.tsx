"use client";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type AnimatedContentProps = {
  children: ReactNode;
  delay?: number;
  distance?: number;
  className?: string;
};

export default function AnimatedContent({
  children,
  delay = 0,
  distance = 18,
  className = "",
}: AnimatedContentProps) {
  const still = useReducedMotion();

  if (still) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
