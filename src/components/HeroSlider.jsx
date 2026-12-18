import { useEffect, useState } from "react";
import g1 from "../assets/gallery/g1.jpg";
import g2 from "../assets/gallery/g2.jpg";
import g3 from "../assets/gallery/g3.jpg";
import g4 from "../assets/gallery/g4.jpg";

const SLIDES = [
  { img: g1, label: "Residential Interiors", title: "Living spaces made for real life" },
  { img: g2, label: "Modern Apartments", title: "Smart layouts, beautiful finishes" },
  { img: g3, label: "Modular Kitchens", title: "Kitchens designed around your routine" },
  { img: g4, label: "Bedrooms", title: "Calm rooms that feel like your own" },
];

const INTERVAL = 5000;

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % SLIDES.length);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [paused]);

  const go = (step) => setActive((current) => (current + step + SLIDES.length) % SLIDES.length);

  return (
    <>
      <div
        className="hero-slider"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        {SLIDES.map((slide, index) => (
          <img
            key={slide.img}
            className={`page-hero-bg hero-slide ${index === active ? "active" : ""}`}
            src={slide.img}
            alt=""
            aria-hidden={index !== active}
          />
        ))}
      </div>

      <div className="hero-slider-caption" aria-live="polite">
        <span className="hero-slider-count">
          {String(active + 1).padStart(2, "0")} <i>/</i> {String(SLIDES.length).padStart(2, "0")}
        </span>
        <span className="hero-slider-label">{SLIDES[active].label}</span>
        <strong>{SLIDES[active].title}</strong>
      </div>

      <div className="hero-slider-ui" role="group" aria-label="Hero image slider">
        <button className="hero-slider-arrow" onClick={() => go(-1)} aria-label="Previous image">‹</button>
        <div className="hero-slider-dots">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.img}
              className={`hero-dot ${index === active ? "active" : ""}`}
              onClick={() => setActive(index)}
              aria-label={`Show image ${index + 1}: ${slide.label}`}
              aria-current={index === active}
            />
          ))}
        </div>
        <button className="hero-slider-arrow" onClick={() => go(1)} aria-label="Next image">›</button>
      </div>
    </>
  );
}
