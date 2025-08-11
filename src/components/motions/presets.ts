// components/motion/presets.ts
import { Variants } from "framer-motion";

export const easeOut: number[] = [0.22, 1, 0.36, 1];

export const containerStagger = (stagger = 0.08): Variants => ({
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: stagger,
      duration: 0.5,
      ease: [0.42, 0, 0.58, 1],
    },
  },
});

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.42, 0, 0.58, 1] },
  },
};

export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: [0.42, 0, 0.58, 1] },
  },
};
