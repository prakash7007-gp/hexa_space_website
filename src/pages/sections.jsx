import { Link } from "react-router-dom";
import { SERVICES, WHY, STEPS, TESTIMONIALS, CATS } from "../data";
import { Arrow } from "../components/Layout";
import g1 from "../assets/gallery/g1.jpg";
import g2 from "../assets/gallery/g2.jpg";
import g3 from "../assets/gallery/g3.jpg";
import g4 from "../assets/gallery/g4.jpg";
import g5 from "../assets/gallery/g5.jpg";
import g6 from "../assets/gallery/g6.jpg";
import g7 from "../assets/gallery/g7.jpg";
import g8 from "../assets/gallery/g8.jpg";

const ICONS = {
  h: <><path d="M3 11l9-7 9 7v9H3z" /><path d="M9 20v-6h6v6" /></>,
  c: <><rect x="4" y="3" width="16" height="18" /><path d="M8 7h2M14 7h2M8 11h2M14 11h2M10 21v-5h4v5" /></>,
  k: <><rect x="3" y="4" width="18" height="16" /><path d="M3 10h18M9 10v10M14 14h4" /></>,
  s: <path d="M3 16v-4a3 3 0 013-3h12a3 3 0 013 3v4M5 16v3M19 16v3M3 16h18M6 9V7a2 2 0 012-2h8a2 2 0 012 2v2" />,
  b: <path d="M3 18V8M21 18v-6H3M3 14h18M6 11V9h5v2" />,
  o: <><rect x="3" y="5" width="18" height="11" /><path d="M8 20h8M12 16v4" /></>,
  t: <><circle cx="8" cy="12" r="3" /><path d="M11 12h10M17 12v3M20 12v2" /></>,
  d: <><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></>,
  q: <path d="M12 3l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.3 6.8 19l1-5.8L3.6 9.1l5.8-.8z" />,
  p: <path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3" />,
  e: <><circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 2" /></>,
  u: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 11a3 3 0 100-6M18 14c2 1 3 3 3 6" /></>,
};

export function Icon({ k }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[k] || ICONS.h}</svg>;
}

export function ServicesGrid({ limit, dark = false }) {
  const items = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <div className="grid-4">
      {items.map((s) => (
        <article className="card service-card" data-tilt key={s.title}>
          <span className="card-icon"><Icon k={s.icon} /></span>
          <h3>{s.title}</h3>
          <p>{s.desc}</p>
          <Link className="card-link" to="/contact">Explore More <Arrow /></Link>
        </article>
      ))}
    </div>
  );
}

export function WhyList({ limit }) {
  const items = limit ? WHY.slice(0, limit) : WHY;
  return (
    <div className="why-list">
      {items.map((w, i) => (
        <div className="why-item" data-tilt key={w.title}>
          <span className="why-num">{String(i + 1).padStart(2, "0")}</span>
          <div><h3>{w.title}</h3><p>{w.desc}</p></div>
        </div>
      ))}
    </div>
  );
}

export function ProcessSteps() {
  return (
    <ol className="steps">
      {STEPS.map((s) => (
        <li key={s.num}>
          <span className="step-num">{s.num}</span>
          <div className="step-copy"><h3>{s.title}</h3><p>{s.desc}</p></div>
        </li>
      ))}
    </ol>
  );
}

export function Testimonials() {
  return (
    <div className="testimonials-grid">
      {TESTIMONIALS.map((t) => (
        <blockquote className="quote-card" key={t.name}>
          <div className="stars" aria-label="5 out of 5 stars">
            {[1,2,3,4,5].map(n => <svg key={n} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.8l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 18.87 6.1 21.98l1.13-6.58L2.45 10.74l6.6-.96L12 3.8Z"/></svg>)}
          </div>
          <blockquote><q>{t.quote}</q></blockquote>
          <footer><strong>{t.name}</strong><span>{t.meta}</span></footer>
        </blockquote>
      ))}
    </div>
  );
}

const PROJECT_DATA = [
  { cat: CATS[0], title: "Luxury Residential", location: "Padur, Chennai", img: g1 },
  { cat: CATS[1], title: "Modern Apartments", location: "OMR, Chennai", img: g2 },
  { cat: CATS[2], title: "Modular Kitchens", location: "Chennai", img: g3 },
  { cat: CATS[3], title: "Bedrooms", location: "Chennai", img: g4 },
  { cat: CATS[4], title: "Living Rooms", location: "Padur, Chennai", img: g5 },
  { cat: CATS[5], title: "Commercial", location: "Chennai", img: g6 },
  { cat: CATS[0], title: "Residence Interior", location: "Sholinganallur", img: g7 },
  { cat: CATS[1], title: "Apartment Makeover", location: "Chennai", img: g8 },
];

export function ProjectGrid() {
  return (
    <div className="projects-grid">
      {PROJECT_DATA.map((p) => (
        <article className="project-card" data-tilt key={p.title}>
          <div className="project-media">
            <img src={p.img} alt={`${p.cat} — ${p.title}`} />
            <div className="project-overlay">
              <span className="cat">{p.cat}</span>
              <span className="name">{p.title}</span>
              <span style={{ fontSize: 13, color: "#d9cadc", marginTop: 6 }}>{p.location}</span>
            </div>
          </div>
          <div className="project-meta"><span className="cat">{p.cat}</span><span className="name">{p.title}</span></div>
        </article>
      ))}
    </div>
  );
}

export { PROJECT_DATA };
