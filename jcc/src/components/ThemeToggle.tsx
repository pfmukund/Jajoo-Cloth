import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Theme = "light" | "dark";
const KEY = "jcc-theme";

function getInitial(): Theme {
  if (typeof window === "undefined") return "light";
  const stored = window.localStorage.getItem(KEY) as Theme | null;
  if (stored === "light" || stored === "dark") return stored;
  return "light";
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (cb: () => void) => { ready?: Promise<void> };
};

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getInitial);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem(KEY, theme);
  }, [theme]);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";

    const doc = document as DocumentWithViewTransition;
    if (typeof doc.startViewTransition !== "function" || !btnRef.current) {
      setTheme(next);
      return;
    }

    // Compute centre of the toggle for the radial wipe origin
    const rect = btnRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const farthest = Math.hypot(
      Math.max(cx, window.innerWidth - cx),
      Math.max(cy, window.innerHeight - cy)
    );

    document.documentElement.style.setProperty("--vt-x", `${cx}px`);
    document.documentElement.style.setProperty("--vt-y", `${cy}px`);
    document.documentElement.style.setProperty("--vt-r", `${farthest}px`);

    const transition = doc.startViewTransition(() => {
      setTheme(next);
    });
    if (transition && transition.ready) {
      transition.ready.then(() => {
        // Animation defined in CSS via ::view-transition-new(root)
      });
    }
  };

  const isDark = theme === "dark";

  return (
    <button
      ref={btnRef}
      className="theme-toggle"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: "inline-flex" }}
        >
          {isDark ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
