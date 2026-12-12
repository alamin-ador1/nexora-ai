import { useCallback, useEffect, useRef, useState } from "react";
import { plans as allPlans } from "./data/plans.js";
import { track, WA_LINK, FB_LINK } from "./config.js";
import { waSvg, fbSvg } from "./svg.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Carousel from "./components/Carousel.jsx";
import PlanCard from "./components/PlanCard.jsx";
import OrderForm from "./components/OrderForm.jsx";
import Footer from "./components/Footer.jsx";
import FaqDialog from "./components/FaqDialog.jsx";

// plan sections, in page order (plans pick their section with "cat" in data/plans.js)
const SECTIONS = [
  { id: "plans", cat: "chatgpt", title: "ChatGPT", sub: "ChatGPT Plus ও Go · 1 মাসের প্ল্যান · Full Warranty সহ" },
  { id: "claude", cat: "claude", title: "Claude", sub: "Claude Pro, Max ও 1 বছরের প্ল্যান · Full Warranty সহ" },
  { id: "grok", cat: "grok", title: "Grok AI", sub: "Grok Plus · 1 মাসের প্ল্যান · Full Warranty সহ" },
  { id: "ytsec", cat: "youtube", title: "YouTube Premium", sub: "বিজ্ঞাপন ছাড়া YouTube · 1 মাসের প্ল্যান · Full Warranty সহ" }
];

// plans with an "until" date disappear after that date
const plans = allPlans.filter(p => !p.until || new Date(p.until).getTime() >= Date.now());

export default function App() {
  const [planId, setPlanId] = useState("");
  const dlg = useRef(null);

  const order = useCallback(id => {
    setPlanId(id);
    const p = plans.find(x => x.id === id);
    if (p) track("select_item", "AddToCart", { content_name: `${p.name} ${p.tag}`, value: p.price, currency: "BDT" });
  }, []);

  const openFaq = useCallback(() => { const d = dlg.current; if (d && !d.open) { if (d.showModal) d.showModal(); else d.setAttribute("open", ""); } }, []);
  const closeFaq = useCallback(() => { const d = dlg.current; if (d) d.close ? d.close() : d.removeAttribute("open"); }, []);
  const openTerms = useCallback(() => { openFaq(); const t = document.getElementById("terms"); t.open = true; setTimeout(() => t.scrollIntoView({ behavior: "smooth", block: "start" }), 60); }, [openFaq]);

  // #faq / #terms links open the popup
  useEffect(() => {
    const fromHash = () => { if (location.hash === "#terms") openTerms(); else if (location.hash === "#faq") openFaq(); };
    fromHash(); addEventListener("hashchange", fromHash);
    return () => removeEventListener("hashchange", fromHash);
  }, [openFaq, openTerms]);

  // sections and cards slide in as they scroll into view
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const groups = [".sec", ".sub", ".fstep", ".fbrand", ".fcol"];
    const vh = innerHeight;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target; io.unobserve(el); el.classList.add("in");
      setTimeout(() => el.classList.remove("rv", "in"), 900 + parseFloat(el.style.getPropertyValue("--d") || 0) * 1000);
    }), { rootMargin: "0px 0px -8% 0px" });
    groups.forEach(sel => document.querySelectorAll(sel).forEach(el => {
      if (el.closest(".hero") || el.getBoundingClientRect().top < vh || getComputedStyle(el.parentElement).overflowX === "auto") return;
      const sib = [...el.parentElement.children].filter(x => x.matches(sel)).indexOf(el);
      el.style.setProperty("--d", (Math.min(sib, 6) * 0.08).toFixed(2) + "s");
      el.classList.add("rv"); io.observe(el);
    }));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Header openFaq={openFaq} />
      <Hero />
      {SECTIONS.map(sec => {
        const items = plans.filter(p => p.cat === sec.cat);
        if (!items.length) return null;
        return (
          <section className="band psec" id={sec.id} key={sec.id}><div className="wrap">
            <h2 className="sec">{sec.title}</h2>
            <p className="sub bn">{sec.sub}</p>
            <div className={"plans pgrid n" + Math.min(items.length, 3)}>{items.map(p => <PlanCard key={p.id} p={p} onOrder={order} />)}</div>
          </div></section>
        );
      })}
      <section className="band" id="creator"><div className="wrap">
        <h2 className="sec">AI Video &amp; Voice</h2>
        <p className="sub bn">Fliki AI ও ElevenLabs · 1 মাসের প্ল্যান · Full Warranty সহ</p>
        <Carousel id="plans2" items={plans.filter(p => p.cat === "creator")} onOrder={order} label="Creator plan carousel controls" />
      </div></section>
      <OrderForm planId={planId} setPlanId={setPlanId} openTerms={openTerms} plans={plans} />
      <Footer openFaq={openFaq} openTerms={openTerms} />
      <FaqDialog ref={dlg} close={closeFaq} />
      <a className="fbfab" href={FB_LINK} target="_blank" rel="noopener" aria-label="Facebook page" style={{ color: "#fff" }} dangerouslySetInnerHTML={{ __html: fbSvg }} />
      <a className="wafab" href={WA_LINK} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" style={{ color: "#fff" }} dangerouslySetInnerHTML={{ __html: waSvg }} />
    </>
  );
}
