import { heroArt, highlights } from "../svg.js";

// fixed positions so the prerendered HTML and the browser match
const SPARKS = [[6,18,0,6],[14,72,1.2,4],[22,40,2.4,5],[31,86,.6,4],[44,12,3.1,6],[52,64,1.8,4],[61,30,.3,5],[68,82,2.7,6],[77,20,1.5,4],[85,58,3.6,5],[92,36,.9,6],[97,78,2.1,4],[38,52,4,3],[73,46,4.4,3]];

export default function Hero() {
  return (
    <section className="band hero" id="top">
      <div className="sparkles" aria-hidden="true">{SPARKS.map(([x, y, d, z], i) => <i key={i} style={{ left: x + "%", top: y + "%", animationDelay: d + "s", width: z, height: z }} />)}</div>
      <div className="wrap">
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
