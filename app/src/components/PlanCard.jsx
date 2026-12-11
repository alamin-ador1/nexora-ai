import { icons } from "../svg.js";
import { tk } from "../config.js";

export default function PlanCard({ p, onOrder, clone = false }) {
  return (
    <article className={"plan" + (p.big ? " big" : "") + (p.offer ? " offer" : "")} style={{ "--g": p.g, "--glow": p.glow }}
      {...(clone ? { "data-clone": "", "aria-hidden": "true" } : {})}>
      {p.pop && <div className="crown">♛ Most Popular</div>}
      {p.budget && <div className="crown budget">Budget Choice</div>}
      {p.badge && <div className="crown">{p.badge}</div>}
      <div className="hd"><div className={"ic " + p.icon} dangerouslySetInnerHTML={{ __html: icons[p.icon] }} /><div><h3>{p.name}</h3><span className="tag">{p.tag}</span></div></div>
      <div className="price"><b>{tk(p.price)}</b><small>{p.vtext || (p.dur || "1 month") + " validity"}</small></div>
      <p className="best"><span>Best for</span>{p.best}</p>
      <ul>{p.f.map(x => <li key={x}>{x}</li>)}</ul>
      {p.warn && <p className="warn" dangerouslySetInnerHTML={{ __html: "⚠ " + p.warn }} />}
      {p.bankOnly && <p className="bonly"><img src="img/primebank.png?v=1" alt="" />Bank payment only</p>}
      <a className="btn" href="#order" onClick={() => onOrder(p.id)} tabIndex={clone ? -1 : undefined} aria-label={`Order ${p.name} ${p.tag}`}>Order now</a>
    </article>
  );
}
