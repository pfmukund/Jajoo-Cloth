import { motion } from "framer-motion";
import { ease } from "../lib/motion";

type Props = {
  text: string;
  className?: string;
  delay?: number;
};

/**
 * Animates a string by splitting on spaces and revealing each word from below.
 * Each word is wrapped so the y-translate is clipped naturally without `overflow:hidden`
 * cutting decorative ascenders/descenders on the surrounding heading.
 */
export function SplitWords({ text, className, delay = 0 }: Props) {
  const words = text.split(" ");
  return (
    <span className={className} style={{ display: "inline" }}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            overflow: "hidden",
            verticalAlign: "top",
            paddingBottom: "0.12em",
            marginBottom: "-0.12em",
          }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.05, ease, delay: delay + i * 0.08 }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}
