import { Link } from "react-router-dom";
import { Arrow } from "../components/Layout";
import { WhyList, ProcessSteps } from "./sections";
import g1 from "../assets/gallery/g1.jpg";
import g4 from "../assets/gallery/g4.jpg";
import g7 from "../assets/gallery/g7.jpg";

export default function About() {
  return (
    <>
      <section className="page-hero">
        <img className="page-hero-bg" src={g7} alt="" />
        <div className="page-hero-overlay" />
        <div className="wrap">
          <div className="breadcrumb"><Link to="/">Home</Link><span> / </span><span>About Us</span></div>
          <h1>Designing Spaces. <span>Building Dreams.</span></h1>
          <p className="lead">Professional interior design and build company serving Chennai and surrounding areas.</p>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap grid-2">
          <div className="about-wrap">
            <div className="photo about-photo"><img src={g1} alt="Living room designed by HEXA SPACE" /></div>
            <div className="photo about-inset"><img src={g4} alt="Interior detail" /></div>
          </div>
          <div>
            <span className="eyebrow">Who We Are</span>
            <h2>One Team. One Vision. Beautiful Results.</h2>
            <p className="lead">HEXA SPACE is a professional interior design and build company. We plan, design and execute homes and workplaces that work hard every day and look beautiful doing it.</p>
            <p>Our approach is simple: listen carefully, design thoughtfully, build honestly. We coordinate the drawings, materials and site work under one roof, so what you approve in the design is exactly what you receive at handover.</p>
            <p>Located in Padur, OMR, Chennai, we work with homeowners, builders and businesses across the city.</p>
            <div className="values">
              <div><b>Function first</b>Layouts that fit how you live.</div>
              <div><b>Honest materials</b>Quality you can check.</div>
              <div><b>One accountable team</b>Design through handover.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap why-grid">
          <div>
            <span className="eyebrow">Why Choose Us</span>
            <h2>Built On Trust And Detail</h2>
            <p className="lead">We combine creative design with disciplined execution, keeping you informed and involved at every stage.</p>
            <Link className="btn gold" to="/contact" style={{ marginTop: 10 }}>Work With Us <Arrow /></Link>
          </div>
          <WhyList />
        </div>
      </section>

      <section className="section-sm dark hexbg">
        <div className="wrap">
          <div className="section-head center"><div><span className="eyebrow">Our Method</span><h2>How We Work</h2></div></div>
          <ProcessSteps />
        </div>
      </section>
    </>
  );
}
