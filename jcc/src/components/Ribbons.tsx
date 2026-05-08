import { motion } from "framer-motion";

/**
 * Slow-flowing SVG "ribbons" — draws a calm fabric-like motion behind the hero.
 * Each path animates its dasharray + a gentle horizontal drift.
 */
export function Ribbons() {
  return (
    <div className="hero__ribbons" aria-hidden>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="ribGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"  stopColor="rgba(206,166,96,0)" />
            <stop offset="40%" stopColor="rgba(206,166,96,0.85)" />
            <stop offset="100%" stopColor="rgba(206,166,96,0)" />
          </linearGradient>
          <linearGradient id="ribBlue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"  stopColor="rgba(15,182,224,0)" />
            <stop offset="50%" stopColor="rgba(15,182,224,0.7)" />
            <stop offset="100%" stopColor="rgba(15,182,224,0)" />
          </linearGradient>
          <linearGradient id="ribRose" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"  stopColor="rgba(226,43,186,0)" />
            <stop offset="50%" stopColor="rgba(226,43,186,0.55)" />
            <stop offset="100%" stopColor="rgba(226,43,186,0)" />
          </linearGradient>
        </defs>

        <motion.path
          d="M -100 280 C 250 180, 500 360, 800 260 S 1300 160, 1700 260"
          stroke="url(#ribGold)"
          initial={{ pathLength: 0, x: -40 }}
          animate={{ pathLength: 1, x: 0 }}
          transition={{ duration: 4, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M -100 460 C 220 540, 540 360, 880 480 S 1300 600, 1700 460"
          stroke="url(#ribBlue)"
          initial={{ pathLength: 0, x: 40 }}
          animate={{ pathLength: 1, x: 0 }}
          transition={{ duration: 4.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        />
        <motion.path
          d="M -100 660 C 280 600, 540 740, 880 640 S 1320 560, 1700 660"
          stroke="url(#ribRose)"
          initial={{ pathLength: 0, x: -20 }}
          animate={{ pathLength: 1, x: 0 }}
          transition={{ duration: 4.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        />
      </svg>
    </div>
  );
}
