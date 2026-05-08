import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactElement } from "react";

type GarmentKind = "kurta" | "saree" | "suit" | "shirt" | "lehenga";

type Props = {
  kind: GarmentKind;
  swatch: string;     // CSS swatch class — silk, suiting, etc.
  title: string;
  meta: string;
  /** Initial rotation, the cards will sit at slight angles */
  rotate?: number;
  /** Pill colour tone */
  tone?: "gold" | "blue" | "magenta";
  /** Pill text */
  pill?: string;
};

/**
 * Polaroid-style fabric / garment sample card.
 * Drag to reposition, tilts toward cursor in 3D, glows on hover.
 */
export function GarmentCard({ kind, swatch, title, meta, rotate = 0, tone = "gold", pill }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 200, damping: 20 });
  const sy = useSpring(py, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(sy, [0, 1], [10, -10]);
  const rotateY = useTransform(sx, [0, 1], [-10, 10]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => { px.set(0.5); py.set(0.5); };

  return (
    <motion.div
      ref={ref}
      className="garment"
      drag
      dragElastic={0.18}
      dragConstraints={{ top: -40, bottom: 40, left: -40, right: 40 }}
      whileTap={{ cursor: "grabbing", scale: 1.02 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor="drag"
      data-cursor-label="Drag"
      style={{
        rotate,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 1100,
      }}
    >
      <div className="garment__visual">
        <div className={`swatch ${swatch}`} aria-hidden />
        <Silhouette kind={kind} />
        {pill && <span className={`garment__pill ${tone}`}>{pill}</span>}
      </div>
      <div className="garment__body">
        <div className="garment__name">{title}</div>
        <div className="garment__meta">{meta}</div>
      </div>
    </motion.div>
  );
}

/** Stylised SVG outline of the garment, drawn in champagne gold */
function Silhouette({ kind }: { kind: GarmentKind }) {
  const stroke = "url(#garmentGrad)";
  const common = (
    <defs>
      <linearGradient id="garmentGrad" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%"  stopColor="#F4D57B" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#B48633" stopOpacity="0.65" />
      </linearGradient>
    </defs>
  );

  const paths: Record<GarmentKind, ReactElement> = {
    kurta: (
      <>
        {/* Kurta silhouette: V-neck, long body, side slits */}
        <path d="M50 26 L35 20 L20 36 L24 56 L20 96 L40 96 L42 60 L50 76 L58 60 L60 96 L80 96 L76 56 L80 36 L65 20 L50 26 Z"
              stroke={stroke} strokeWidth="1.4" fill="rgba(206,166,96,0.08)" strokeLinejoin="round" />
        <path d="M50 26 L46 36 L50 44 L54 36 Z" stroke={stroke} strokeWidth="1" fill="none" />
        <path d="M30 50 L70 50" stroke={stroke} strokeWidth="0.6" strokeDasharray="2 3" />
      </>
    ),
    saree: (
      <>
        {/* Saree drape silhouette */}
        <path d="M28 22 C 22 40, 34 50, 32 70 S 28 92, 30 100 L 70 100 C 72 92, 68 80, 70 70 S 78 40, 72 22 C 60 32, 40 32, 28 22 Z"
              stroke={stroke} strokeWidth="1.4" fill="rgba(206,166,96,0.08)" strokeLinejoin="round" />
        <path d="M40 26 C 38 50, 46 70, 50 96" stroke={stroke} strokeWidth="0.9" fill="none" />
        <path d="M60 26 C 62 50, 54 70, 50 96" stroke={stroke} strokeWidth="0.9" fill="none" />
      </>
    ),
    suit: (
      <>
        {/* Two-piece suit jacket silhouette */}
        <path d="M50 22 L34 26 L26 38 L30 60 L28 96 L72 96 L70 60 L74 38 L66 26 L50 22 Z"
              stroke={stroke} strokeWidth="1.4" fill="rgba(206,166,96,0.08)" strokeLinejoin="round" />
        <path d="M50 22 L42 38 L50 56 L58 38 Z" stroke={stroke} strokeWidth="1" fill="rgba(11,41,77,0.4)" />
        <circle cx="42" cy="60" r="1.2" fill="#E8C988" />
        <circle cx="42" cy="72" r="1.2" fill="#E8C988" />
        <circle cx="42" cy="84" r="1.2" fill="#E8C988" />
      </>
    ),
    shirt: (
      <>
        {/* Shirt with collar */}
        <path d="M50 24 L40 22 L28 32 L24 48 L30 50 L30 96 L70 96 L70 50 L76 48 L72 32 L60 22 L50 24 Z"
              stroke={stroke} strokeWidth="1.4" fill="rgba(206,166,96,0.08)" strokeLinejoin="round" />
        <path d="M40 22 L50 36 L60 22" stroke={stroke} strokeWidth="1" fill="none" />
        <line x1="50" y1="36" x2="50" y2="92" stroke={stroke} strokeWidth="0.7" strokeDasharray="2 3" />
      </>
    ),
    lehenga: (
      <>
        {/* Lehenga choli + flared skirt */}
        <path d="M40 24 L30 28 L34 44 L66 44 L70 28 L60 24 Z"
              stroke={stroke} strokeWidth="1.4" fill="rgba(206,166,96,0.10)" strokeLinejoin="round" />
        <path d="M30 50 L18 96 L82 96 L70 50 Z"
              stroke={stroke} strokeWidth="1.4" fill="rgba(206,166,96,0.08)" strokeLinejoin="round" />
        <path d="M30 50 L40 92 M40 50 L48 92 M50 50 L50 92 M60 50 L52 92 M70 50 L60 92"
              stroke={stroke} strokeWidth="0.6" />
      </>
    ),
  };

  return (
    <svg className="garment__svg" viewBox="0 0 100 110" preserveAspectRatio="xMidYMid meet" aria-hidden>
      {common}
      {paths[kind]}
    </svg>
  );
}
