import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { NAV, WA } from "../data";

function Logo() {
  return (
    <Link to="/" className="logo" aria-label="HEXA SPACE home" onClick={() => window.scrollTo(0, 0)}>
      <span className="logo-mark">
        <svg width="34" height="38" viewBox="0 0 34 38" fill="none" stroke="#C6A15B" strokeWidth="1.6">
          <path d="M17 2l14 8v18l-14 8L3 28V10z" />
          <path d="M17 2v34M3 10l28 18M31 10L3 28" strokeOpacity=".5" />
        </svg>
      </span>
      <span className="logo-type">
        <span className="logo-name">HEXA SPACE</span>
        <span className="logo-tag">Interior · Design · Build</span>
      </span>
    </Link>
  );
}

function Arrow() {
  return <svg className="btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5"/></svg>;
}

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  return (
    <header className={`site-header ${solid || open ? "solid" : ""}`}>
      <div className="wrap nav">
        <Logo />
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span style={{ transform: open ? "translateY(3.25px) rotate(45deg)" : "none" }} />
          <span style={{ opacity: open ? 0 : 1 }} />
          <span style={{ transform: open ? "translateY(-3.25px) rotate(-45deg)" : "none" }} />
        </button>
        <nav className={`menu ${open ? "open" : ""}`} aria-label="Main" onClick={() => setOpen(false)}>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === "/"} className={({ isActive }) => `navlink ${isActive ? "active" : ""}`}>
              {n.label}
            </NavLink>
          ))}
          <Link className="btn gold" to="/contact">Get a Free Consultation</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-cta">
          <div>
            <span className="eyebrow">Start a project</span>
            <h2>Ready to Transform Your <span style={{ color: "#C6A15B" }}>Space?</span></h2>
          </div>
          <Link to="/contact" className="btn gold">Book a Consultation <Arrow /></Link>
        </div>
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo" style={{ marginBottom: 16 }}>
              <span className="logo-mark">
                <svg width="34" height="38" viewBox="0 0 34 38" fill="none" stroke="#C6A15B" strokeWidth="1.6">
                  <path d="M17 2l14 8v18l-14 8L3 28V10z" />
                  <path d="M17 2v34M3 10l28 18M31 10L3 28" strokeOpacity=".5" />
                </svg>
              </span>
              <span className="logo-type">
                <span className="logo-name">HEXA SPACE</span>
                <span className="logo-tag">Interior · Design · Build</span>
              </span>
            </div>
            <p>Interior design and turnkey execution for homes and workplaces in Chennai — from concept to handover.</p>
            <div className="socials">
              {[["IG", "Instagram"], ["FB", "Facebook"], ["in", "LinkedIn"], ["YT", "YouTube"]].map(([s, n]) => (
                <a key={n} href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label={n}>{s}</a>
              ))}
            </div>
          </div>
          <div>
            <h4>Company</h4>
            <ul>{NAV.filter(n => n.to !== "/").map(n => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><Link to="/services">Residential Interiors</Link></li>
              <li><Link to="/services">Commercial Interiors</Link></li>
              <li><Link to="/services">Modular Kitchens</Link></li>
              <li><Link to="/services">Turnkey Solutions</Link></li>
            </ul>
          </div>
          <div>
            <h4>Visit / Contact</h4>
            <ul>
              <li>+91 99622 26254</li>
              <li><a href="mailto:ceo@hexa-space.in">ceo@hexa-space.in</a></li>
              <li>#1/140, Above Apollo Pharmacy, Padur, OMR, Chennai – 603103.</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="copy">© {new Date().getFullYear()} HEXA SPACE. All rights reserved.</div>
    </footer>
  );
}

export function FloatingWA() {
  return <a className="float-wa" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">Chat</a>;
}

export function ScrollToTop() {
  const [path] = useState(() => window.location.pathname);
  useEffect(() => { window.scrollTo(0, 0); }, [path]);
  return null;
}

export { Logo, Arrow };
