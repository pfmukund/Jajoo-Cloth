import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { MotionValue } from "framer-motion";

type Card = {
  swatch: string;
  label: string;
  meta: string;
  /** Search terms passed to source.unsplash.com so we land a fabric/cloth
   *  photo instead of a generic random image. */
  query: string;
  /** Stable signature so each card gets a different photo for the same query. */
  sig: number;
};

const CARDS: Card[] = [
  { swatch: "silk",     label: "Banarasi · Silk",  meta: "Pure · 6 yds",  query: "banarasi,silk,saree",     sig: 11 },
  { swatch: "shirting", label: "Egyptian Cotton",  meta: "80s · Poplin",  query: "cotton,shirt,fabric",     sig: 12 },
  { swatch: "suiting",  label: "Italian Wool",     meta: "240 GSM",       query: "wool,suit,fabric",        sig: 13 },
  { swatch: "dhaka",    label: "Dhaka Heritage",   meta: "Palpa, Nepal",  query: "handloom,textile,nepal",  sig: 14 },
  { swatch: "velvet",   label: "Crushed Velvet",   meta: "Como · Italy",  query: "velvet,cloth,fabric",     sig: 15 },
  { swatch: "bridal",   label: "Bridal Lehenga",   meta: "Net + velvet",  query: "lehenga,bridal,fabric",   sig: 16 },
];

const fabricImg = (query: string, sig: number) =>
  `https://source.unsplash.com/520x650/?${encodeURIComponent(query)}&sig=${sig}`;

/** Visual props for a card based on its position in the deck (0 = front). */
function deckPose(pos: number) {
  const isFront = pos === 0;
  // Two cards are designed to be clearly visible (front + the one peeking
  // behind), the third is a hint, the rest fade out behind the deck.
  const scale = Math.max(0.84, 1 - pos * 0.05);
  const y = pos * 18;
  const x = pos === 0 ? 0 : (pos % 2 ? 1 : -1) * (10 + pos * 4);
  const rotate = pos === 0 ? 0 : (pos % 2 ? 1 : -1) * (3 + pos * 0.6);
  const opacity = pos === 0 ? 1 : pos === 1 ? 0.95 : pos === 2 ? 0.55 : 0.18;
  return { scale, y, x, rotate, opacity, isFront };
}

/**
 * SwatchStack — Products-page hero art.
 * A six-card deck where the front card responds to the cursor (parallax).
 * Tap or click the front card and it flies up-and-out, drops to the back of
 * the deck, and the next card rises to the front. Two cards are always
 * visible — the active one and the next one peeking behind.
 */
export function SwatchStack() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 70, damping: 18, mass: 0.9 });
  const sy = useSpring(py, { stiffness: 70, damping: 18, mass: 0.9 });

  const [order, setOrder] = useState<number[]>(() => CARDS.map((_, i) => i));
  const [flying, setFlying] = useState<number | null>(null);

  const flick = () => {
    if (flying !== null) return;
    const top = order[0];
    setFlying(top);
    // Let the fly-out keyframes play, then drop the card to the back of the
    // deck. Spring re-entry happens automatically as `pos` jumps to 5.
    window.setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setFlying(null);
    }, 360);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: MouseEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / 500;
      const dy = (e.clientY - cy) / 500;
      px.set(Math.max(-1, Math.min(1, dx)));
      py.set(Math.max(-1, Math.min(1, dy)));
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [px, py]);

  return (
    <div ref={wrapRef} className="swatch-stack swatch-stack--deck">
      <div className="swatch-stack__halo" aria-hidden />
      {CARDS.map((c, cardIdx) => {
        const pos = order.indexOf(cardIdx);
        return (
          <DeckCard
            key={cardIdx}
            card={c}
            pos={pos}
            isFlying={flying === cardIdx}
            onClick={pos === 0 ? flick : undefined}
            sx={sx}
            sy={sy}
            cardIdx={cardIdx}
          />
        );
      })}
      <span className="swatch-stack__hint" aria-hidden>Tap for more</span>
    </div>
  );
}

