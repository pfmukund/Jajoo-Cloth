import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { SplitWords } from "../components/SplitWords";
import { Counter } from "../components/Counter";
import { Marquee } from "../components/Marquee";
import { Magnetic } from "../components/Magnetic";
import { Ribbons } from "../components/Ribbons";
import { GarmentCard } from "../components/GarmentCard";
import { FabricMosaic } from "../components/FabricMosaic";
import { Palette } from "../components/Palette";
import { Seo } from "../components/Seo";
import { StickyChapter } from "../components/StickyChapter";

/** Mill / brand partners — replace with the real names you stock */
const MILLS = [
  { name: "Raymond", since: "Est. 1925" },
  { name: "Siyaram's", since: "Est. 1978" },
  { name: "OCM", since: "Est. 1925" },
  { name: "Donear", since: "Est. 1988" },
  { name: "Vimal", since: "Est. 1931" },
  { name: "Grasim", since: "Est. 1947" },
  { name: "Reid & Taylor", since: "Est. 1839" },
  { name: "Birla Century", since: "Est. 1897" },
];

const FEATURES = [
  {
    num: "01 / Sourcing",
    title: "Mill-direct provenance",
    text: "Direct lines into India's heritage textile mills. Every roll arrives with its origin certificate, GSM, weave count and dye-lot number — never mystery stock.",
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 2 4 7v10l8 5 8-5V7l-8-5Z" /><path d="m4 7 8 5 8-5" /><path d="M12 12v10" /></svg>,
  },
  {
    num: "02 / Library",
    title: "450+ live varieties",
    text: "From 80s-count Egyptian shirting to 240 GSM all-season suiting, hand-loomed Dhaka, Banarasi pure silks, and seasonal couture — refreshed every quarter.",
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 12h18" /><path d="M3 6h18" /><path d="M3 18h12" /></svg>,
  },
  {
    num: "03 / Quality",
    title: "Hand-checked, every roll",
    text: "Drape, hand-feel, dye consistency and shrink-test on intake. Lots that fail our family standard never reach your shelf — they go back to the mill.",
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="10" /><path d="M8 12l3 3 5-6" /></svg>,
  },
  {
    num: "04 / Trade",
    title: "Wholesale, structured",
    text: "Tier-based wholesale pricing, 14-day stock holds against your name, agreed credit windows, and a single dedicated trade-desk contact for your account.",
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 12a9 9 0 1 1-9-9" /><path d="M21 3v9h-9" /></svg>,
  },
  {
    num: "05 / Heritage",
    title: "Nepal's hand-loomed line",
    text: "A curated heritage collection of Dhaka weaves, allo and hemp blends — sourced direct from Nepali artisan cooperatives and paid at fair-trade rates.",
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 2v20" /><path d="M2 12h20" /><path d="m4.93 4.93 14.14 14.14" /><path d="m19.07 4.93-14.14 14.14" /></svg>,
  },
  {
    num: "06 / Logistics",
    title: "All 7 provinces, on schedule",
    text: "Bolts, rolls and cut-pieces dispatched from Kathmandu to all 7 provinces — with tracked delivery, lot-matched shipments, and replacement guarantees.",
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 21h18" /><path d="M5 21V7l7-4 7 4v14" /><path d="M9 9h1M9 13h1M9 17h1M14 9h1M14 13h1M14 17h1" /></svg>,
  },
];

const STICKY_PANELS = [
  {
    num: "Chapter 01",
    verb: "Source.",
    swatch: "silk",
    title: "Sourcing — direct from the mill, never the middle.",
    text: "We hold mill-direct trading lines with India's most respected textile houses. No agents, no rebadged stock. Every roll comes with its full traceability sheet — origin, weave, GSM, dye-lot — so the fabric you sell is the fabric we promised.",
    metrics: [
      { lbl: "Mill partners", val: "40+" },
      { lbl: "Avg. lot size", val: "120m" },
      { lbl: "Provenance docs", val: "100%" },
    ],
  },
  {
    num: "Chapter 02",
    verb: "Check.",
    swatch: "shirting",
    title: "Quality — drape, hand-feel, dye, three times.",
    text: "Every incoming lot is hand-inspected on three benchmarks: drape recovery after wash, hand-feel against our calibrated reference set, and dye consistency under controlled light. Lots that fail go back. The ones that pass earn the JCC tag.",
    metrics: [
      { lbl: "Reject rate", val: "~3%" },
      { lbl: "QC checkpoints", val: "8" },
      { lbl: "Shrink-test", val: "Every lot" },
    ],
  },
  {
    num: "Chapter 03",
    verb: "Hold. Ship.",
    swatch: "dhaka",
    title: "Trade desk — one contact, full account ownership.",
    text: "When you partner with JCC, you get a dedicated trade-desk relationship — not a call centre. Your contact knows your seasonal patterns, your colour preferences, and your delivery schedule. They hold stock for you, flag new lots, and resolve issues themselves.",
    metrics: [
      { lbl: "Reply window", val: "<6h" },
      { lbl: "Stock holds", val: "14 days" },
      { lbl: "Account longevity", val: "Avg 12 yrs" },
    ],
  },
];

