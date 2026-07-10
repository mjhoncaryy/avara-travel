import type { Variants } from "framer-motion";

export const atmosphericEase: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const quickEase: [number, number, number, number] = [0.4, 0, 0.2, 1];

export const fadeBlurUp: Variants = {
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
      ease: atmosphericEase,
    },
  },
};

export const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

export const modalMotion = {
  initial: { opacity: 0, scale: 0.96, filter: "blur(10px)" },
  animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, scale: 0.98, filter: "blur(8px)" },
  transition: { duration: 0.32, ease: atmosphericEase },
};