function DeckCard({
  card,
  pos,
  isFlying,
  onClick,
  sx,
  sy,
  cardIdx,
}: {
  card: Card;
  pos: number;
  isFlying: boolean;
  onClick?: () => void;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  cardIdx: number;
}) {
  const pose = deckPose(pos);

  // Cursor parallax — only meaningful on the front card. Damp it for back
  // cards so we don't waste GPU on imperceptible movement.
  const depth = pose.isFront ? 1 : 0.15;
  const tx = useTransform(sx, (v) => v * 18 * depth);
  const ty = useTransform(sy, (v) => v * 18 * depth);

  // Fly-out keyframes: throw the card up-and-right, then it lands in its new
  // back-of-deck pose via the regular spring.
  const flyOut = isFlying
    ? {
        x: [pose.x, pose.x + 60, pose.x + 120],
        y: [pose.y, pose.y - 110, pose.y - 40],
        rotate: [pose.rotate, pose.rotate + 10, pose.rotate + 24],
        opacity: [1, 1, 0],
      }
    : null;

  return (
    <motion.button
      type="button"
      className="swatch-stack__card"
      style={{
        // Cursor parallax composes with the spring layout via separate vars.
        ["--parallax-x" as string]: 0,
        zIndex: 100 - pos,
        x: tx,
        y: ty,
        pointerEvents: pose.isFront && !isFlying ? "auto" : "none",
      }}
      animate={
        flyOut ?? {
          // Resting deck pose. y/x/scale/rotate are tweened by spring; the
          // motion-value x/y above adds a small live parallax on top.
          scale: pose.scale,
          rotate: pose.rotate,
          opacity: pose.opacity,
        }
      }
      transition={
        flyOut
          ? { duration: 0.36, ease: [0.6, -0.05, 0.7, 0.2], times: [0, 0.45, 1] }
          : { type: "spring", stiffness: 220, damping: 28, mass: 0.9 }
      }
      onClick={onClick}
      aria-label={pose.isFront ? `${card.label}, ${card.meta}. Tap to deal the next fabric.` : undefined}
      aria-hidden={!pose.isFront}
      tabIndex={pose.isFront ? 0 : -1}
      data-cursor={pose.isFront ? "link" : undefined}
      data-cursor-label={pose.isFront ? "More" : undefined}
      whileHover={pose.isFront && !isFlying ? { scale: pose.scale * 1.05, y: -12 } : undefined}
      whileTap={pose.isFront && !isFlying ? { scale: pose.scale * 0.97 } : undefined}
    >
      <DeckSlot card={card} pose={pose} cardIdx={cardIdx} />
    </motion.button>
  );
}

function DeckSlot({ card, pose, cardIdx }: { card: Card; pose: ReturnType<typeof deckPose>; cardIdx: number }) {
  return (
    <motion.div
      className="swatch-stack__slot"
      // The base pose drives x/y so the resting deck offsets stay independent
      // from the cursor-parallax motion values on the parent.
      animate={{ x: pose.x, y: pose.y }}
      transition={{ type: "spring", stiffness: 220, damping: 28, mass: 0.9 }}
    >
      <div className="swatch-stack__inner">
        <div className={`swatch ${card.swatch}`} aria-hidden />
        <img
          src={fabricImg(card.query, card.sig)}
          alt={`${card.label} — ${card.meta}`}
          loading={cardIdx === 0 ? "eager" : "lazy"}
          decoding="async"
          width={520}
          height={650}
          className="swatch-stack__photo"
          // If the photo fails (CDN issue, ad-blocker, deprecated host),
          // hide the img and let the CSS swatch art behind it show through.
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
        />
        <div className="swatch-stack__cap">
          <strong>{card.label}</strong>
          <span>{card.meta}</span>
        </div>
      </div>
    </motion.div>
  );
}