/** Big-stat section with scroll-driven scale + spring */
function BigStatSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [0.88, 1, 1.04]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0.5, 1, 1]);
  return (
    <section ref={ref as React.RefObject<HTMLElement>} style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal>
          <div className="section-header center">
            <div className="chapter" style={{ width: "100%", maxWidth: 760 }}><span>VI.</span> In numbers</div>
            <h2 className="h2 text-center">If a textile house is judged by its <span className="text-italic text-gradient-gold">repeat customers,</span></h2>
            <motion.span className="stat-big text-center" style={{ marginTop: 24, scale, opacity, display: "inline-block" }}>
              <Counter to={87} suffix="%" />
            </motion.span>
            <p className="lead text-center mt-3">
              of our trade clients have been buying from JCC for over a decade. The other 13% are usually new in town.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const TICKER = [
  { type: "in" as const, name: "Banarasi Pure Silk · Bridal Red",        meta: "Lot #BV-241105",  qty: "+ 240 m" },
  { type: "new" as const, name: "Italian Wool Suiting · Charcoal 240 GSM", meta: "Summer '26",       qty: "New arrival" },
  { type: "in" as const, name: "Egyptian Shirting · 100s Count, White",   meta: "Lot #ES-241102",  qty: "+ 360 m" },
  { type: "out" as const, name: "Dhaka Heritage · Topi Cloth Series A",   meta: "3 left",          qty: "Limited" },
  { type: "in" as const, name: "Tussar Silk Saree · Festive Stock",       meta: "Lot #TS-241031",  qty: "+ 120 pcs" },
];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });

  /* Hero parallax — content drifts up, visual zooms slightly, fades */
  const contentY  = useTransform(heroProgress, [0, 1], [0, -120]);
  const visualY   = useTransform(heroProgress, [0, 1], [0, -60]);
  const visualScale = useTransform(heroProgress, [0, 1], [1, 1.06]);
  const heroOpacity = useTransform(heroProgress, [0, 0.7], [1, 0]);

  return (
    <>
      <Seo
        title="Jajoo Cloth Centre"
        description="Kathmandu's heritage textile house since 1961 — sixty-five years of mill-direct suiting, shirting, sarees, bridal couture, Dhaka weaves and wholesale fabrics. Trusted by 2,400+ trade clients across all 7 provinces of Nepal."
        path="/"
      />
      {/* ============================================================
          HERO
         ============================================================ */}
      <section className="hero" ref={heroRef as React.RefObject<HTMLElement>}>
        <Ribbons />
        <motion.div className="container" style={{ opacity: heroOpacity }}>
          <div className="hero__inner">
            <motion.div className="hero__content" style={{ y: contentY }}>
              <h1 className="hero__title h-display">
                <SplitWords text="Premium" />
                <br />
                <span className="text-gradient-gold text-italic">
                  <SplitWords text="Fabrics." delay={0.18} />
                </span>
                <br />
                <span className="stroke">
                  <SplitWords text="Timeless" delay={0.36} />
                </span>{" "}
                <SplitWords text="Trust." delay={0.5} />
              </h1>

              <Reveal delay={0.7}>
                <p className="hero__sub">
                  Mill-direct suiting, shirting, sarees, bridal couture and Dhaka weaves — sourced for tailors, boutiques and families across <span className="text-gold">all 7 provinces</span> of Nepal. Sixty-five years on the same standard: an honest metre, a fair price, every time.
                </p>
              </Reveal>

              <Reveal delay={0.85}>
                <div className="hero__cta">
                  <Magnetic strength={0.25}>
                    <Link to="/products" className="btn btn-primary">
                      View the collection
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                    </Link>
                  </Magnetic>
                  <Magnetic strength={0.2}>
                    <Link to="/contact" className="btn btn-ghost">Get in touch</Link>
                  </Magnetic>
                  <span className="hero__cta-meta">
                    <strong>Live</strong> stock holds · 14-day reservation
                  </span>
                </div>
              </Reveal>

              <Stagger className="hero__stats" delay={0.1}>
                <StaggerItem className="hero__stat">
                  <div className="num"><Counter to={38} suffix="+" /></div>
                  <div className="lbl">Years of trade</div>
                </StaggerItem>
                <StaggerItem className="hero__stat">
                  <div className="num"><Counter to={450} suffix="+" /></div>
                  <div className="lbl">Active varieties</div>
                </StaggerItem>
                <StaggerItem className="hero__stat">
                  <div className="num"><Counter to={2400} suffix="+" /></div>
                  <div className="lbl">Trade clients</div>
                </StaggerItem>
              </Stagger>
            </motion.div>

            <motion.div className="hero__visual" style={{ y: visualY, scale: visualScale }}>
              <FabricMosaic />
            </motion.div>
          </div>
        </motion.div>

        <div className="hero__scroll" aria-hidden>
          <span>Scroll</span>
          <span className="line" />
        </div>
      </section>

      {/* ============================================================
          GARMENT SHELF — drag-and-tilt fabric polaroids
         ============================================================ */}
      <section style={{ paddingTop: 0, paddingBottom: 60 }}>
        <div className="container">
          <Reveal>
            <div className="garment-shelf">
              <div className="garment-shelf__lead">
                <em>On the shelf</em>
                <strong>This week's<br />picks.</strong>
                Drag any card · Hover to feel the fabric ↗
              </div>
              <GarmentCard kind="kurta"   swatch="kurta"    title="Festive Kurta · Cotton"     meta="2.5m cut · Hand-block"  pill="New"        tone="blue"    rotate={-3} />
              <GarmentCard kind="saree"   swatch="saree"    title="Banarasi Pure Silk"         meta="6 yards · Zari border"  pill="Signature"  tone="magenta" rotate={2} />
              <GarmentCard kind="suit"    swatch="suiting"  title="Italian-Finish Suiting"     meta="240 GSM · All-season"   pill="Bestseller" tone="gold"    rotate={-1} />
              <GarmentCard kind="lehenga" swatch="bridal"   title="Bridal Lehenga Stock"       meta="Net + Velvet · Custom"  pill="Limited"    tone="gold"    rotate={4} />
              <GarmentCard kind="shirt"   swatch="shirting" title="Egyptian Cotton Shirting"   meta="80s count · Pre-shrunk" pill="Daily"      tone="blue"    rotate={-2} />
              <GarmentCard kind="suit"    swatch="velvet"   title="Crushed Velvet Couture"     meta="Imported · 140 cm"      pill="Couture"    tone="magenta" rotate={3} />
              <GarmentCard kind="shirt"   swatch="linen"    title="Pure Linen Shirting"        meta="European · Pre-shrunk"  pill="Summer"     tone="gold"    rotate={-2} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          MILL PARTNERS — Trust strip
         ============================================================ */}
      <section className="mills" style={{ padding: "44px 0" }}>
        <div className="mills__label">Sourced from heritage mills · Direct trade · Provenance verified</div>
        <div className="mills__track">
          {[...MILLS, ...MILLS].map((m, i) => (
            <span key={i} className="mills__item">
              <span className="dot" />
              {m.name}
              <span className="since">{m.since}</span>
            </span>
          ))}
        </div>
      </section>

      {/* ============================================================
          MARQUEE
         ============================================================ */}
      <Marquee
        items={[
          { label: "Suiting" },
          { label: "Shirting" },
          { label: "Bridal Couture", className: "text-gradient-flora text-italic" },
          { label: "Pure Silks" },
          { label: "Sarees" },
          { label: "Dhaka Heritage", className: "text-gradient-gold text-italic" },
          { label: "Linen" },
          { label: "Velvet" },
          { label: "Uniforms" },
          { label: "Kurta Material", className: "text-gradient-cool text-italic" },
        ]}
      />

      {/* ============================================================
          WHY JCC — feature grid
         ============================================================ */}
      <section>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="chapter"><span>I.</span> Why JCC</div>
              <h2 className="h1">
                A textile house, not a <span className="text-italic text-gradient-gold">cloth shop.</span>
              </h2>
              <p className="lead">
                Sixty-five years of trade, 2,400+ clients, all 7 provinces — distilled into six working principles.
              </p>
            </div>
          </Reveal>

          <Stagger className="cards-grid" delay={0.06}>
            {FEATURES.map((c, i) => (
              <StaggerItem key={i}>
                <article className="card" style={{ height: "100%" }}>
                  <div className="card__icon">{c.icon}</div>
                  <div className="card__num">{c.num}</div>
                  <h3 className="card__title">{c.title}</h3>
                  <p className="card__text">{c.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ============================================================
          STICKY-CHAPTER — How we work, scrolling stack
         ============================================================ */}
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="chapter"><span>II.</span> How we work</div>
              <h2 className="h1">
                Three chapters, one <span className="text-italic text-gradient-cool">standard.</span>
              </h2>
            </div>
          </Reveal>

          <StickyChapter chapters={STICKY_PANELS} />
        </div>
      </section>

      {/* ============================================================
          COLLECTION SHOWCASE
         ============================================================ */}
      <section>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="chapter"><span>III.</span> Curated collections</div>
              <h2 className="h1">
                Fabric for every <span className="text-italic text-gradient-flora">occasion</span>, every season.
              </h2>
            </div>
          </Reveal>

          <div className="collection">
            <Reveal as="div" className="collection__card span-7 row-2">
              <Link to="/products" style={{ display: "block", height: "100%" }}>
                <div className="visual"><div className="swatch silk" /></div>
                <span className="pill magenta">Signature</span>
                <div className="meta">
                  <div>
                    <small>Bridal & Couture</small>
                    <h3>Banarasi Pure Silks · Wedding Lehenga Stock</h3>
                  </div>
                  <span className="btn btn-ghost" style={{ padding: "10px 18px" }}>Browse</span>
                </div>
              </Link>
            </Reveal>
            <Reveal as="div" className="collection__card span-5" delay={0.1}>
              <Link to="/products" style={{ display: "block", height: "100%" }}>
                <div className="visual"><div className="swatch suiting" /></div>
                <span className="pill blue">Bestseller</span>
                <div className="meta">
                  <div>
                    <small>Suiting · 240 GSM</small>
                    <h3>Italian-finish wool blends</h3>
                  </div>
                </div>
              </Link>
            </Reveal>
            <Reveal as="div" className="collection__card span-5" delay={0.15}>
              <Link to="/products" style={{ display: "block", height: "100%" }}>
                <div className="visual"><div className="swatch shirting" /></div>
                <span className="pill gold">80s Count</span>
                <div className="meta">
                  <div>
                    <small>Shirting</small>
                    <h3>Egyptian cotton · poplin</h3>
                  </div>
                </div>
              </Link>
            </Reveal>
            <Reveal as="div" className="collection__card span-4" delay={0.05}>
              <Link to="/products" style={{ display: "block", height: "100%" }}>
                <div className="visual"><div className="swatch saree" /></div>
                <span className="pill magenta">Festive</span>
                <div className="meta">
                  <div>
                    <small>Sarees</small>
                    <h3>Festive stock</h3>
                  </div>
                </div>
              </Link>
            </Reveal>
            <Reveal as="div" className="collection__card span-4" delay={0.1}>
              <Link to="/products" style={{ display: "block", height: "100%" }}>
                <div className="visual"><div className="swatch dhaka" /></div>
                <span className="pill gold">Heritage</span>
                <div className="meta">
                  <div>
                    <small>Hand-loomed in Nepal</small>
                    <h3>Dhaka weaves</h3>
                  </div>
                </div>
              </Link>
            </Reveal>
            <Reveal as="div" className="collection__card span-4" delay={0.15}>
              <Link to="/products" style={{ display: "block", height: "100%" }}>
                <div className="visual"><div className="swatch uniform" /></div>
                <span className="pill blue">Institutional</span>
                <div className="meta">
                  <div>
                    <small>Uniforms · Bulk</small>
                    <h3>School & corporate</h3>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          PALETTE — signature dye shades
         ============================================================ */}
      <Palette />

      {/* ============================================================
          LIVE STOCK TICKER + CERTIFICATIONS
         ============================================================ */}
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="split" style={{ alignItems: "end" }}>
            <Reveal>
              <div className="ticker">
                <div className="ticker__head">
                  <span className="ticker__live">Live · Trade desk</span>
                  <span>Updated every hour</span>
                </div>
                <div className="ticker__list">
                  {TICKER.map((t, i) => (
                    <div key={i} className="ticker__row">
                      <span className={`ticker__pill ${t.type}`}>{t.type === "in" ? "Restock" : t.type === "out" ? "Low" : "New"}</span>
                      <div>
                        <div className="ticker__name">{t.name}</div>
                        <div className="ticker__meta">{t.meta}</div>
                      </div>
                      <span className="ticker__qty">{t.qty}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="chapter"><span>IV.</span> Verified & registered</div>
              <h3 className="h2">A registered, audited, paying member of the trade.</h3>
              <p className="lead mt-3">We hold all the regulatory and trade-association registrations a textile house in Nepal should — kept current, available on request.</p>
              <div className="certs mt-4">
                <div className="cert">
                  <div className="cert__head"><span className="dot" /> Government</div>
                  <div className="cert__title">PAN / VAT registered</div>
                  <div className="cert__num">PAN · 30XXXX·· · VAT active</div>
                </div>
                <div className="cert">
                  <div className="cert__head"><span className="dot" /> Trade body</div>
                  <div className="cert__title">FNCCI member</div>
                  <div className="cert__num">Federation of Nepalese Chambers</div>
                </div>
                <div className="cert">
                  <div className="cert__head"><span className="dot" /> Heritage</div>
                  <div className="cert__title">Nepal Textile Association</div>
                  <div className="cert__num">Member since 1994</div>
                </div>
                <div className="cert">
                  <div className="cert__head"><span className="dot" /> Audit</div>
                  <div className="cert__title">Annual financial audit</div>
                  <div className="cert__num">Tier-1 chartered firm</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          TESTIMONIALS
         ============================================================ */}
      <section>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="chapter"><span>V.</span> The trade speaks</div>
              <h2 className="h1">
                Trusted by Nepal's <span className="text-italic text-gradient-cool">tailors, boutiques & families.</span>
              </h2>
            </div>
          </Reveal>

          <Stagger className="testimonials" delay={0.1}>
            {[
              {
                quote: "Nineteen years of buying suiting from JCC. The lot consistency is the best in the valley — I've stopped checking the bills, because the count is always honest.",
                name: "Ramesh Shrestha", role: "Master Tailor · Lalitpur", initials: "RS",
              },
              {
                quote: "Bridal season starts at JCC. Their Banarasi silks and lehenga stock are unmatched, and they hold our colour bookings for 14 days without paperwork.",
                name: "Anjali Pradhan", role: "Founder · Pradhan Couture", initials: "AP",
              },
              {
                quote: "We supply uniforms to 14 schools. JCC's institutional fabric is colour-fast, lot-matched, and shipped to our Pokhara branch on time — every single season.",
                name: "Deepak Bhattarai", role: "Director · Bhattarai Garments", initials: "DB",
              },
            ].map((t, i) => (
              <StaggerItem key={i}>
                <article className="tcard">
                  <p className="tcard__quote">"{t.quote}"</p>
                  <div className="tcard__author">
                    <div className="tcard__avatar">{t.initials}</div>
                    <div>
                      <div className="tcard__name">{t.name}</div>
                      <div className="tcard__role">{t.role}</div>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ============================================================
          BIG STAT — emotional anchor with scroll-driven scale
         ============================================================ */}
      <BigStatSection />

      {/* ============================================================
          CTA
         ============================================================ */}
      <section>
        <div className="container">
          <Reveal>
            <div className="cta-strip">
              <span className="tagline">Premium Fabrics · Timeless Trust</span>
              <h2 className="h1 mt-3">
                Ready for a long-term <span className="text-italic text-gradient-flora">fabric partner?</span>
              </h2>
              <p className="lead mt-3" style={{ marginLeft: "auto", marginRight: "auto" }}>
                Get in touch, request a swatch booklet, or simply walk into the showroom. Either way, we'll know your business by the second visit.
              </p>
              <div className="mt-5 flex gap-2 flex-wrap" style={{ justifyContent: "center" }}>
                <Magnetic>
                  <Link to="/contact" className="btn btn-primary">
                    Get in touch
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link to="/products" className="btn btn-ghost">Browse the library</Link>
                </Magnetic>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </>
  );
}
