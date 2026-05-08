import { motion } from "framer-motion";
import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";

type Shade = {
  name: string;
  code: string;
  hex: string;
  /** Optional secondary stripe colour for woven/heritage effect */
  weave?: string;
};

const PALETTE: Shade[] = [
  { name: "Royal Textile Navy",   code: "JCC · 01",  hex: "#06172B" },
  { name: "Antique Gold",         code: "JCC · 02",  hex: "#B48633" },
  { name: "Champagne",            code: "JCC · 03",  hex: "#CEA660" },
  { name: "Bridal Crimson",       code: "JCC · 04",  hex: "#9B1B30" },
  { name: "Banaras Saffron",      code: "JCC · 05",  hex: "#E08E2B" },
  { name: "Velvet Plum",          code: "JCC · 06",  hex: "#552448" },
  { name: "Dhaka Indigo",         code: "JCC · 07",  hex: "#1F2D5C", weave: "#CEA660" },
  { name: "Peacock Teal",         code: "JCC · 08",  hex: "#1F6F7C" },
  { name: "Mustard Field",        code: "JCC · 09",  hex: "#C39B2A" },
  { name: "Forest Resham",        code: "JCC · 10",  hex: "#2C5446" },
  { name: "Coral Dust",           code: "JCC · 11",  hex: "#D77A5A" },
  { name: "Ivory Khaadi",         code: "JCC · 12",  hex: "#F1E4C9" },
];

export function Palette() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["6%", "-12%"]);

  return (
    <section ref={ref} className="palette-section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="chapter"><span>—</span> The JCC Palette</div>
            <h2 className="h1">
              240 dye-tested shades. <br />
              <span className="text-italic text-gradient-gold">A dozen we lead with.</span>
            </h2>
            <p className="lead">
              From Royal Textile Navy to Ivory Khaadi — these are the colours that move most often through our showroom. Every shade is dye-tested, light-tested, and held to a strict colour-fastness standard before it earns the JCC code.
            </p>
          </div>
        </Reveal>
      </div>

      <motion.div className="palette-track" style={{ x }}>
        <div className="palette">
          {PALETTE.map((s, i) => (
            <motion.figure
              key={s.code}
              className="palette__chip"
              style={{ ["--shade" as string]: s.hex, ["--weave" as string]: s.weave ?? s.hex }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (i % 6) * 0.06 }}
            >
              <div className="palette__swatch" aria-hidden>
                <div className="palette__weave" />
                <div className="palette__sheen" />
              </div>
              <figcaption className="palette__cap">
                <span className="palette__code">{s.code}</span>
                <strong className="palette__name">{s.name}</strong>
                <em className="palette__hex">{s.hex}</em>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
