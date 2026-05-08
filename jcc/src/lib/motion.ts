import type { Variants, Transition } from "framer-motion";

export const ease: Transition["ease"] = [0.16, 1, 0.3, 1];

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7, ease } },
};

export const stagger = (delay = 0.08): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: delay,
      delayChildren: 0.1,
    },
  },
});

export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 30 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease } },
};

export const wordReveal: Variants = {
  hidden: { y: "110%" },
  show: (i: number = 0) => ({
    y: "0%",
    transition: { duration: 1.05, ease, delay: 0.1 + i * 0.07 },
  }),
};

export const charFadeUp: Variants = {
  hidden: { opacity: 0, y: "0.6em", rotate: 8 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { duration: 0.7, ease, delay: i * 0.02 },
  }),
};

export const viewportOnce = { once: true, amount: 0.18 };
