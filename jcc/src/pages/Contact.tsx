import { useState, type FormEvent } from "react";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { SplitWords } from "../components/SplitWords";
import { Counter } from "../components/Counter";
import { PageHero } from "../components/PageHero";
import { ShowroomCard } from "../components/ShowroomCard";
import { Magnetic } from "../components/Magnetic";
import { WHATSAPP_NUMBER, WHATSAPP_TEL, WHATSAPP_URL } from "../components/WhatsAppFab";
import { Seo, SeoBreadcrumb, SeoFaq } from "../components/Seo";

const FAQS = [
  { q: "Do you sell retail too?", a: "Yes — our front showroom serves walk-in retail customers seven days a week, alongside our wholesale operation." },
  { q: "Can I order from outside Kathmandu?", a: "We deliver to all 7 provinces of Nepal via our logistics partners. Orders by phone, WhatsApp or this site." },
  { q: "Do you offer credit terms?", a: "We extend trade credit to verified retailers, tailors and institutional buyers — terms agreed individually based on history and order volume." },
  { q: "What's your minimum order?", a: "There is no minimum for retail. For wholesale, MOQs vary by fabric — most start at a single bolt (40–50m). Talk to our trade desk for specifics." },
  { q: "Do you stock Nepali fabrics?", a: "Yes. Our heritage line carries Dhaka weaves, allo and hemp blends, sourced direct from Nepali hand-loom artisans at fair-trade rates." },
  { q: "Can I get a swatch booklet?", a: "Free swatch booklets are available for verified trade buyers. Request one via the form above or WhatsApp." },
];

