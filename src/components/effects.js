import { useEffect } from "react";

/* Adds pointer-follow 3D tilt to cards and parallax depth to page heroes.
   Skipped on touch devices and when the user prefers reduced motion. */
export function use3DEffects(pathname) {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return undefined;

    const cleanups = [];

    document.querySelectorAll(".page-hero").forEach((hero) => {
      let px = 0;
      let py = 0;
      let scrollY = 0;
      let frame = 0;

      const apply = () => {
        frame = 0;
        hero.style.setProperty("--hx", `${px.toFixed(1)}px`);
        hero.style.setProperty("--hy", `${py.toFixed(1)}px`);
        hero.style.setProperty("--hs", `${scrollY.toFixed(1)}px`);
      };
      const schedule = () => {
        if (!frame) frame = window.requestAnimationFrame(apply);
      };
      const onMove = (event) => {
        const rect = hero.getBoundingClientRect();
        px = ((event.clientX - rect.left) / rect.width - 0.5) * 34;
        py = ((event.clientY - rect.top) / rect.height - 0.5) * 20;
        schedule();
      };
      const onLeave = () => {
        px = 0;
        py = 0;
        schedule();
      };
      const onScroll = () => {
        scrollY = Math.min(window.scrollY, 600) * 0.09;
        schedule();
      };

      hero.addEventListener("pointermove", onMove);
      hero.addEventListener("pointerleave", onLeave);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      cleanups.push(() => {
        hero.removeEventListener("pointermove", onMove);
        hero.removeEventListener("pointerleave", onLeave);
        window.removeEventListener("scroll", onScroll);
        if (frame) window.cancelAnimationFrame(frame);
        hero.style.removeProperty("--hx");
        hero.style.removeProperty("--hy");
        hero.style.removeProperty("--hs");
      });
    });

    document.querySelectorAll("[data-tilt]").forEach((card) => {
      let rx = 0;
      let ry = 0;
      let gx = 50;
      let gy = 50;
      let frame = 0;

      const apply = () => {
        frame = 0;
        card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        card.style.setProperty("--gx", `${gx.toFixed(1)}%`);
        card.style.setProperty("--gy", `${gy.toFixed(1)}%`);
      };
      const schedule = () => {
        if (!frame) frame = window.requestAnimationFrame(apply);
      };
      const onMove = (event) => {
        const rect = card.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width;
        const ny = (event.clientY - rect.top) / rect.height;
        rx = (0.5 - ny) * 11;
        ry = (nx - 0.5) * 11;
        gx = nx * 100;
        gy = ny * 100;
        schedule();
      };
      const onLeave = () => {
        rx = 0;
        ry = 0;
        gx = 50;
        gy = 50;
        schedule();
      };

      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
        if (frame) window.cancelAnimationFrame(frame);
        card.style.removeProperty("--rx");
        card.style.removeProperty("--ry");
        card.style.removeProperty("--gx");
        card.style.removeProperty("--gy");
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);
}
