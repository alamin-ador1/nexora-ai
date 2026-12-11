import { logoSvg, waSvg, fbSvg } from "../svg.js";
import { WA_LINK, FB_LINK } from "../config.js";

export default function Footer({ openFaq, openTerms }) {
  const pre = fn => e => { e.preventDefault(); fn(); };
  return (
    <footer className="foot"><div className="wrap">
      <div className="fgrid">
        <div className="fbrand">
          <a className="logo" href="#top"><span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: logoSvg("lgf") }} /><span>Nexora <b>AI</b></span></a>
          <p>Premium AI subscriptions in Bangladesh. Activated on your own email, with full warranty.</p>
          <div className="fsoc">
            <a href={WA_LINK} target="_blank" rel="noopener" aria-label="WhatsApp" dangerouslySetInnerHTML={{ __html: waSvg }} />
            <a href={FB_LINK} target="_blank" rel="noopener" aria-label="Facebook" dangerouslySetInnerHTML={{ __html: fbSvg }} />
          </div>
        </div>
        <div className="fcol"><h4>Quick links</h4><a href="#plans">Plans</a><a href="#order">How to buy</a><a href="#faq" onClick={pre(openFaq)}>FAQ</a><a href="#order">Order now</a><a href="#terms" onClick={pre(openTerms)}>Terms &amp; Refund</a></div>
        <div className="fcol" id="contact"><h4>Contact</h4><a href={WA_LINK} target="_blank" rel="noopener">WhatsApp: 01995898170</a><a href={FB_LINK} target="_blank" rel="noopener">Facebook: Nexora AI</a><span>Operated by a UIU EEE student</span></div>
        <div className="fcol"><h4>We accept</h4><div className="fpay"><img src="img/primebank.png?v=1" alt="Prime Bank" /><img src="img/bkash.png?v=2" alt="bKash" /><img src="img/nagad.png?v=2" alt="Nagad" /><img src="img/rocket.png?v=2" alt="Rocket" /><img src="img/upay.png?v=2" alt="Upay" /></div></div>
      </div>
      <div className="fbot"><span>© 2026 Nexora AI. All rights reserved.</span><span>Nexora AI is an independent reseller and is not affiliated with the AI companies whose plans we sell.</span></div>
      <p className="seo">Premium AI subscriptions in Bangladesh, activated on your own email with full warranty. Pay with bKash, Nagad, Rocket, Upay or bank transfer. <span className="bn">বাংলাদেশে সেরা দামে AI সাবস্ক্রিপশন কিনুন।</span></p>
    </div></footer>
  );
}
