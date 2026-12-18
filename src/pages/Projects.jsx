import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Arrow } from "../components/Layout";
import { CATS } from "../data";
import { PROJECT_DATA } from "./sections";
import g8 from "../assets/gallery/g8.jpg";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const items = useMemo(() => filter === "All" ? PROJECT_DATA : PROJECT_DATA.filter(p => p.cat === filter), [filter]);
  return (
    <>
      <section className="page-hero">
        <img className="page-hero-bg" src={g8} alt="" />
        <div className="page-hero-overlay" />
        <div className="wrap">
          <div className="breadcrumb"><Link to="/">Home</Link><span> / </span><span>Projects</span></div>
          <h1>Featured <span>Projects.</span></h1>
          <p className="lead">A selection of the homes and workplaces we&apos;ve designed and built across Chennai.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="filters" role="group" aria-label="Filter projects">
            {["All", ...CATS].map(c => (
              <button key={c} className={`filter-btn ${filter === c ? "active" : ""}`} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>
          <div className="projects-grid">
            {items.map((p) => (
              <article className="project-card" data-tilt key={p.title + p.location}>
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
        </div>
      </section>

      <section className="section-sm dark hexbg cta-band">
        <div className="wrap">
          <h2 style={{ maxWidth: 820, margin: "0 auto 14px" }}>Your Space Could Be Next.</h2>
          <p className="lead">Let&apos;s create something extraordinary together.</p>
          <Link to="/contact" className="btn gold" style={{ marginTop: 16 }}>Book a Consultation <Arrow /></Link>
        </div>
      </section>
    </>
  );
}
