import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { SplitWords } from "../components/SplitWords";
import { Counter } from "../components/Counter";
import { PageHero } from "../components/PageHero";
import { SwatchStack } from "../components/SwatchStack";
import { Magnetic } from "../components/Magnetic";
import { WHATSAPP_URL } from "../components/WhatsAppFab";
import { Seo, SeoBreadcrumb, SeoItemList } from "../components/Seo";

type Variant = {
  name: string;
  sub: string;
  pill?: { label: string; tone: "blue" | "gold" | "magenta" };
  specs: { lbl: string; val: string }[];
  origin: string;
  /** Search terms passed to source.unsplash.com so the dummy photo at least
   *  resembles the right kind of fabric. */
  query: string;
  /** Stable signature so each variant gets a distinct photo from the same query. */
  sig: number;
  /** CSS-art swatch class shown behind the photo (and as a fallback if the
   *  remote photo fails to load). */
  swatch: string;
};

/**
 * Six slots, each carrying two variants. Tap a card to flip it to the next
 * variant — lets us showcase 12 products in 6 magazine-style frames, with the
 * hover-magnify + click-cycle interaction the merchandiser asked for.
 */
const SLOTS: Variant[][] = [
  [
    { name: "Banarasi Pure Silk Saree", sub: "Bridal · Hand-woven · 6 yds", pill: { label: "Signature", tone: "magenta" }, specs: [{ lbl: "Weave", val: "Pure silk · zari" }, { lbl: "Length", val: "6 yards" }, { lbl: "MOQ", val: "1 piece" }], origin: "Banaras, India", query: "banarasi,silk,saree", sig: 21, swatch: "saree" },
    { name: "Designer Embellished Saree", sub: "Festive couture · Hand-work", pill: { label: "Couture", tone: "magenta" }, specs: [{ lbl: "Composition", val: "Mixed media" }, { lbl: "Embroidery", val: "Hand zari" }, { lbl: "MOQ", val: "1 piece" }], origin: "Kolkata, India", query: "saree,couture,embroidery", sig: 22, swatch: "saree" },
  ],
  [
    { name: "Italian-Finish Wool Suiting", sub: "240 GSM · 70/30 wool blend", pill: { label: "Bestseller", tone: "blue" }, specs: [{ lbl: "GSM", val: "240" }, { lbl: "Blend", val: "70/30 wool-poly" }, { lbl: "Mill", val: "Raymond" }], origin: "Mumbai, India", query: "wool,suit,fabric", sig: 23, swatch: "suiting" },
    { name: "Corporate Stretch Suiting", sub: "Office formal · 2-way stretch", pill: { label: "Office", tone: "blue" }, specs: [{ lbl: "GSM", val: "210" }, { lbl: "Stretch", val: "2-way" }, { lbl: "Blend", val: "Wool / poly / lycra" }], origin: "Bhilwara, India", query: "suit,fabric,formal", sig: 24, swatch: "suiting" },
  ],
  [
    { name: "Egyptian Cotton Shirting", sub: "Long-staple · 80s count poplin", pill: { label: "Daily wear", tone: "gold" }, specs: [{ lbl: "Count", val: "80s × 80s" }, { lbl: "Weave", val: "Poplin" }, { lbl: "Width", val: "150 cm" }], origin: "Egypt → Surat", query: "cotton,shirt,fabric", sig: 25, swatch: "shirting" },
    { name: "Pure Linen Shirting", sub: "Summer · European linen", pill: { label: "Summer", tone: "gold" }, specs: [{ lbl: "Composition", val: "100% linen" }, { lbl: "Origin", val: "Europe" }, { lbl: "Wash", val: "Pre-shrunk" }], origin: "Italy → Surat", query: "linen,shirt,cloth", sig: 26, swatch: "linen" },
  ],
  [
    { name: "Bridal Lehenga Stock", sub: "Net + Velvet · Custom dye", pill: { label: "Limited", tone: "gold" }, specs: [{ lbl: "Composition", val: "Net + velvet" }, { lbl: "Embroidery", val: "Heavy zari" }, { lbl: "Cut", val: "5 m" }], origin: "Surat, India", query: "lehenga,bridal,fabric", sig: 27, swatch: "bridal" },
    { name: "Crushed Velvet Couture", sub: "Winter ceremonial · Italian", pill: { label: "New", tone: "magenta" }, specs: [{ lbl: "Pile", val: "Crushed" }, { lbl: "Origin", val: "Como, Italy" }, { lbl: "Width", val: "140 cm" }], origin: "Como, Italy", query: "velvet,cloth,fabric", sig: 28, swatch: "velvet" },
  ],
  [
    { name: "Dhaka Heritage Cloth", sub: "Hand-loomed in Palpa, Nepal", pill: { label: "Heritage", tone: "gold" }, specs: [{ lbl: "Composition", val: "100% cotton" }, { lbl: "Weave", val: "Hand-loom" }, { lbl: "Origin", val: "Palpa, Nepal" }], origin: "Palpa, Nepal", query: "handloom,textile,nepal", sig: 29, swatch: "dhaka" },
    { name: "Tussar Silk Saree", sub: "Festive · Hand-block · 5.5 m", specs: [{ lbl: "Composition", val: "Tussar silk" }, { lbl: "Weight", val: "Light" }, { lbl: "Cut", val: "5.5 m" }], origin: "Bhagalpur, India", query: "tussar,silk,saree", sig: 30, swatch: "saree" },
  ],
  [
    { name: "Kurta Cotton Material", sub: "Festive · 2.5 m hand-block cut", pill: { label: "Festive", tone: "blue" }, specs: [{ lbl: "Composition", val: "100% cotton" }, { lbl: "Print", val: "Block / digital" }, { lbl: "Cut", val: "2.5 m" }], origin: "Jaipur, India", query: "kurta,cotton,fabric", sig: 31, swatch: "kurta" },
    { name: "School Uniform Twill", sub: "Institutional grade · 65/35", specs: [{ lbl: "GSM", val: "180" }, { lbl: "Blend", val: "65/35 poly-cotton" }, { lbl: "MOQ", val: "200 m" }], origin: "Surat, India", query: "uniform,twill,fabric", sig: 32, swatch: "uniform" },
  ],
];

