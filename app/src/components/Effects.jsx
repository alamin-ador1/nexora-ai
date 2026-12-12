import { useEffect, useRef } from "react";

// Page-wide motion: scroll progress bar, back-to-top button, button ripples,
// 3D tilt on plan tiles and a light that follows the mouse in the hero.
export default function Effects() {
  const bar = useRef(null), top = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      if (top.current) top.current.classList.toggle("show", scrollY > 600);
    };
    onScroll(); addEventListener("scroll", onScroll, { passive: true });

    // ripple on buttons and tiles
    const ripple = e => {
      const el = e.target.closest(".btn, .ptile, .parr, .chips button");
      if (!el || el.disabled) return;
      const r = el.getBoundingClientRect(), s = document.createElement("span"), d = Math.max(r.width, r.height) * 2;
      s.className = "ripple"; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      // the ripple lives in its own clipped layer, so badges that stick out of the button (like "Best") stay visible
      const box = document.createElement("span"); box.className = "ripple-box"; box.appendChild(s);
      el.appendChild(box); setTimeout(() => box.remove(), 650);
    };
    addEventListener("pointerdown", ripple);

    // tilt + hero light (mouse only)
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const move = e => {
      const t = e.target.closest && e.target.closest(".ptile");
      document.querySelectorAll(".ptile.tilt").forEach(x => { if (x !== t) { x.classList.remove("tilt"); x.style.removeProperty("--rx"); x.style.removeProperty("--ry"); } });
      if (t) { const r = t.getBoundingClientRect(); t.classList.add("tilt"); t.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 12 + "deg"); t.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 10 + "deg"); t.style.setProperty("--mx", (e.clientX - r.left) + "px"); t.style.setProperty("--my", (e.clientY - r.top) + "px"); }
      const hero = document.querySelector(".hero");
      if (hero) { const r = hero.getBoundingClientRect(); if (e.clientY >= r.top && e.clientY <= r.bottom) { hero.style.setProperty("--lx", e.clientX - r.left + "px"); hero.style.setProperty("--ly", e.clientY - r.top + "px"); hero.classList.add("lit"); } else hero.classList.remove("lit"); }
    };
    if (fine) addEventListener("pointermove", move, { passive: true });
    return () => { removeEventListener("scroll", onScroll); removeEventListener("pointerdown", ripple); removeEventListener("pointermove", move); };
  }, []);

  return (
    <>
      <div className="sprog" aria-hidden="true"><i ref={bar} /></div>
      <a className="totop" href="#top" ref={top} aria-label="Back to top">↑</a>
    </>
  );
}
