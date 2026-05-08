import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./Reveal";

type Metric = { lbl: string; val: string };
type Chapter = {
  num: string;
  verb: string;
  title: string;
  text: string;
  metrics: Metric[];
  swatch: string;
};

type Props = {
  /** 3 chapters — the pin's verb-stack and rail are tuned for 3 stops. */
  chapters: Chapter[];
};

/**
 * StickyChapter — true scroll-bound storyteller.
 *
 *   • The left pin is `position: sticky` and stays in view while you scroll
 *     through the right column's three panels.
 *   • Three cross-fading swatch layers (silk, shirting, dhaka) sit in the pin.
 *     Their opacity tracks scroll progress so the pin morphs as the panels
 *     pass the viewport.
 *   • A vertical gold rail fills as you scroll, with three dots that light up
 *     in sequence.
 *   • The verb on the pin ("Source.", "Check.", "Hold. Ship.") swaps
 *     in-place to match the active chapter.
 */
export function StickyChapter({ chapters }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Hooks must be at the top level — explicit per-chapter for 3 stops at 0, 0.5, 1
  const op0 = useTransform(scrollYProgress, [0, 0.18, 0.32], [1, 1, 0]);
  const op1 = useTransform(scrollYProgress, [0.32, 0.5, 0.68], [0, 1, 0]);
  const op2 = useTransform(scrollYProgress, [0.68, 0.82, 1], [0, 1, 1]);
  const opacities = [op0, op1, op2];

  const dot0 = useTransform(scrollYProgress, [0, 0.04, 0.18], [0, 1, 1]);
  const dot1 = useTransform(scrollYProgress, [0.32, 0.5, 0.68], [0, 1, 1]);
  const dot2 = useTransform(scrollYProgress, [0.68, 1, 1], [0, 1, 1]);
  const dots = [dot0, dot1, dot2];

  // Counter — current chapter index (1-based)
  const counter = useTransform(scrollYProgress, (v) => {
    const idx = Math.min(chapters.length - 1, Math.floor(v * chapters.length + 0.001));
    return String(idx + 1).padStart(2, "0");
  });

  // Rail fill height
  const railFill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const stops = [0, 0.5, 1];

  return (
    <div ref={ref} className="sticky-chapter">
      {/* LEFT — the pin */}
      <div className="sticky-chapter__pin">
        <div className="pin-card" aria-hidden>
          {/* Vertical progress rail */}
          <div className="pin-rail">
            <motion.span className="pin-rail__fill" style={{ height: railFill }} />
            {chapters.map((_, i) => (
              <motion.span
                key={i}
                className="pin-rail__dot"
                style={{ top: `${stops[i] * 100}%`, opacity: dots[i] }}
              />
            ))}
          </div>

          {/* Stacked swatches — only the active one is fully opaque */}
          <div className="pin-stack">
            {chapters.map((c, i) => (
              <motion.div key={i} className={`pin-layer pin-layer--${c.swatch}`} style={{ opacity: opacities[i] }}>
                <div className={`swatch ${c.swatch}`} />
                <div className="pin-layer__veil" />
              </motion.div>
            ))}
          </div>

          {/* Foreground content */}
          <div className="pin-foreground">
            <span className="pin-tag">
              <span className="dot" />
              The JCC method
            </span>
            <div className="pin-verbs">
              {chapters.map((c, i) => (
                <motion.h3 key={i} className="pin-verb" style={{ opacity: opacities[i] }}>
                  {c.verb}
                </motion.h3>
              ))}
            </div>
            <div className="pin-meta">
              <motion.span className="pin-counter">{counter}</motion.span>
              <span className="pin-counter__total">/ {String(chapters.length).padStart(2, "0")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT — the panels that scroll */}
      <div className="sticky-chapter__panels">
        {chapters.map((p, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="sticky-panel">
              <div className="sticky-panel__num">{p.num}</div>
              <h3 className="sticky-panel__title">{p.title}</h3>
              <p className="sticky-panel__text">{p.text}</p>
              <div className="sticky-panel__row">
                {p.metrics.map((m, j) => (
                  <div key={j} className="sticky-panel__metric">
                    {m.lbl}
                    <strong>{m.val}</strong>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
