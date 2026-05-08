import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * BrandOrb — the living seal that anchors every sub-page hero.
 *
 * Layered animation:
 *   1. Three concentric dashed rings, each spinning at a different rate
 *   2. A swirling conic-gradient halo behind the orb (slow rotation)
 *   3. The orb itself "breathes" — scale + opacity wave (5s, eased)
 *   4. Inside, two radial gradient hotspots drift in opposite circles
 *      so the colour balance shifts slowly, like light on a silk weave
 *   5. A diagonal shimmer pass every ~6s — like a fold of fabric
 *      catching light
 *   6. Three gold "sparks" orbit the orb at different radii and speeds
 *   7. The whole thing tilts toward the cursor with spring-damped parallax
 *
 * Honours prefers-reduced-motion (drops cursor parallax + sparks).
 */
export function BrandOrb() {
  const wrapRef = useRef<HTMLDivElement>(null);

  // Cursor parallax — entire orb tilts/drifts toward pointer
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 80, damping: 16, mass: 0.8 });
  const sy = useSpring(py, { stiffness: 80, damping: 16, mass: 0.8 });
  const tx = useTransform(sx, [-1, 1], [-14, 14]);
  const ty = useTransform(sy, [-1, 1], [-14, 14]);
  const rotX = useTransform(sy, [-1, 1], [10, -10]);
  const rotY = useTransform(sx, [-1, 1], [-10, 10]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: MouseEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      // Soft falloff — only react when cursor is within ~600px of orb centre
      const dx = (e.clientX - cx) / 600;
      const dy = (e.clientY - cy) / 600;
      px.set(Math.max(-1, Math.min(1, dx)));
      py.set(Math.max(-1, Math.min(1, dy)));
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [px, py]);

  return (
    <div ref={wrapRef} className="brand-orb">
      {/* Concentric rings */}
      <div className="brand-orb__rings" aria-hidden>
        <span /><span /><span /><span />
      </div>

      {/* Swirl halo */}
      <motion.div
        className="brand-orb__halo"
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 18, ease: "linear", repeat: Infinity }}
      />

      {/* Breathing layer — cursor-parallax outer, breathing inner */}
      <motion.div
        className="brand-orb__lookat"
        style={{ x: tx, y: ty, rotateX: rotX, rotateY: rotY }}
      >
        <motion.div
          className="brand-orb__breath"
          animate={{
            scale: [1, 1.055, 1],
            opacity: [0.92, 1, 0.92],
          }}
          transition={{
            duration: 5,
            ease: [0.42, 0, 0.58, 1],   // gentle easeInOut, like a steady breath
            repeat: Infinity,
          }}
        >
          {/* Two drifting hotspot layers */}
          <motion.div
            className="brand-orb__hot brand-orb__hot--gold"
            animate={{
              x: [0, 14, 0, -14, 0],
              y: [0, -10, -16, -8, 0],
            }}
            transition={{ duration: 11, ease: "easeInOut", repeat: Infinity }}
          />
          <motion.div
            className="brand-orb__hot brand-orb__hot--blue"
            animate={{
              x: [0, -16, 0, 12, 0],
              y: [0, 8, 14, 6, 0],
            }}
            transition={{ duration: 13, ease: "easeInOut", repeat: Infinity, delay: 1.2 }}
          />
          <div className="brand-orb__base" />
          {/* Diagonal shimmer pass */}
          <div className="brand-orb__shimmer" aria-hidden />
        </motion.div>
      </motion.div>

      {/* Orbiting sparks */}
      <motion.div
        className="brand-orb__orbit brand-orb__orbit--1"
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 14, ease: "linear", repeat: Infinity }}
      >
        <span />
      </motion.div>
      <motion.div
        className="brand-orb__orbit brand-orb__orbit--2"
        aria-hidden
        animate={{ rotate: -360 }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
      >
        <span />
      </motion.div>
      <motion.div
        className="brand-orb__orbit brand-orb__orbit--3"
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
      >
        <span />
      </motion.div>
    </div>
  );
}
