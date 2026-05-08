import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * FabricMosaic — interactive hero centerpiece.
 *
 * 16 fabric tiles laid out in a 4×4 grid. Each tile has a unique fabric
 * pattern + unique accent colour. Cursor proximity drives a 3D pinch
 * effect — the tile under the cursor lifts, scales, and tilts toward the
 * cursor; neighbouring tiles get a softer ripple. Distant tiles stay calm.
 *
 * One floating chip near the cursor names the focused fabric in real-time.
 *
 * Performance: single rAF loop, 16 transforms per frame. No re-renders during
 * mouse motion (transforms applied directly on DOM nodes).
 */

type Tile = {
  swatch: string;     // CSS swatch class
  name: string;
  spec: string;
  accent: string;     // CSS variable for the accent ring
};

const TILES: Tile[] = [
  { swatch: "silk",     name: "Banarasi Silk",      spec: "6 yards · zari",       accent: "var(--gold)" },
  { swatch: "suiting",  name: "Italian Wool",       spec: "240 GSM",              accent: "var(--neon-blue)" },
  { swatch: "shirting", name: "Egyptian Cotton",    spec: "80s count",            accent: "var(--gold-1)" },
  { swatch: "saree",    name: "Festive Saree",      spec: "Pure silk",            accent: "var(--neon-magenta)" },

  { swatch: "dhaka",    name: "Dhaka Heritage",     spec: "Hand-loom · Palpa",    accent: "var(--gold)" },
  { swatch: "velvet",   name: "Crushed Velvet",     spec: "Imported",             accent: "var(--neon-violet)" },
  { swatch: "linen",    name: "European Linen",     spec: "Pre-shrunk",           accent: "var(--gold-1)" },
  { swatch: "kurta",    name: "Festive Kurta",      spec: "2.5m cut",             accent: "var(--neon-blue)" },

  { swatch: "bridal",   name: "Bridal Couture",     spec: "Net + velvet",         accent: "var(--neon-magenta)" },
  { swatch: "wool",     name: "Heritage Wool",      spec: "All-season",           accent: "var(--gold)" },
  { swatch: "cotton",   name: "Soft Cotton",        spec: "100% cotton",          accent: "var(--neon-cyan)" },
  { swatch: "saree",    name: "Tussar Silk",        spec: "Hand-block",           accent: "var(--gold-1)" },

  { swatch: "suiting",  name: "Corporate Stretch",  spec: "210 GSM",              accent: "var(--neon-blue)" },
  { swatch: "silk",     name: "Pure Silk Bolt",     spec: "Mill-direct",          accent: "var(--gold)" },
  { swatch: "shirting", name: "Poplin Weave",       spec: "150 cm wide",          accent: "var(--neon-cyan)" },
  { swatch: "dhaka",    name: "Topi Cloth",         spec: "Heritage",             accent: "var(--gold-1)" },
];

export function FabricMosaic() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const chipRef = useRef<HTMLDivElement>(null);

  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [chipVisible, setChipVisible] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    let mx = -10000, my = -10000;
    let raf = 0;

    const setPos = (x: number, y: number) => { mx = x; my = y; };

    const onMove = (e: MouseEvent) => {
      const r = wrap.getBoundingClientRect();
      setPos(e.clientX - r.left, e.clientY - r.top);
      // Chip position
      if (chipRef.current) {
        chipRef.current.style.transform = `translate(${e.clientX - r.left + 18}px, ${e.clientY - r.top + 14}px)`;
      }
    };
    const onEnter = () => setChipVisible(true);
    const onLeave = () => {
      setPos(-10000, -10000);
      setChipVisible(false);
      setHoverIdx(null);
    };

    const tick = () => {
      const wr = wrap.getBoundingClientRect();
      const tiles = tileRefs.current;
      let closestIdx: number | null = null;
      let closestDist = Infinity;

      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];
        if (!t) continue;
        const tr = t.getBoundingClientRect();
        const cx = tr.left - wr.left + tr.width / 2;
        const cy = tr.top - wr.top + tr.height / 2;
        const dx = mx - cx;
        const dy = my - cy;
        const d = Math.hypot(dx, dy);

        const RADIUS = 180;
        const fall = Math.max(0, 1 - d / RADIUS);

        // Easing curve so falloff feels organic
        const f = fall * fall * (3 - 2 * fall);

        const scale = 1 + f * 0.32;
        const lift = f * 32;
        const tiltX = (dy / RADIUS) * 16 * f;
        const tiltY = -(dx / RADIUS) * 16 * f;

        t.style.transform = `translate3d(0, ${-lift}px, 0) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${scale})`;
        t.style.zIndex = String(10 + Math.round(f * 30));
        t.style.boxShadow = f > 0.15
          ? `0 ${10 + 24 * f}px ${24 + 36 * f}px rgba(6,23,43,${0.32 * f})`
          : "";
        t.style.filter = f > 0.4 ? `brightness(${1 + (f - 0.4) * 0.6})` : "";

        // Track the closest tile under cursor
        if (d < 70 && d < closestDist) {
          closestDist = d;
          closestIdx = i;
        }
      }

      // Throttle hoverIdx setState — only when changed
      setHoverIdx((prev) => (prev !== closestIdx ? closestIdx : prev));

      raf = requestAnimationFrame(tick);
    };
    tick();

    wrap.addEventListener("mousemove", onMove);
    wrap.addEventListener("mouseenter", onEnter);
    wrap.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("mousemove", onMove);
      wrap.removeEventListener("mouseenter", onEnter);
      wrap.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const focused = hoverIdx !== null ? TILES[hoverIdx] : null;

  return (
    <div className="mosaic" ref={wrapRef}>
      {/* Ambient halo behind the mosaic — keeps the navy theme rich */}
      <div className="mosaic__halo" aria-hidden />
      <div className="mosaic__grid">
        {TILES.map((t, i) => (
          <motion.div
            key={i}
            ref={(el) => { tileRefs.current[i] = el; }}
            className={`mosaic__tile mosaic__tile--${t.swatch}`}
            style={{ ["--accent" as string]: t.accent }}
            initial={{ opacity: 0, scale: 0.5, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.3 + (i % 4) * 0.04 + Math.floor(i / 4) * 0.06 }}
          >
            <div className={`swatch ${t.swatch}`} aria-hidden />
            <div className="mosaic__tile-inner" />
          </motion.div>
        ))}
      </div>

      {/* Centered JC seal — sits behind the tiles */}
      <motion.div
        className="mosaic__seal"
        aria-hidden
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 0.45, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
      >
        <span>JC</span>
        <em>Estd. 1961</em>
      </motion.div>

      {/* Floating spec chip — follows cursor */}
      <div
        ref={chipRef}
        className={`mosaic__chip${chipVisible && focused ? " is-on" : ""}`}
        aria-hidden
      >
        {focused && (
          <>
            <strong>{focused.name}</strong>
            <span>{focused.spec}</span>
          </>
        )}
      </div>

      {/* Counter strip on bottom */}
      <motion.div
        className="mosaic__counter"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1.4 }}
      >
        <span className="mosaic__counter-dot" />
        <strong>16 of 450+</strong>
        <em>Hover to explore</em>
      </motion.div>
    </div>
  );
}
