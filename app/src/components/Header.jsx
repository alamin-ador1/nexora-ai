import { logoSvg } from "../svg.js";

export default function Header({ openFaq }) {
  return (
    <header><div className="nav">
      <a className="logo" href="#top"><span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: logoSvg("lg") }} /><span>Nexora <b>AI</b></span></a>
      <nav><a href="#plans">Plans</a><a href="#ytsec">YouTube</a><a href="#creator">Video &amp; Voice</a><a href="#why">Why us</a><a href="#order">How to buy</a><a href="#faq" onClick={e => { e.preventDefault(); openFaq(); }}>FAQ</a><a href="#contact">Contact</a></nav>
      <a className="btn pri" href="#order">Order now</a>
    </div></header>
  );
}
