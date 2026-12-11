import { heroArt, highlights } from "../svg.js";

export default function Hero() {
  return (
    <section className="band hero" id="top"><div className="wrap">
      <div className="top">
        <div className="htxt">
          <h1>Premium <span>AI Subscriptions</span></h1>
          <p className="lead">Get your favorite AI tools at the best price.</p>
          <div className="cta"><a className="btn pri big" href="#plans">View Plans</a><a className="btn ghost big" href="#order">Order Now <span aria-hidden="true">→</span></a></div>
        </div>
        <div className="heroart" aria-label="Order confirmed: payment received and subscription activated" dangerouslySetInnerHTML={{ __html: heroArt }} />
      </div>
      <div className="hwhy" id="why">
        <p className="hwhy-t">Why Nexora AI?</p>
        <ul className="hl">
          {highlights.map(h => <li key={h.title} style={{ "--hc": h.color }}><span className="hlic" dangerouslySetInnerHTML={{ __html: h.svg }} /><b>{h.title}</b></li>)}
        </ul>
      </div>
    </div></section>
  );
}