export default function Contact() {
  const [status, setStatus] = useState<string>("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const subject = encodeURIComponent(`Trade enquiry from ${data.name || "Website"}`);
    const body = encodeURIComponent(
      `Name: ${data.name || ""}\nPhone: ${data.phone || ""}\nEmail: ${data.email || ""}\nCompany: ${data.company || ""}\nInterest: ${data.interest || ""}\nQuantity / cut: ${data.quantity || ""}\n\nMessage:\n${data.message || ""}`
    );
    window.location.href = `mailto:contact@jajooclothcentre.com?subject=${subject}&body=${body}`;
    setStatus("Opening your email client…");
  };

  return (
    <>
      <Seo
        title="Contact Jajoo Cloth Centre — Kathmandu Showroom & Trade Desk"
        description="Three ways to reach JCC: walk in to our Indra Chowk showroom, WhatsApp the trade desk on +977 9812370089, or send us a brief through this site. Replies within 6 hours, 7 days a week."
        path="/contact"
      />
      <SeoBreadcrumb items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <SeoFaq faqs={FAQS} />
      <PageHero
        crumb="Contact"
        variant="page-hero--contact"
        title={
          <>
            <SplitWords text="Visit." />{" "}
            <span className="text-gradient-gold text-italic"><SplitWords text="Talk." delay={0.18} /></span>
            <br />
            <SplitWords text="Get" delay={0.34} />{" "}
            <span className="text-gradient-flora text-italic"><SplitWords text="in touch." delay={0.5} /></span>
          </>
        }
        lead="Three ways to reach Jajoo Cloth Centre — walk into our Indra Chowk showroom, WhatsApp the trade desk, or send a brief through the form below. We reply, in person, within six working hours."
        stats={[
          { num: <Counter to={6} suffix="h" />, lbl: "Reply window" },
          { num: <Counter to={7} />, lbl: "Days a week" },
          { num: <Counter to={1961} />, lbl: "Replying since" },
        ]}
        art={<ShowroomCard />}
      />

      {/* THREE WAYS — walk-in / talk / trade */}
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="chapter"><span>I.</span> Three ways to reach us</div>
          </Reveal>
          <Stagger className="reach-grid" delay={0.1}>
            <StaggerItem>
              <div className="reach">
                <div className="reach__num">01</div>
                <h3 className="reach__title">Walk in</h3>
                <p className="reach__text">
                  The fastest way to feel a fabric is to feel it. Visit our showroom in Indra Chowk — bolts laid out, chai poured, no appointment needed.
                </p>
                <div className="reach__row">
                  <span>Showroom</span>
                  <strong>Indra Chowk · Kathmandu</strong>
                </div>
                <div className="reach__row">
                  <span>Hours</span>
                  <strong>Sun–Fri · 10:00 — 19:30</strong>
                </div>
                <div className="reach__row">
                  <span>Saturday</span>
                  <strong>11:00 — 17:00</strong>
                </div>
                <a className="reach__cta" href="https://maps.google.com/?q=Indra+Chowk,+Kathmandu" target="_blank" rel="noreferrer">
                  Open in maps
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                </a>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="reach reach--accent">
                <div className="reach__num">02</div>
                <h3 className="reach__title">WhatsApp the trade desk</h3>
                <p className="reach__text">
                  For active accounts, mid-season top-ups, and lot-availability queries — message our trade desk directly on WhatsApp. Faster than email, paper-trail intact.
                </p>
                <div className="reach__row">
                  <span>Trade desk</span>
                  <strong><a href={WHATSAPP_TEL}>{WHATSAPP_NUMBER}</a></strong>
                </div>
                <div className="reach__row">
                  <span>Reply window</span>
                  <strong>&lt; 6h on working days</strong>
                </div>
                <div className="reach__row">
                  <span>Languages</span>
                  <strong>Nepali · Hindi · English</strong>
                </div>
                <Magnetic>
                  <a className="reach__cta is-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                    Open WhatsApp
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                  </a>
                </Magnetic>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="reach">
                <div className="reach__num">03</div>
                <h3 className="reach__title">Send us a brief</h3>
                <p className="reach__text">
                  For tailors, boutiques, garment units, schools and institutional buyers — tell us what you're after. Custom price tiers, 14-day stock holds, agreed credit windows once we know the brief.
                </p>
                <div className="reach__row">
                  <span>Trade email</span>
                  <strong>wholesale@jajooclothcentre.com</strong>
                </div>
                <div className="reach__row">
                  <span>General</span>
                  <strong>contact@jajooclothcentre.com</strong>
                </div>
                <div className="reach__row">
                  <span>Reply</span>
                  <strong>Within 6 working hours</strong>
                </div>
                <a className="reach__cta" href="#enquiry">
                  Use form below
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                </a>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* TRADE DESK NOTE */}
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="trade-note">
              <div className="trade-note__art">
                <div className="swatch silk" />
              </div>
              <div className="trade-note__body">
                <span className="tagline">A note from the trade desk</span>
                <h2 className="h2 mt-3">
                  We answer our own phone. <br />
                  <span className="text-italic text-gradient-gold">Always have.</span>
                </h2>
                <p className="lead mt-3">
                  Every relationship at Jajoo Cloth Centre is owned by a member of our team — not routed through a call centre. Your contact will know your seasonal patterns, your colour preferences, your delivery schedule. They'll hold stock for you, flag new lots they think you'll like, and resolve issues themselves.
                </p>
                <p className="lead mt-3" style={{ color: "var(--text)" }}>
                  Sixty-five years on, that hasn't changed. It's the only way we know how to trade.
                </p>
                <p className="trade-note__sign">— Jajoo Family · Kathmandu</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section id="enquiry" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="contact-grid">
            <Reveal>
              <div>
                <div className="chapter"><span>II.</span> Send a brief</div>
                <h2 className="h2 mt-3">
                  Tell us what you're <span className="text-italic text-gradient-cool">looking for.</span>
                </h2>
                <p className="lead mt-3" style={{ fontSize: "1rem" }}>
                  Specifics help us help you. Tell us the category, your target price-point, the quantity, and your delivery date — we'll have a curated swatch set on the way within a working day.
                </p>

                <form className="form mt-5" onSubmit={onSubmit}>
                  <div className="form__row">
                    <div className="field">
                      <label htmlFor="f-name">Your name</label>
                      <input id="f-name" name="name" type="text" placeholder="Your full name" required />
                    </div>
                    <div className="field">
                      <label htmlFor="f-phone">Phone / WhatsApp</label>
                      <input id="f-phone" name="phone" type="tel" placeholder="+977 …" />
                    </div>
                  </div>
                  <div className="form__row">
                    <div className="field">
                      <label htmlFor="f-email">Email</label>
                      <input id="f-email" name="email" type="email" placeholder="you@example.com" required />
                    </div>
                    <div className="field">
                      <label htmlFor="f-company">Business / Boutique</label>
                      <input id="f-company" name="company" type="text" placeholder="Optional" />
                    </div>
                  </div>
                  <div className="form__row">
                    <div className="field">
                      <label htmlFor="f-interest">I'm interested in</label>
                      <select id="f-interest" name="interest" defaultValue="general">
                        <option value="general">General enquiry</option>
                        <option value="suiting">Suiting wholesale</option>
                        <option value="shirting">Shirting wholesale</option>
                        <option value="bridal">Bridal & couture</option>
                        <option value="saree">Sarees</option>
                        <option value="uniform">School / corporate uniforms</option>
                        <option value="dhaka">Dhaka & heritage line</option>
                        <option value="visit">Visit the showroom</option>
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="f-quantity">Quantity / cut</label>
                      <input id="f-quantity" name="quantity" type="text" placeholder="e.g. 200 m, 50 sarees, 1 lot" />
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="f-message">Your brief</label>
                    <textarea id="f-message" name="message" placeholder="Fabric type, target price, season, delivery date — the more detail, the faster we respond." required />
                  </div>

                  <div className="flex flex-wrap gap-2" style={{ alignItems: "center", justifyContent: "space-between" }}>
                    <Magnetic>
                      <button type="submit" className="btn btn-primary">
                        Send brief
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                      </button>
                    </Magnetic>
                    <span className="form__status" style={{ color: "var(--neon-blue)" }}>{status}</span>
                  </div>
                </form>
              </div>
            </Reveal>

            <div>
              <div className="chapter"><span>III.</span> Quick links</div>
              <Stagger delay={0.1} style={{ display: "grid", gap: 14, marginTop: 24 }}>
                <StaggerItem>
                  <div className="info-card">
                    <div className="ic">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                    </div>
                    <div>
                      <h4>Showroom</h4>
                      <p>Jajoo Cloth Centre<br />Indra Chowk · Kathmandu, Nepal</p>
                    </div>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="info-card magenta">
                    <div className="ic">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                    </div>
                    <div>
                      <h4>Phone</h4>
                      <p>
                        <a href={WHATSAPP_TEL}>{WHATSAPP_NUMBER}</a><br />
                        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp the trade desk</a>
                      </p>
                    </div>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="info-card blue">
                    <div className="ic">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                    </div>
                    <div>
                      <h4>Email</h4>
                      <p>
                        <a href="mailto:contact@jajooclothcentre.com">contact@jajooclothcentre.com</a><br />
                        <a href="mailto:wholesale@jajooclothcentre.com">wholesale@jajooclothcentre.com</a>
                      </p>
                    </div>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="info-card">
                    <div className="ic">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" /></svg>
                    </div>
                    <div>
                      <h4>Showroom hours</h4>
                      <p>Sun–Fri · 10:00 — 19:30<br />Saturday · 11:00 — 17:00</p>
                    </div>
                  </div>
                </StaggerItem>
              </Stagger>

              <Reveal delay={0.4}>
                <div className="map-card mt-4">
                  <div className="swatch dhaka" />
                  <div className="map-card__body">
                    <span className="eyebrow gold" style={{ background: "rgba(0,0,0,0.55)", color: "#d8d2bf" }}>Find us</span>
                    <h3 className="h3 mt-3 text-gradient-gold text-italic">
                      In the heart of <br />Indra Chowk.
                    </h3>
                    <p className="lead mt-2" style={{ fontSize: "0.9rem", color: "#c8c5b8" }}>
                      Five minutes from Asan, ten from New Road — the historic textile quarter of Kathmandu.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="chapter"><span>IV.</span> Common questions</div>
              <h2 className="h1">
                A few quick <span className="text-italic text-gradient-flora">answers.</span>
              </h2>
            </div>
          </Reveal>

          <Stagger className="cards-grid" delay={0.1}>
            {FAQS.map((f, i) => (
              <StaggerItem key={i}>
                <article className="card" style={{ height: "100%" }}>
                  <div className="card__num">— FAQ {String(i + 1).padStart(2, "0")}</div>
                  <h3 className="card__title">{f.q}</h3>
                  <p className="card__text">{f.a}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
