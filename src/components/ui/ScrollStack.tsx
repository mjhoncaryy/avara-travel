"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

export function ScrollStack({
  children,
  className,
  intensity = 1,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [32 * intensity, 0, -26 * intensity]);
  const scale = useTransform(scrollYProgress, [0, 0.52, 1], [0.96, 1, 0.985]);
  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.86, 1], [0.55, 1, 1, 0.82]);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} className={cn(className)} style={{ y, scale, opacity }}>
      {children}
    </motion.div>
  );
}
