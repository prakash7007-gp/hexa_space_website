import { Link } from "react-router-dom";
import { ServicesGrid, WhyList, ProcessSteps, Testimonials } from "./sections";
import { Arrow } from "../components/Layout";
import g1 from "../assets/gallery/g1.jpg";
import g2 from "../assets/gallery/g2.jpg";
import g3 from "../assets/gallery/g3.jpg";
import g4 from "../assets/gallery/g4.jpg";
import g5 from "../assets/gallery/g5.jpg";
import g6 from "../assets/gallery/g6.jpg";

const HERO = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=80";

export default function Home() {
  return (
    <>
      <section className="page-hero home hexbg">
        <img className="page-hero-bg" src={HERO} alt="" />
        <div className="page-hero-overlay" />
        <div className="wrap">
          <span className="eyebrow">Interior · Design · Build · Chennai</span>
          <h1>Transforming Spaces Into <span>Extraordinary</span> Experiences.</h1>
          <p className="lead">From thoughtful design to flawless execution, HEXA SPACE brings your dream interiors to life — beautifully, honestly, and on time.</p>
          <div className="hero-actions">
            <Link className="btn gold" to="/projects">Explore Our Projects <Arrow /></Link>
            <Link className="btn line" to="/contact">Get a Free Consultation</Link>
          </div>
          <div className="hero-points">
            <span>Chennai</span><i className="dot" /><span>Residential &amp; Commercial</span><i className="dot" /><span>Design to Handover</span>
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap grid-2">
          <div className="about-wrap">
            <div className="photo about-photo"><img src={g1} alt="Living room, Padur residence" /></div>
            <div className="photo about-inset"><img src={g4} alt="Interior detail by HEXA SPACE" /></div>
            <div className="about-badge"><strong>Design &amp; Build</strong><span>One accountable team from first sketch to handover</span></div>
          </div>
          <div>
            <span className="eyebrow">About HEXA SPACE</span>
            <h2>Designing Spaces. Building Dreams.</h2>
            <p className="lead">HEXA SPACE is a professional interior design and build company. We plan, design and execute homes and workplaces that work hard every day and look beautiful doing it.</p>
            <p>One team handles the drawings, the materials and the site work, so what you approve in the design is what you receive at handover.</p>
            <div className="values">
              <div><b>Function first</b>Layouts that fit how you live.</div>
              <div><b>Honest materials</b>Quality you can check.</div>
              <div><b>One accountable team</b>Design through handover.</div>
            </div>
            <div style={{ marginTop: 28 }}><Link className="btn outline" to="/about">More About Us <Arrow /></Link></div>
          </div>
        </div>
      </section>

      <section className="section dark hexbg">
        <div className="wrap">
          <div className="section-head center">
            <div>
              <span className="eyebrow">What We Do</span>
              <h2>Our Services</h2>
              <p className="lead">Complete interior solutions for homes and businesses, from a single room to a full turnkey build.</p>
            </div>
          </div>
          <ServicesGrid limit={4} />
          <div className="center" style={{ marginTop: 36 }}><Link className="btn line" to="/services">View All Services <Arrow /></Link></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Featured Work</span>
              <h2>Spaces We&apos;re Proud Of</h2>
            </div>
            <p className="lead">A glimpse of the homes and workplaces we&apos;ve designed and built across Chennai.</p>
          </div>
          <div className="grid-3">
            {[g2, g3, g5].map((img, i) => (
              <Link className="project-card" data-tilt to="/projects" key={i}>
                <div className="project-media"><img src={img} alt="HEXA SPACE project" /></div>
              </Link>
            ))}
          </div>
          <div className="center" style={{ marginTop: 34 }}><Link className="btn outline" to="/projects">See All Projects <Arrow /></Link></div>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap why-grid">
          <div>
            <span className="eyebrow">Why HEXA SPACE?</span>
            <h2>A Team You Can Trust</h2>
            <p className="lead">We bring design sense, material knowledge and disciplined execution together — so your project is in safe hands from start to finish.</p>
            <Link className="btn gold" to="/contact" style={{ marginTop: 12 }}>Get a Free Consultation <Arrow /></Link>
          </div>
          <WhyList limit={4} />
        </div>
      </section>

      <section className="section dark hexbg">
        <div className="wrap">
          <div className="section-head center">
            <div>
              <span className="eyebrow">How We Work</span>
              <h2>Our Work Process</h2>
              <p className="lead">A clear step-by-step process that keeps you informed and makes building your space easy.</p>
            </div>
          </div>
          <ProcessSteps />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head center"><div><span className="eyebrow">Client Stories</span><h2>What Our Clients Say</h2></div></div>
          <Testimonials />
          <p className="note center">Sample testimonials. Replace with verified client feedback before launch.</p>
        </div>
      </section>

      <section className="section-sm dark hexbg cta-band">
        <div className="wrap">
          <span className="eyebrow">Start your project</span>
          <h2 style={{ maxWidth: 900, margin: "0 auto 16px" }}>Let&apos;s Create A Space That Reflects <span style={{ color: "#C6A15B" }}>You.</span></h2>
          <p className="lead">Tell us about your space and vision. We&apos;ll take it from there.</p>
          <Link to="/contact" className="btn gold" style={{ marginTop: 18 }}>Book Your Consultation <Arrow /></Link>
        </div>
      </section>
    </>
  );
}
