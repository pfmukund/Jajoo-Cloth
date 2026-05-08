import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * ShowroomCard — Contact-page hero art.
 * A glassy "showroom plaque" with address, hours and a live "open now" pulse,
 * over a stylised street-grid map background. The whole card 3D-tilts toward
 * the cursor, and the pin nudges with parallax.
 */
export function ShowroomCard() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 90, damping: 18, mass: 0.7 });
  const sy = useSpring(py, { stiffness: 90, damping: 18, mass: 0.7 });

  // Whole-card tilt
  const rotY = useTransform(sx, [-1, 1], [-10, 10]);
  const rotX = useTransform(sy, [-1, 1], [8, -8]);

  // Pin parallax — moves opposite the tilt for a stronger 3D pop
  const pinX = useTransform(sx, [-1, 1], [-12, 12]);
  const pinY = useTransform(sy, [-1, 1], [-10, 10]);

  // Streets pan slightly behind the pin
  const streetsX = useTransform(sx, [-1, 1], [6, -6]);
  const streetsY = useTransform(sy, [-1, 1], [6, -6]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = wrapRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      px.set(Math.max(-1, Math.min(1, dx)));
      py.set(Math.max(-1, Math.min(1, dy)));
    };
    const onLeave = () => { px.set(0); py.set(0); };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [px, py]);

  return (
    <motion.div
      ref={wrapRef}
      className="showroom-card"
      style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1200 }}
      aria-hidden
    >
      <motion.div className="showroom-card__map" style={{ x: streetsX, y: streetsY }}>
        <div className="showroom-card__streets" />
      </motion.div>
      <motion.div
        className="showroom-card__pulse"
        style={{ x: pinX, y: pinY }}
        animate={{ scale: [1, 1.6, 1], opacity: [0.7, 0, 0.7] }}
        transition={{ duration: 2.4, ease: "easeOut", repeat: Infinity }}
      />
      <motion.span className="showroom-card__pin" style={{ x: pinX, y: pinY }}>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2c-4 0-7 3-7 7 0 5.25 7 13 7 13s7-7.75 7-13c0-4-3-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
        </svg>
      </motion.span>

      <motion.div
        className="showroom-card__plaque"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{ transform: "translateZ(40px)" }}
      >
        <div className="showroom-card__row showroom-card__row--head">
          <span className="showroom-card__live">
            <span className="showroom-card__dot" />
            Open today
          </span>
          <span className="showroom-card__hours">10:00 — 19:30</span>
        </div>

        <div className="showroom-card__where">
          <small>Showroom</small>
          <strong>Indra Chowk · Kathmandu</strong>
          <span>Heart of the historic textile quarter</span>
        </div>

        <div className="showroom-card__row">
          <div>
            <small>Reply</small>
            <strong>&lt; 6h</strong>
          </div>
          <div>
            <small>Days open</small>
            <strong>7 / 7</strong>
          </div>
          <div>
            <small>Languages</small>
            <strong>NE · HI · EN</strong>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
