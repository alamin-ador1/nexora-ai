import { useEffect, useRef, useState } from "react";
import PlanCard from "./PlanCard.jsx";

// Horizontal plan carousel. Copies of the cards follow the last card, so moving
// forward from the last card slides the first card in from the right (no rewind).
export default function Carousel({ id, items, onOrder, label }) {
  const track = useRef(null);
  const [ready, setReady] = useState(false);   // copies are added after the page loads (keeps prerendered HTML clean)
  const [cur, setCur] = useState(0);
  const n = items.length;
  const hold = useRef(0);

  useEffect(() => { setReady(true); }, []);

  const cards = () => [...track.current.querySelectorAll(".plan")];
  const padL = () => parseFloat(getComputedStyle(track.current).paddingLeft) || 0;
  const pos = i => cards()[i].offsetLeft - padL();
  const nearest = () => { const x = track.current.scrollLeft; let best = 0, bd = 1e9; cards().forEach((c, i) => { const d = Math.abs(pos(i) - x); if (d < bd) { bd = d; best = i; } }); return best; };
  const jump = i => { const t = track.current; t.style.scrollSnapType = "none"; t.scrollLeft = pos(i); requestAnimationFrame(() => { t.style.scrollSnapType = ""; }); };
  const go = i => { i = Math.max(0, Math.min(i, (ready ? 2 * n : n) - 1)); track.current.scrollTo({ left: pos(i), behavior: "smooth" }); };

  useEffect(() => {
    const t = track.current; let raf, settle;
    const onScroll = () => {
      cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setCur(nearest()));
      clearTimeout(settle); settle = setTimeout(() => { const c = nearest(); if (c >= n) jump(c - n); setCur(nearest()); }, 160);
    };
    const onResize = () => { jump(nearest() % n); setCur(nearest()); };
    const touch = () => { hold.current = Date.now() + 15000; };
    t.addEventListener("scroll", onScroll, { passive: true });
    ["pointerdown", "touchstart", "wheel", "keydown", "mouseenter"].forEach(ev => t.addEventListener(ev, touch, { passive: true }));
    addEventListener("resize", onResize);
    // auto-advance every 5s while on screen; pause 15s after the customer touches it
    let seen = false;
    const io = "IntersectionObserver" in window ? new IntersectionObserver(es => { seen = es[0].isIntersecting; }, { threshold: 0.5 }) : null;
    io && io.observe(t);
    const timer = setInterval(() => { if (!seen || document.hidden || Date.now() < hold.current || n < 2) return; go(nearest() + 1); }, 5000);
    return () => { t.removeEventListener("scroll", onScroll); removeEventListener("resize", onResize); io && io.disconnect(); clearInterval(timer); };
  }, [ready, n]);

  const navClick = fn => () => { hold.current = Date.now() + 15000; fn(); };

  return (
    <>
      <div className="plans" id={id} ref={track} style={{ marginTop: 0 }}>
        {items.map(p => <PlanCard key={p.id} p={p} onOrder={onOrder} />)}
        {ready && items.map(p => <PlanCard key={"c-" + p.id} p={p} onOrder={onOrder} clone />)}
      </div>
      <div className="pnav" aria-label={label} hidden={n < 2}>
        <button type="button" className="parr" aria-label="Previous plan" disabled={cur === 0} onClick={navClick(() => go(nearest() - 1))}>‹</button>
        <div className="pdots">{items.map((p, i) => <button key={p.id} type="button" aria-label={`Go to card ${i + 1}`} aria-current={i === cur % n} onClick={navClick(() => go(i))} />)}</div>
        <button type="button" className="parr" aria-label="Next plan" onClick={navClick(() => go(nearest() + 1))}>›</button>
      </div>
    </>
  );
}
