import { useRef, useState } from "react";
import PlanCard from "./PlanCard.jsx";
import { icons } from "../svg.js";
import { tk } from "../config.js";

// One section with a tile per service. Clicking a tile opens a popup with all of that service's packs.
// Every popup is in the page HTML, so Google and link previews still see all prices.
export default function PlansSection({ groups, plans, onOrder }) {
  const refs = useRef({});
  const [open, setOpen] = useState(null);
  const show = id => { const d = refs.current[id]; if (d && !d.open) { d.showModal ? d.showModal() : d.setAttribute("open", ""); setOpen(id); } };
  const hide = id => { const d = refs.current[id]; if (d && d.open) { d.close ? d.close() : d.removeAttribute("open"); } setOpen(null); };

  // packs in each service: cheapest first
  const list = groups.map(g => ({ ...g, items: plans.filter(p => p.cat === g.cat).sort((a, b) => a.price - b.price) })).filter(g => g.items.length);

  return (
    <section className="band psec" id="plans"><div className="wrap">
      <h2 className="sec">Our plans</h2>
      <p className="sub bn">একটি সার্ভিস বেছে নিন, তার সব প্যাক দেখুন · Full Warranty সহ</p>
      <div className="ptiles">
        {list.map(g => {
          const first = g.items[0], from = Math.min(...g.items.map(p => p.price));
          return (
            <button type="button" key={g.id} className="ptile" style={{ "--g": first.g, "--glow": first.glow }} onClick={() => show(g.id)} aria-haspopup="dialog">
              <span className="ptop"><span className={"ic " + first.icon} dangerouslySetInnerHTML={{ __html: icons[first.icon] }} /><span className="pn">{g.items.length} {g.items.length > 1 ? "packs" : "pack"}</span></span>
              <span className="pt">{g.title}</span>
              <span className="ps bn">{g.short}</span>
              <span className="pf">from <b>{tk(from)}</b></span>
              <span className="pgo">View packs →</span>
            </button>
          );
        })}
      </div>
      {list.map(g => (
        <dialog key={g.id} className="dlg pdlg" id={"packs-" + g.id} aria-labelledby={"pt-" + g.id} ref={el => { refs.current[g.id] = el; }}
          onClick={e => { if (e.target === e.currentTarget) hide(g.id); }} onClose={() => setOpen(null)}>
          <div className="dlgh"><h3 id={"pt-" + g.id}>{g.title} <span className="bn">· {g.sub}</span></h3><button type="button" className="dlgx" aria-label="Close" onClick={() => hide(g.id)}>✕</button></div>
          <div className="dlgb">
            <div className={"plans pgrid n" + Math.min(g.items.length, 3)}>
              {g.items.map(p => <PlanCard key={p.id} p={p} onOrder={id => { hide(g.id); onOrder(id); }} />)}
            </div>
          </div>
        </dialog>
      ))}
    </div></section>
  );
}
