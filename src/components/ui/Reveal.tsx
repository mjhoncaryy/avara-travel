"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ReactNode, useMemo } from "react";
import { atmosphericEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delay = 0,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const variants = useMemo<Variants>(
    () => ({
      hidden: {
        opacity: 0,
        y: 28,
        filter: "blur(12px)",
      },
      visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
          duration: 0.78,
          delay,
          ease: atmosphericEase,
        },
      },
    }),
    [delay],
  );

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.24 }}
    >
      {children}
    </motion.div>
  );
}
