import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { WHATSAPP_NUMBER, WHATSAPP_TEL, WHATSAPP_URL } from "./WhatsAppFab";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="nav__brand" style={{ position: "static" }}>
              <Logo size="1k" alt="" />
              <span className="nav__brand-text">
                Jajoo
                <small>Cloth Centre · NP</small>
              </span>
            </Link>
            <p>
              Kathmandu's heritage textile house since 1961 — mill-direct suiting, shirting, sarees, bridal couture and Dhaka weaves. Sixty-five years, three generations, all 7 provinces of Nepal.
            </p>
          </div>

          <div className="footer__col">
            <h4>Explore</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/products">Products</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer__col">
            <h4>Categories</h4>
            <Link to="/products">Suiting</Link>
            <Link to="/products">Shirting</Link>
            <Link to="/products">Sarees</Link>
            <Link to="/products">Bridal Couture</Link>
            <Link to="/products">Dhaka & Heritage</Link>
          </div>
          <div className="footer__col">
            <h4>Visit</h4>
            <a href="https://maps.google.com/?q=Indra+Chowk,+Kathmandu" target="_blank" rel="noreferrer">Indra Chowk · Kathmandu</a>
            <a href={WHATSAPP_TEL}>{WHATSAPP_NUMBER}</a>
            <a href="mailto:contact@jajooclothcentre.com">contact@jajooclothcentre.com</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} Jajoo Cloth Centre · All rights reserved</span>
          <span className="pulse">Stitching since 1961</span>
          <span>Crafted in Kathmandu</span>
        </div>
      </div>
    </footer>
  );
}
