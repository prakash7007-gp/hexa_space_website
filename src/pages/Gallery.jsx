import { useState } from "react";
import { Link } from "react-router-dom";
import { Arrow } from "../components/Layout";
import { PROJECT_DATA } from "./sections";
import { CATS } from "../data";

export default function Gallery() {
  const [active, setActive] = useState(null);
  const groups = CATS.map(c => ({ cat: c, items: PROJECT_DATA.filter(p => p.cat === c) }));
  return (
    <>
      <section className="page-hero">
        <img className="page-hero-bg" src={PROJECT_DATA[4].img} alt="" />
        <div className="page-hero-overlay" />
        <div className="wrap">
          <div className="breadcrumb"><Link to="/">Home</Link><span> / </span><span>Gallery</span></div>
          <h1>Visual <span>Inspiration.</span></h1>
          <p className="lead">Browse our work by space type — from luxury residences and modern apartments to kitchens, bedrooms and commercial interiors.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {groups.map((g) => (
            <div key={g.cat} style={{ marginBottom: 56 }}>
              <div className="section-head" style={{ marginBottom: 24 }}>
                <div><span className="eyebrow">Collection</span><h2 style={{ fontSize: "clamp(1.8rem,3vw,2.6rem)", marginBottom: 0 }}>{g.cat}</h2></div>
              </div>
              <div className={g.items.length > 2 ? "grid-3" : "grid-2"}>
                {g.items.map(p => (
                  <figure className="project-card" data-tilt key={p.title} style={{ margin: 0 }}>
                    <button className="project-media" style={{ width: "100%", border: 0, padding: 0, background: "none", cursor: "zoom-in" }} onClick={() => setActive(p)} aria-label={`View ${p.title}`}>
                      <img src={p.img} alt={`${p.cat} — ${p.title}`} />
                    </button>
                    <figcaption className="project-meta"><span className="cat">{p.location}</span><span className="name">{p.title}</span></figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {active && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)}>
          <div className="lightbox-inner" onClick={e => e.stopPropagation()}>
            <img src={active.img} alt={`${active.cat} — ${active.title}`} />
            <div className="lightbox-cap"><strong>{active.title}</strong><span>{active.cat} · {active.location}</span></div>
            <button className="lightbox-close" aria-label="Close" onClick={() => setActive(null)}>✕</button>
          </div>
        </div>
      )}

      <section className="section-sm dark hexbg cta-band">
        <div className="wrap">
          <h2 style={{ maxWidth: 820, margin: "0 auto 14px" }}>Love What You See?</h2>
          <p className="lead">Let&apos;s design a space just for you.</p>
          <Link to="/contact" className="btn gold" style={{ marginTop: 16 }}>Book a Consultation <Arrow /></Link>
        </div>
      </section>
    </>
  );
}
