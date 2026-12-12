import { useEffect, useRef, useState } from "react";
import { WA, PAY, BANK, ORDERS_URL, tk, track } from "../config.js";

const METHODS = [["Bank transfer", "primebank.png?v=1", "Bank"], ["bKash", "bkash.png?v=2", "bKash"], ["Nagad", "nagad.png?v=2", "Nagad"], ["Rocket", "rocket.png?v=2", "Rocket"], ["Upay", "upay.png?v=2", "Upay"]];

function CopyBtn({ value }) {
  const [label, setLabel] = useState("Copy");
  const copy = () => navigator.clipboard.writeText(value).then(() => { setLabel("Copied"); setTimeout(() => setLabel("Copy"), 1500); }).catch(() => setLabel("Copy failed"));
  return <button type="button" data-copy={value} onClick={copy}>{label}</button>;
}

const flash = id => setTimeout(() => { const t = document.getElementById(id); if (!t) return; t.classList.add("flash"); setTimeout(() => t.classList.remove("flash"), 1200); }, 350);

export default function OrderForm({ planId, setPlanId, openTerms, plans }) {
  const [method, setMethod] = useState("Bank transfer");
  const [f, setF] = useState({ name: "", email: "", sender: "", trx: "" });
  const [err, setErr] = useState("");
  const [ready, setReady] = useState(null);   // { text, link } after a valid order
  const totalRef = useRef(null);
  const [shown, setShown] = useState(null);   // animated total (number) while counting
  const lastPrice = useRef(0);

  const p = plans.find(x => x.id === planId);
  const sh = !!p && !!p.shared;
  const bo = !!p && !!p.bankOnly;
  const mth = bo ? "Bank transfer" : method;
  const isB = mth === "Bank transfer";
  const total = p ? tk(p.price) : "Choose a plan";
  const amt = p ? tk(p.price) : "the plan price";

  useEffect(() => { setErr(""); setReady(null); }, [planId, method]);
  useEffect(() => { const el = totalRef.current; if (!el) return; el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }, [total]);
  useEffect(() => {
    if (!p) { lastPrice.current = 0; setShown(null); return; }
    const from = lastPrice.current, to = p.price; lastPrice.current = to;
    if (from === to) { setShown(null); return; }
    let raf; const t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 600), e = 1 - Math.pow(1 - k, 3); setShown(Math.round(from + (to - from) * e)); if (k < 1) raf = requestAnimationFrame(step); else setShown(null); };
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf);
  }, [planId]);

  const set = k => e => { setF({ ...f, [k]: e.target.value }); setReady(null); };

  const submit = e => {
    e.preventDefault();
    const name = f.name.trim(), email = f.email.trim();
    const sender = isB ? f.sender.replace(/[\s-]/g, "") : f.sender.replace(/[\s-]/g, "").replace(/^\+?88/, ""), trx = f.trx.trim().toUpperCase();
    const msg = !p ? "Please choose a plan first." : p.bankOnly && !isB ? "এই প্ল্যানে শুধু Bank transfer এ পেমেন্ট নেওয়া হয়।" : !name ? "Please write your name." : !sh && !/^\S+@\S+\.\S+$/.test(email) ? "Please write a valid email address."
      : isB && !/^\d{6,20}$/.test(sender) ? "যে Account থেকে টাকা পাঠিয়েছেন সেই Account নাম্বার লিখুন (শুধু সংখ্যা)।"
      : mth === "Rocket" && !/^01[3-9]\d{8,9}$/.test(sender) ? "Rocket নাম্বার 11 বা 12 সংখ্যার হতে হবে (01 দিয়ে শুরু)।"
      : !isB && mth !== "Rocket" && !/^01[3-9]\d{8}$/.test(sender) ? "নাম্বার 11 সংখ্যার হতে হবে (01XXXXXXXXX)।"
      : !/^[A-Z0-9\-\/]{4,30}$/.test(trx) ? "সঠিক Transaction ID লিখুন (শুধু অক্ষর ও সংখ্যা)।" : "";
    setErr(msg);
    if (msg) return;
    const text = `Hello Nexora AI, I want to order:\nPlan: ${p.name} ${p.tag}\nDuration: ${p.dur || "1 month"}\nTotal: ${tk(p.price)}\nName: ${name}\n${sh ? "Login: please send me the shared account email & OTP" : "Email: " + email}\nPayment: ${isB ? "Bank transfer, Prime Bank A/C " + BANK.account : mth + " (" + PAY[mth] + ")"}\nSent from: ${sender}\nTrxID: ${trx}`;
    const link = `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
    setReady({ text, link });
    if (ORDERS_URL) {
      try {
        fetch(ORDERS_URL, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" },
          body: JSON.stringify({ plan: `${p.name} ${p.tag}`, duration: p.dur || "1 month", total: tk(p.price), name, email: sh ? "(shared: send login)" : email, payment: mth, sender, trx }) }).catch(() => {});
      } catch (e) {}
    }
    track("generate_lead", "Lead", { content_name: `${p.name} ${p.tag}`, value: p.price, currency: "BDT", payment_method: mth });
    window.location.href = link;
  };

  return (
    <section className="band" id="order" style={{ background: "color-mix(in srgb,var(--blue2) 7%,var(--bg))" }}><div className="wrap">
      <div>
        <h2 className="sec">Order your plan</h2>
        <p className="sub">Three quick steps. Your order comes to us on WhatsApp.</p>
        <div className="qsteps">
          <a href="#step1" onClick={() => flash("step1")}><i>1</i>Choose plan</a><b aria-hidden="true">→</b>
          <a href="#step2" onClick={() => flash("step2")}><i>2</i>Make payment</a><b aria-hidden="true">→</b>
          <a href="#step3" onClick={() => flash("step3")}><i>3</i>Send Transaction ID</a>
        </div>
        <form id="f" noValidate onSubmit={submit}>
          <div className="fstep" id="step1">
            <h3 className="fs"><i>1</i>Plan &amp; your details</h3>
            <label>Plan<select id="plan" value={planId} onChange={e => setPlanId(e.target.value)}>
              <option value="" disabled>Choose a plan</option>
              {plans.map(x => <option key={x.id} value={x.id}>{x.name} {x.tag} ({tk(x.price)} · {x.dur || "1 month"})</option>)}
            </select></label>
            <p style={{ margin: 0, fontWeight: 600 }}>Duration: <span id="dur">{p ? (p.dur || "1 month") : "1 month or 12 months"}</span></p>
            <label>Your name<input id="name" autoComplete="name" placeholder="e.g. Rahim Uddin" value={f.name} onChange={set("name")} /></label>
            <label id="emailBox" hidden={sh}>Email to activate on<input id="email" type="email" autoComplete="email" placeholder="you@gmail.com" value={f.email} onChange={set("email")} /></label>
            <p className="shnote" hidden={!sh}>Shared Account এ আপনার Email লাগবে না। Payment এর পর আমরা WhatsApp এ Login Email ও OTP দিয়ে দেব। মনে রাখবেন: Usage Limit নিয়ে কোনো আপত্তি গ্রহণ করা হবে না।</p>
          </div>
          <div className="fstep" id="step2">
            <h3 className="fs"><i>2</i>Payment</h3>
            <div className="chips" id="chips" role="group" aria-label="Payment method">
              {METHODS.map(([v, img, l]) => <button key={v} type="button" data-m={v} aria-pressed={mth === v} disabled={bo && v !== "Bank transfer"} onClick={() => setMethod(v)}><img src={"img/" + img} alt="" />{l}{v === "Bank transfer" && <em>Best</em>}</button>)}
            </div>
            <p className="bnote bn" hidden={!bo}>এই প্ল্যানে শুধু Bank transfer এ পেমেন্ট নেওয়া হয়।</p>
            <div className="paybox" id="paybox" key={mth}>
              {isB ? <>
                <div className="pbh"><img src="img/primebank.png?v=1" alt="" /><div><b>{BANK.name}</b><small>Bank transfer · send {amt}</small></div></div>
                <div className="bkr"><span>Account no.</span><strong>{BANK.account}</strong><CopyBtn value={BANK.account} /></div>
                <div className="bkr"><span>Account name</span><strong>{BANK.holder}</strong><CopyBtn value={BANK.holder} /></div>
                <div className="bkr"><span>Branch</span><strong>{BANK.branch}</strong><i /></div>
                <div className="bkr"><span>Routing no.</span><strong>{BANK.routing}</strong><CopyBtn value={BANK.routing} /></div>
              </> : <>
                <div className="pbh"><img src={`img/${mth.toLowerCase()}.png?v=2`} alt="" /><div><b>{mth}</b><small>Send Money {amt} · personal number</small></div></div>
                <div className="bkr"><span>{mth} number</span><strong>{PAY[mth]}</strong><CopyBtn value={PAY[mth]} /></div>
                <p className="pbn">Send Money only. Please do not use Cash Out or Payment.</p>
              </>}
            </div>
            <div className="sum"><span>Total to pay</span><b id="total" ref={totalRef} className={p ? "" : "none"}>{shown !== null ? tk(shown) : total}</b></div>
          </div>
          <div className="fstep" id="step3">
            <h3 className="fs"><i>3</i>Confirm your payment</h3>
            <label><span id="senderL">{isB ? "যে Account থেকে টাকা পাঠিয়েছেন" : "যে নাম্বার থেকে টাকা পাঠিয়েছেন"}</span><input id="sender" inputMode="numeric" autoComplete="off" maxLength={24} value={f.sender} onChange={set("sender")}
              placeholder={isB ? "Your bank account number" : mth === "Rocket" ? "11 or 12 digit Rocket number" : "11 digit number, 01XXXXXXXXX"} /></label>
            <label><span id="trxL">{isB ? "Transaction / Reference ID" : "Transaction ID (TrxID)"}</span><input id="trx" autoComplete="off" autoCapitalize="characters" placeholder="e.g. 9BX7K2M4QP" maxLength={24} value={f.trx} onChange={set("trx")} /></label>
            <p className="err" id="err" hidden={!err}>{err}</p>
            <p className="agree bn">অর্ডার দিলে আপনি আমাদের <a href="#terms" onClick={e => { e.preventDefault(); openTerms(); }}>শর্তাবলী ও রিফান্ড নীতি</a> মেনে নিচ্ছেন।</p>
            <button className="btn pri bn" type="submit" style={{ fontSize: 17 }}>অর্ডার কনফার্ম করুন ✓</button>
            <div className="ready" id="ready" hidden={!ready}>
              <p className="bn" style={{ fontWeight: 700, fontSize: 16 }}>✓ আপনার অর্ডার তৈরি! WhatsApp খুলছে, সেখানে শুধু Send চাপুন। WhatsApp না খুললে নিচের বাটনে চাপ দিন।</p>
              <p id="msg" style={{ fontSize: 14, background: "var(--card)", borderRadius: 10, padding: "10px 12px", whiteSpace: "pre-line" }}>{ready && ready.text}</p>
              <a className="btn wa bn" id="walink" href={ready ? ready.link : "#"} target="_blank" rel="noopener" style={{ fontSize: 17 }}>WhatsApp এ অর্ডার পাঠান</a>
              <p className="bn" style={{ fontSize: 13, color: "var(--soft)" }}>WhatsApp না খুললে উপরের লেখাটি কপি করে 01995898170 নাম্বারে পাঠান।</p>
            </div>
          </div>
        </form>
      </div>
    </div></section>
  );
}
