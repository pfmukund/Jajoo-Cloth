import { motion, type HTMLMotionProps, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, viewportOnce } from "../lib/motion";

type RevealProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  variants?: Variants;
  delay?: number;
  as?: "div" | "section" | "article" | "header" | "li";
};

export function Reveal({ children, variants = fadeUp, delay = 0, ...rest }: RevealProps) {
  const v: Variants =
    delay > 0
      ? {
          hidden: variants.hidden,
          show: {
            ...(typeof variants.show === "object" && variants.show !== null ? variants.show : {}),
            transition: {
              ...((variants.show as { transition?: object } | undefined)?.transition ?? {}),
              delay,
            },
          },
        }
      : variants;

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={v}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export function Stagger({ children, delay = 0.08, className, ...rest }: StaggerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: delay, delayChildren: 0.1 } },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, ...rest }: HTMLMotionProps<"div"> & { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={fadeUp} {...rest}>
      {children}
    </motion.div>
  );
}
