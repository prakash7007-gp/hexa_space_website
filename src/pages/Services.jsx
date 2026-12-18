import { Link } from "react-router-dom";
import { Arrow } from "../components/Layout";
import { ServicesGrid, ProcessSteps, Testimonials } from "./sections";

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <img className="page-hero-bg" src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=80" alt="" />
        <div className="page-hero-overlay" />
        <div className="wrap">
          <div className="breadcrumb"><Link to="/">Home</Link><span> / </span><span>Services</span></div>
          <h1>Complete Interior <span>Solutions.</span></h1>
          <p className="lead">From a single room to a full turnkey build — design, materials and execution under one roof.</p>
        </div>
      </section>

      <section className="section dark hexbg">
        <div className="wrap">
          <div className="section-head center">
            <div>
              <span className="eyebrow">What We Do</span>
              <h2>Our Services</h2>
              <p className="lead">Thoughtful solutions for homes, offices and commercial spaces across Chennai.</p>
            </div>
          </div>
          <ServicesGrid />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head center">
            <div><span className="eyebrow">Our Process</span><h2>From Idea To Handover</h2><p className="lead">A clear process that keeps you informed and makes building your space easy.</p></div>
          </div>
          <ProcessSteps />
        </div>
      </section>

      <section className="section cream">
        <div className="wrap">
          <div className="section-head center"><div><span className="eyebrow">Client Stories</span><h2>What Our Clients Say</h2></div></div>
          <Testimonials />
          <p className="note center">Sample testimonials. Replace with verified client feedback before launch.</p>
        </div>
      </section>

      <section className="section-sm dark hexbg cta-band">
        <div className="wrap">
          <h2 style={{ maxWidth: 820, margin: "0 auto 14px" }}>Have A Project In Mind?</h2>
          <p className="lead">Let&apos;s design a space that works beautifully for you.</p>
          <Link to="/contact" className="btn gold" style={{ marginTop: 16 }}>Book a Consultation <Arrow /></Link>
        </div>
      </section>
    </>
  );
}
