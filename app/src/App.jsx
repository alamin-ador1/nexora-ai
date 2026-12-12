import { useCallback, useEffect, useRef, useState } from "react";
import { plans as allPlans } from "./data/plans.js";
import { track, WA_LINK, FB_LINK } from "./config.js";
import { waSvg, fbSvg } from "./svg.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import PlansSection from "./components/PlansSection.jsx";
import Effects from "./components/Effects.jsx";
import OrderForm from "./components/OrderForm.jsx";
import Footer from "./components/Footer.jsx";
import FaqDialog from "./components/FaqDialog.jsx";

// services shown as tiles in "Our plans" (plans pick their service with "cat" in data/plans.js)
const GROUPS = [
  { id: "chatgpt", cat: "chatgpt", title: "ChatGPT", short: "Plus ও Go", sub: "1 মাসের প্ল্যান" },
  { id: "claude", cat: "claude", title: "Claude", short: "Pro, Max ও 1 বছরের প্ল্যান", sub: "1 মাস ও 1 বছরের প্ল্যান" },
  { id: "grok", cat: "grok", title: "Grok AI", short: "Grok Plus + X Premium", sub: "1 মাসের প্ল্যান" },
  { id: "youtube", cat: "youtube", title: "YouTube Premium", short: "বিজ্ঞাপন ছাড়া YouTube", sub: "1 মাসের প্ল্যান" },
  { id: "fliki", cat: "fliki", title: "Fliki AI", short: "লেখা থেকে AI ভিডিও", sub: "1 মাসের প্ল্যান" },
  { id: "elevenlabs", cat: "elevenlabs", title: "ElevenLabs", short: "AI ভয়েস ও ডাবিং", sub: "1 মাসের প্ল্যান" }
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
    if (!("IntersectionObserver" in window)) return;
    const groups = [".sec", ".sub", ".ptile", ".fstep", ".fbrand", ".fcol"];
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
      <Effects />
      <Header openFaq={openFaq} />
      <Hero />
      <PlansSection groups={GROUPS} plans={plans} onOrder={order} />
      <OrderForm planId={planId} setPlanId={setPlanId} openTerms={openTerms} plans={plans} />
      <Footer openFaq={openFaq} openTerms={openTerms} />
      <FaqDialog ref={dlg} close={closeFaq} />
      <a className="fbfab" href={FB_LINK} target="_blank" rel="noopener" aria-label="Facebook page" style={{ color: "#fff" }} dangerouslySetInnerHTML={{ __html: fbSvg }} />
      <a className="wafab" href={WA_LINK} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" style={{ color: "#fff" }} dangerouslySetInnerHTML={{ __html: waSvg }} />
    </>
  );
}
