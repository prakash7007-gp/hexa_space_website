import { useState } from "react";
import { WA, PHONE, EMAIL, ADDRESS, MAPQ, MAPLINK, SERVICES } from "../data";

function Icon({ path }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">{path}</svg>;
}

const phoneIcon = <path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.1 10a16 16 0 0 0 5.9 5.9l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z" stroke="currentColor" strokeWidth="1.5" />;
const mailIcon = <><path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="1.5"/><path d="m22 7-9.4 6.5a1 1 0 0 1-1.2 0L2 7" stroke="currentColor" strokeWidth="1.5"/></>;
const webIcon = <><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z" stroke="currentColor" strokeWidth="1.5"/></>;
const pinIcon = <><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" stroke="currentColor" strokeWidth="1.5"/><circle cx="12" cy="10" r="2.7" stroke="currentColor" strokeWidth="1.5"/></>;

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: SERVICES[0].title, msg: "" });
  const [sent, setSent] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const submit = e => {
    e.preventDefault();
    const text = `Hello HEXA SPACE,\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nService: ${form.service}\n\nProject details:\n${form.msg}`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  };
  return (
    <>
      <section className="page-hero dark hexbg" style={{ minHeight: "44vh" }}>
        <div className="wrap">
          <div className="breadcrumb"><span style={{ color: "#e7d2a2" }}>Home</span><span> / </span><span>Contact Us</span></div>
          <h1>Contact <span>Us.</span></h1>
          <p className="lead">Tell us about your space. We&apos;ll help you take the first step.</p>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap contact-grid">
          <div>
            <span className="eyebrow">Get In Touch</span>
            <h2>Let&apos;s Talk About Your Space</h2>
            <p className="lead">Visit our studio, call, email or message us on WhatsApp. We&apos;re here to help.</p>

            <div className="contact-person">
              <div className="label">Contact person</div>
              <div className="name">Radhakrishnan</div>
              <div className="role">CEO, HEXA SPACE</div>
            </div>

            <div className="contact-list">
              <a className="contact-row" href={`tel:${PHONE.replace(/\s/g, "")}`}>
                <span className="contact-row-icon"><Icon path={phoneIcon} /></span>
                <span><span className="contact-row-label">Phone</span><span className="contact-row-value">{PHONE}</span></span>
              </a>
              <a className="contact-row" href={`mailto:${EMAIL}`}>
                <span className="contact-row-icon"><Icon path={mailIcon} /></span>
                <span><span className="contact-row-label">Email</span><span className="contact-row-value">{EMAIL}</span></span>
              </a>
              <a className="contact-row" href="https://www.hexa-space.in" target="_blank" rel="noreferrer">
                <span className="contact-row-icon"><Icon path={webIcon} /></span>
                <span><span className="contact-row-label">Website</span><span className="contact-row-value">www.hexa-space.in</span></span>
              </a>
              <a className="contact-row" href={MAPLINK} target="_blank" rel="noreferrer">
                <span className="contact-row-icon"><Icon path={pinIcon} /></span>
                <span><span className="contact-row-label">Address / Studio</span><span className="contact-row-value">{ADDRESS}</span></span>
              </a>
            </div>

            <div className="quick-actions">
              <a className="quick-btn wa" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">WhatsApp</a>
              <a className="quick-btn" href={`tel:${PHONE.replace(/\s/g, "")}`}>Call now</a>
              <a className="quick-btn" href={`mailto:${EMAIL}`}>Email us</a>
              <a className="quick-btn" href={MAPLINK} target="_blank" rel="noreferrer">Get directions</a>
            </div>

            <iframe title="HEXA SPACE location" loading="lazy" src={MAPQ} style={{ width: "100%", height: 230, border: 0, marginTop: 26 }} referrerPolicy="no-referrer-when-downgrade" />
          </div>

          <div className="form-wrap">
            <h3>Book Your Consultation</h3>
            <p className="sub">Fill the form below and we&apos;ll open WhatsApp with your enquiry ready to send.</p>
            <form className="form" onSubmit={submit}>
              <div className="form-row">
                <div className="field"><label htmlFor="n">Your name</label><input id="n" required autoComplete="name" value={form.name} onChange={set("name")} placeholder="Full name" /></div>
                <div className="field"><label htmlFor="p">Phone number</label><input id="p" type="tel" required autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder="+91 ..." /></div>
              </div>
              <div className="field"><label htmlFor="e">Email address</label><input id="e" type="email" autoComplete="email" value={form.email} onChange={set("email")} placeholder="you@example.com" /></div>
              <div className="field"><label htmlFor="s">Service needed</label><select id="s" value={form.service} onChange={set("service")}>{SERVICES.map(s => <option key={s.title}>{s.title}</option>)}<option>Other</option></select></div>
              <div className="field"><label htmlFor="m">Tell us about your space</label><textarea id="m" rows="4" value={form.msg} onChange={set("msg")} placeholder="Location, type of space, size, timeline, or anything you'd like us to know..." /></div>
              <button className="btn gold" type="submit">Send Enquiry on WhatsApp</button>
              <p className="form-note">Your details are sent through WhatsApp to +91 99622 26254. No backend required.</p>
              {sent && <p className="form-msg" role="status">Opening WhatsApp with your enquiry. Press send there to reach us.</p>}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
