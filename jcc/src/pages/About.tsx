import { Link } from "react-router-dom";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { SplitWords } from "../components/SplitWords";
import { Counter } from "../components/Counter";
import { PageHero } from "../components/PageHero";
import { Seo, SeoBreadcrumb } from "../components/Seo";

export default function About() {
  return (
    <>
      <Seo
        title="About Jajoo Cloth Centre — Kathmandu's Heritage Textile House Since 1961"
        description="Sixty-five years. Three generations. One unbroken standard. Founded 1961, JCC is Kathmandu's heritage textile house — mill-direct suiting, shirting, sarees, bridal couture and Dhaka weaves, trusted by 2,400+ trade clients across all 7 provinces of Nepal."
        path="/about"
      />
      <SeoBreadcrumb items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
      <PageHero
        crumb="About"
        variant="page-hero--about"
        title={
          <>
            <SplitWords text="Sixty-five years of" />
            <br />
            <span className="text-gradient-gold text-italic">
              <SplitWords text="honest fabric." delay={0.2} />
            </span>
            <br />
            <SplitWords text="An honest metre, never trimmed." delay={0.42} />
          </>
        }
        lead="Sixty-five years. Three generations. One unbroken standard. Since 1961, Jajoo Cloth Centre has sourced the world's finest fabrics — suiting, shirting, sarees, bridal couture and Nepali heritage weaves — direct from the mill, hand-lot-checked, and sold at honest prices to tailors, boutiques and families in all seven provinces of Nepal."
        stats={[
          { num: <Counter to={1961} />, lbl: "Founded" },
          { num: <Counter to={65} suffix=" yrs" />, lbl: "Of trade" },
          { num: <Counter to={2400} suffix="+" />, lbl: "Trade clients" },
        ]}
      />

      {/* MISSION / VISION / PROMISE */}
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <Stagger className="cards-grid" delay={0.08}>
            <StaggerItem>
              <article className="card" style={{ height: "100%" }}>
                <div className="card__icon">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 22V8" /><path d="m5 12 7-4 7 4" /><path d="M5 16l7-4 7 4" /><path d="M5 20l7-4 7 4" /></svg>
                </div>
                <div className="card__num">— Mission</div>
                <h3 className="card__title">To dress Nepal in honest fabric.</h3>
                <p className="card__text">Bringing the world's finest textiles to Nepal's tailors, boutiques and families — at a fair price, with the integrity that earned us our name.</p>
              </article>
            </StaggerItem>
            <StaggerItem>
              <article className="card" style={{ height: "100%" }}>
                <div className="card__icon">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                </div>
                <div className="card__num">— Vision</div>
                <h3 className="card__title">To be Nepal's most trusted fabric house.</h3>
                <p className="card__text">A textile partner the country relies on — for everyday cottons, ceremonial silks, and everything between. Sixty-five years in, still the only way we know how to trade.</p>
              </article>
            </StaggerItem>
            <StaggerItem>
              <article className="card" style={{ height: "100%" }}>
                <div className="card__icon">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16l7-4 7 4z" /></svg>
                </div>
                <div className="card__num">— Promise</div>
                <h3 className="card__title">If we wouldn't drape it, we won't sell it.</h3>
                <p className="card__text">Every fabric on our shelf has passed our family's own taste — thread count, hand-feel, drape and drape-recovery. Quality isn't a process here. It's instinct.</p>
              </article>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* TIMELINE */}
      <section>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Heritage timeline</span>
              <h2 className="h1">
                Six decades, <span className="text-italic text-gradient-flora">three generations.</span>
              </h2>
            </div>
          </Reveal>

          <div className="split">
            <Reveal>
              <div style={{ position: "sticky", top: 120 }}>
                <div style={{ position: "relative", aspectRatio: "1/1.1", borderRadius: "var(--r-lg)", overflow: "hidden", border: "1px solid var(--line)" }}>
                  <div className="swatch dhaka" />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 35%, rgba(0,0,0,0.85))" }} />
                  <div style={{ position: "absolute", left: 30, right: 30, bottom: 30 }}>
                    <span className="eyebrow" style={{ background: "rgba(0,0,0,0.55)" }}>Then & now</span>
                    <h3 className="h2 mt-3 text-gradient-gold text-italic">
                      From a single
                      <br />shutter,
                      <br />to a household name.
                    </h3>
                  </div>
                </div>
              </div>
            </Reveal>

            <Stagger className="timeline" delay={0.12}>
              {[
                {
                  year: "1961 · The Beginning",
                  title: "A small shutter, a big idea.",
                  text: "Shree Ram Prasad Jajoo opens a single-shutter cloth shop in Indra Chowk, supplying suiting and shirting to a handful of local tailors. The first ledger was a notebook. The first promise: an honest metre.",
                },
                {
                  year: "1978 · The Showroom",
                  title: "A proper showroom opens.",
                  text: "Demand outgrows the original space. JCC moves into a dedicated retail showroom, expanding into sarees, dress materials and an early bridal collection.",
                },
                {
                  year: "1995 · The Trade",
                  title: "Wholesale arm launches.",
                  text: "A growing roster of tailors, boutiques and garment units across Nepal pushes us to formalise our wholesale operation — direct sourcing from India's biggest mills, structured credit, and lot-consistent supply.",
                },
                {
                  year: "2014 · The Heritage Line",
                  title: "Embracing Nepal's own.",
                  text: "We launch a curated Nepal-made line — Dhaka weaves, allo, hemp blends and traditional motifs — partnering with hand-loom artisans across the hills.",
                },
                {
                  year: "Today · The Next Chapter",
                  title: "Three generations, one standard.",
                  text: "The third generation now runs day-to-day operations — bringing technology, logistics and online discovery to a business that still ends every transaction with a handshake.",
                },
              ].map((t, i) => (
                <StaggerItem key={i}>
                  <article className="timeline__item">
                    <span className="timeline__dot" />
                    <div className="timeline__year">{t.year}</div>
                    <h3 className="timeline__title">{t.title}</h3>
                    <p className="card__text">{t.text}</p>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">What we stand for</span>
              <h2 className="h1">
                Five values, <span className="text-italic text-gradient-cool">never negotiated.</span>
              </h2>
            </div>
          </Reveal>

          <Stagger className="process" delay={0.1}>
            {[
              { n: "01", title: "Honest measure", text: "Every metre we sell is a metre delivered. We've never trimmed an inch — and never will." },
              { n: "02", title: "Fair price", text: "Mill-direct sourcing means our prices reflect cost — not a story we've made up to inflate margin." },
              { n: "03", title: "Real quality", text: "If the fabric won't drape after wash, it doesn't enter our shelves. Quality is checked by hand, not by paperwork." },
              { n: "04", title: "Lifelong service", text: "Our oldest customers have shopped with us for thirty years. We treat first-time buyers the same way." },
            ].map((s, i) => (
              <StaggerItem key={i}>
                <div className="process__step" style={{ height: "100%" }}>
                  <span className="process__num">{s.n}</span>
                  <h3 className="process__title">{s.title}</h3>
                  <p className="process__text">{s.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* FOUNDER — editorial block */}
      <section>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="chapter"><span>—</span> The Founder</div>
              <h2 className="h1">
                The man who measured <br />
                <span className="text-italic text-gradient-gold">the first metre.</span>
              </h2>
            </div>
          </Reveal>

          <div className="founder">
            <Reveal>
              <div className="founder__portrait">
                {/* When the real portrait is ready, drop it at /img/founder.jpg
                    (and optionally /img/founder.avif). The placeholder will
                    auto-disappear via the onError handler. */}
                <img
                  src="/img/founder.jpg"
                  alt="Shree Ram Prasad Jajoo"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                  className="founder__img"
                />
                <div className="founder__placeholder" aria-hidden>
                  <div className="swatch dhaka" />
                  <span className="founder__placeholder-mark">RPJ</span>
                </div>
                <div className="founder__plaque">
                  <span className="founder__plaque-tag">Founder · 1961</span>
                  <strong>Shree Ram Prasad Jajoo</strong>
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal delay={0.1}>
                <p className="founder__quote">
                  &ldquo;A merchant is only as good as the metre he measures.<br />
                  Cut it short once, and you've cut your name short forever.&rdquo;
                </p>
                <p className="founder__attrib">— Shree Ram Prasad Jajoo, Founder</p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="founder__bio">
                  <p>
                    In 1961, with a single shutter on a narrow lane in Indra Chowk and a notebook for a ledger, <strong>Shree Ram Prasad Jajoo</strong> opened the doors of Jajoo Cloth Centre. He had two pieces of suiting, three rolls of shirting, and one rule — the metre on the wall is the metre on the bill.
                  </p>
                  <p>
                    Sixty-five years on, that rule is still the architecture of this business. Every fabric we sell, every dye-lot we hold, every credit window we extend — they all rest on the standard he set the day he opened.
                  </p>
                  <p>
                    Today his sons and grandsons run the trade. The ledgers are digital, the mills span continents, the showroom holds 450 varieties — but the metre on the wall hasn't moved an inch.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="founder__virtues">
                  <div><strong>Honest measure</strong><span>Never trimmed an inch — never will.</span></div>
                  <div><strong>Fair price</strong><span>Mill-direct, never inflated.</span></div>
                  <div><strong>Real quality</strong><span>Drape-tested, hand-checked, lot-graded.</span></div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* THE FAMILY — three generations, four partners, in one row */}
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="chapter"><span>—</span> The family</div>
              <h2 className="h1">
                Three generations, <span className="text-italic text-gradient-gold">four hands at the metre.</span>
              </h2>
            </div>
          </Reveal>

          <Stagger className="lineage" delay={0.1}>
            {[
              {
                name: "Shree Ram Prasad Jajoo",
                role: "Founder · 1961",
                initials: "RPJ",
                swatch: "dhaka",
                bio: "Opened JCC's first shutter with a notebook for a ledger and one rule — the metre on the wall is the metre on the bill.",
              },
              {
                name: "Nanda Kishore Jajoo",
                role: "Partner",
                initials: "NKJ",
                swatch: "silk",
                bio: "Steered JCC into formal wholesale — built the trade desk and the mill relationships that anchor the business today.",
              },
              {
                name: "Pawan Kumar Jajoo",
                role: "Partner",
                initials: "PKJ",
                swatch: "bridal",
                bio: "Anchors the showroom floor and the bridal-couture stock — the partner clients ask for when the season turns.",
              },
              {
                name: "Rohit Jajoo",
                role: "Managing Partner",
                initials: "RJ",
                swatch: "suiting",
                bio: "Runs day-to-day operations — mills, dispatch, and the trade desk that talks to clients across all seven provinces.",
              },
            ].map((p) => (
              <StaggerItem key={p.initials}>
                <article className="lineage__card">
                  <div className="lineage__portrait" aria-hidden>
                    <div className={`swatch ${p.swatch}`} />
                    <span className="lineage__mark">{p.initials}</span>
                  </div>
                  <div className="lineage__role">{p.role}</div>
                  <h3 className="lineage__name">{p.name}</h3>
                  <p className="lineage__bio">{p.bio}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* NUMBERS */}
      <section>
        <div className="container">
          <Reveal>
            <div className="cta-strip">
              <span className="eyebrow">In numbers</span>
              <Stagger
                delay={0.1}
                style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 36, marginTop: 32 }}
              >
                {[
                  { n: 38, suffix: "+", grad: "text-gradient-flora", lbl: "Years of trade" },
                  { n: 450, suffix: "+", grad: "text-gradient-gold", lbl: "Active fabrics" },
                  { n: 2400, suffix: "+", grad: "text-gradient-cool", lbl: "Trade partners" },
                  { n: 7, suffix: "/7", grad: "text-gradient-flora", lbl: "Provinces served" },
                ].map((s, i) => (
                  <StaggerItem key={i}>
                    <div className={`num h-display ${s.grad} text-italic`} style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", lineHeight: 1 }}>
                      <Counter to={s.n} suffix={s.suffix} />
                    </div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--text-mute)", marginTop: 8 }}>
                      {s.lbl}
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="container">
          <Reveal>
            <div className="section-header center">
              <span className="tagline">Premium Fabrics · Timeless Trust</span>
              <h2 className="h1 text-center">
                Photographs never quite <br />
                <span className="text-italic text-gradient-gold">tell the truth about fabric.</span>
              </h2>
              <p className="lead text-center">
                Visit our showroom in Indra Chowk, or get in touch online — either way, you'll see why Nepal's most established tailors and boutiques have been buying from JCC for decades.
              </p>
              <div className="mt-3 flex gap-2 flex-wrap" style={{ justifyContent: "center" }}>
                <Link to="/contact" className="btn btn-primary">
                  Plan a visit
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                </Link>
                <Link to="/products" className="btn btn-ghost">See the collection</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
