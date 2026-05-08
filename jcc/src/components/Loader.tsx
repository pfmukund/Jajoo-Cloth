import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Dismiss the brand splash as soon as the page has actually loaded,
    // with a 400ms minimum display so the bar animation is visible. This
    // replaces a hard-coded 1400ms delay that was blocking LCP for users
    // whose page was already painted and idle.
    const start = performance.now();
    const MIN_MS = 400;
    let timer: number | undefined;

    const finish = () => {
      const elapsed = performance.now() - start;
      const wait = Math.max(0, MIN_MS - elapsed);
      timer = window.setTimeout(() => setDone(true), wait);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }
    return () => {
      window.removeEventListener("load", finish);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="loader__inner">
            <motion.picture
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
              style={{ display: "inline-block" }}
            >
              <source srcSet="/img/jcc-logo-1k.avif" type="image/avif" />
              <img className="loader__logo" src="/img/jcc-logo-1k.png" alt="" />
            </motion.picture>
            <div className="loader__bar">
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <div className="loader__text">Weaving the experience…</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
