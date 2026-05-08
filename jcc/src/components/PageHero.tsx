import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { SplitWords } from "./SplitWords";
import { Counter } from "./Counter";
import { BrandOrb } from "./BrandOrb";
import type { ReactNode } from "react";

type Stat = { num: ReactNode; lbl: string };

type Props = {
  crumb: string;
  title: ReactNode; // typically a stack of <SplitWords>
  lead?: string;
  stats?: Stat[];
  /** Custom art on the right column. Defaults to <BrandOrb />. */
  art?: ReactNode;
  /** Optional modifier for page-specific layout tweaks (e.g. "page-hero--products"). */
  variant?: string;
};

export function PageHero({ crumb, title, lead, stats, art, variant }: Props) {
  return (
    <section className={`page-hero${variant ? ` ${variant}` : ""}`}>
      <div className="container">
        <div className="page-hero__inner">
          <div>
            <Reveal>
              <div className="page-hero__crumbs">
                <Link to="/">Home</Link>
                <span>/</span>
                {crumb}
              </div>
            </Reveal>
            <h1 className="page-hero__title">{title}</h1>
            {lead && (
              <Reveal delay={0.2}>
                <p className="lead mt-3">{lead}</p>
              </Reveal>
            )}
            {stats && (
              <Stagger className="hero__stats" delay={0.1} style={{ marginTop: 50 }}>
                {stats.map((s, i) => (
                  <StaggerItem key={i} className="hero__stat">
                    <div className="num">{s.num}</div>
                    <div className="lbl">{s.lbl}</div>
                  </StaggerItem>
                ))}
              </Stagger>
            )}
          </div>

          <motion.div
            className="page-hero__art"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            {art ?? <BrandOrb />}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// re-exported for convenience on pages
export { SplitWords, Counter };
