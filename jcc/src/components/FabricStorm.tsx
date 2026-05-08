import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Easter egg: type "JAJOO" anywhere on the page (or hit the Konami sequence)
 * and 80 silk-thread streamers cascade across the screen for a few seconds.
 *
 * Console hint also wired in: `window.jcc.storm()` triggers it manually.
 */
export function FabricStorm() {
  const [active, setActive] = useState(false);
  const [seed, setSeed] = useState(0);

  const trigger = () => {
    setSeed((s) => s + 1);
    setActive(true);
    window.setTimeout(() => setActive(false), 4500);
  };

  useEffect(() => {
    const target = "JAJOO";
    let buf = "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key.length !== 1) return;
      buf = (buf + e.key.toUpperCase()).slice(-target.length);
      if (buf === target) {
        buf = "";
        trigger();
      }
    };
    window.addEventListener("keydown", onKey);

    // Expose for tinkerers
    interface JccGlobal { storm: () => void }
    (window as Window & { jcc?: JccGlobal }).jcc = { storm: trigger };

    // Console invitation
    if (typeof console !== "undefined") {
      console.log(
        "%c JCC %c Type 'JAJOO' anywhere on this page for a surprise. ",
        "background:#06172B;color:#CEA660;padding:4px 8px;border-radius:4px 0 0 4px;font-weight:bold",
        "background:#CEA660;color:#06172B;padding:4px 8px;border-radius:0 4px 4px 0"
      );
    }
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={seed}
          className="fabric-storm"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {Array.from({ length: 80 }).map((_, i) => {
            const left = Math.random() * 100;
            const delay = Math.random() * 1.4;
            const dur = 2.4 + Math.random() * 1.6;
            const sway = (Math.random() - 0.5) * 80;
            const len = 60 + Math.random() * 160;
            const tone = i % 4 === 0 ? "var(--neon-blue)" : i % 4 === 1 ? "var(--neon-magenta)" : "var(--gold-1)";
            return (
              <motion.span
                key={i}
                className="fabric-storm__thread"
                style={{ left: `${left}%`, height: `${len}px`, background: `linear-gradient(180deg, transparent, ${tone}, transparent)` }}
                initial={{ y: -200, x: 0, opacity: 0 }}
                animate={{ y: window.innerHeight + 200, x: sway, opacity: [0, 1, 1, 0] }}
                transition={{ duration: dur, delay, ease: "easeIn" }}
              />
            );
          })}
          <motion.div
            className="fabric-storm__banner"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-gradient-gold text-italic">Premium Fabrics.</span>
            <span>Timeless Trust.</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