const fabricImg = (query: string, sig: number) =>
  `https://source.unsplash.com/720x900/?${encodeURIComponent(query)}&sig=${sig}`;

function ProductSlot({ variants, index }: { variants: Variant[]; index: number }) {
  const [i, setI] = useState(0);
  const v = variants[i];
  const next = () => setI((n) => (n + 1) % variants.length);

  return (
    <motion.article
      className="luxe luxe--slot"
      whileHover={{ y: -8, scale: 1.025 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      onClick={next}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); } }}
      aria-label={`${v.name}. Tap to see another fabric in this category.`}
      data-cursor="link"
      data-cursor-label="Cycle"
    >
      <div className="luxe__visual luxe__visual--3d">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={v.sig}
            className="luxe__photo"
            initial={{ rotateY: 92, opacity: 0 }}
            animate={{ rotateY: 0,  opacity: 1 }}
            exit={{    rotateY: -92, opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
          >
            <div className={`swatch ${v.swatch}`} aria-hidden />
            <img
              src={fabricImg(v.query, v.sig)}
              alt={`${v.name} — ${v.sub}`}
              loading="lazy"
              decoding="async"
              width={720}
              height={900}
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
            />
          </motion.div>
        </AnimatePresence>
        {v.pill && <span className={`luxe__pill ${v.pill.tone}`}>{v.pill.label}</span>}
        <div className="luxe__corner">
          <span className="luxe__corner-num">
            {String(index + 1).padStart(2, "0")} · {i + 1}/{variants.length}
          </span>
        </div>
        <div className="luxe__hover" aria-hidden>
          {v.specs.map((s) => (
            <div key={s.lbl} className="luxe__spec">
              <span>{s.lbl}</span>
              <strong>{s.val}</strong>
            </div>
          ))}
        </div>
        <span className="luxe__tap">Tap to flip</span>
      </div>
      <div className="luxe__body">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={v.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="luxe__name">{v.name}</h3>
            <div className="luxe__sub">{v.sub}</div>
          </motion.div>
        </AnimatePresence>
        <div className="luxe__row">
          <div className="luxe__origin">
            <span>Origin</span>
            <strong>{v.origin}</strong>
          </div>
          <Link
            to="/contact"
            className="luxe__cta"
            onClick={(e) => e.stopPropagation()}
          >
            Enquire
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function Products() {
  return (
    <>
      <Seo
        title="Premium Fabrics & Wholesale Textile Library"
        description="Browse 450+ live fabric varieties — Banarasi pure silks, Italian-finish suiting, Egyptian cotton shirting, Dhaka heritage, lehenga & velvet. Mill-direct, lot-checked, wholesale-ready. Jajoo Cloth Centre, Kathmandu — since 1986."
        path="/products"
      />
      <SeoBreadcrumb items={[{ name: "Home", path: "/" }, { name: "Products", path: "/products" }]} />
      <SeoItemList
        name="Jajoo Cloth Centre — Latest Arrivals"
        items={SLOTS.flat().map((v) => v.name)}
      />
      <PageHero
        crumb="Products"
        variant="page-hero--products"
        title={
          <>
            <SplitWords text="A living" />{" "}
            <span className="text-gradient-gold text-italic">
              <SplitWords text="library" delay={0.15} />
            </span>
            <br />
            <SplitWords text="of fabrics." delay={0.3} />
          </>
        }
        lead="450+ live fabric varieties, refreshed every quarter. Tap any card below to flip through the latest arrivals — every entry is mill-direct, lot-checked, and held to the family standard."
        stats={[
          { num: <Counter to={450} suffix="+" />, lbl: "Active varieties" },
          { num: <Counter to={12} />, lbl: "Categories" },
          { num: <Counter to={40} suffix="+" />, lbl: "Mill partners" },
        ]}
        art={<SwatchStack />}
      />

      {/* INTERACTIVE SHOWCASE — 6 cards, each cycles through variants on tap */}
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="showcase-head">
              <div>
                <span className="eyebrow">Latest arrivals · Tap to flip</span>
                <h2 className="h2 mt-2">
                  This season's <span className="text-italic text-gradient-gold">first cuts.</span>
                </h2>
              </div>
              <p className="lead" style={{ maxWidth: 420 }}>
                Six categories. Two arrivals each. Tap any card to see the alternate fabric — hover to magnify.
              </p>
            </div>
          </Reveal>

          <div className="product-gallery product-gallery--showcase">
            {SLOTS.map((variants, idx) => (
              <ProductSlot key={idx} variants={variants} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="chapter"><span>—</span> How wholesale works</div>
              <h2 className="h1">
                From swatch to <span className="text-italic text-gradient-flora">shipment.</span>
              </h2>
              <p className="lead">A simple, transparent process — built around your delivery dates and your customers' expectations.</p>
            </div>
          </Reveal>

          <Stagger className="process" delay={0.1}>
            {[
              { n: "01", title: "Send us a brief", text: "Tell us your category, target price, quantity and delivery date. WhatsApp works best." },
              { n: "02", title: "Receive curated swatches", text: "We courier you a curated set of swatches, each tagged with composition, GSM and live availability." },
              { n: "03", title: "Confirm & reserve", text: "Approve your shortlist. We block stock against your name and freeze the price for 14 days." },
              { n: "04", title: "Ship & follow-up", text: "Bolts dispatched with full provenance papers. We follow up after the season to plan repeats." },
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

      {/* SAMPLE STRIP */}
      <section>
        <div className="container">
          <Reveal>
            <div className="cta-strip">
              <span className="tagline">Free swatch service · Trade verified</span>
              <h2 className="h1 mt-3">
                Order a <span className="text-italic text-gradient-cool">swatch booklet</span> — on us.
              </h2>
              <p className="lead mt-3" style={{ marginLeft: "auto", marginRight: "auto" }}>
                Trade buyers can request a tailored swatch booklet covering up to 30 fabrics across the categories you specify. Free for verified businesses, anywhere in Nepal.
              </p>
              <div className="mt-5 flex gap-2 flex-wrap" style={{ justifyContent: "center" }}>
                <Magnetic>
                  <Link to="/contact" className="btn btn-primary">
                    Request a booklet
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                  </Link>
                </Magnetic>
                <Magnetic>
                  <a className="btn btn-ghost" href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp us</a>
                </Magnetic>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
