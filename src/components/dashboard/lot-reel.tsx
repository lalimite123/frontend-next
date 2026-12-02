"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { FlockRow } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

export function LotReel({ rows }: { rows: FlockRow[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const current = rows[index];
  function go(next: number) {
    const el = rail.current;
    const card = el?.children[next] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft });
  }
  return <section className="panel" id="lots" aria-label="Mes lots">
    <div className="panel-head"><div><small className="eyebrow">Élevage</small><h2>Mes lots</h2></div>
      <div className="arrows">{[-1, 1].map(step =>
        <button key={step} type="button" aria-label={step < 0 ? "Lot précédent" : "Lot suivant"}
          disabled={!rows[index + step]} onClick={() => go(index + step)}>
          {step < 0 ? <ArrowLeft size={16}/> : <ArrowRight size={16}/>}</button>)}</div>
    </div>
    <div className="reel" ref={rail} onScroll={e => {
      const el = e.currentTarget;
      const cards = Array.from(el.children) as HTMLElement[];
      let closest = 0;
      cards.forEach((card, i) => {
        if (Math.abs(card.offsetLeft - el.scrollLeft) < Math.abs(cards[closest].offsetLeft - el.scrollLeft)) closest = i;
      });
      setIndex(closest);
    }}>
      {rows.map(row => <article key={row.id} className="lot">
        <div className="lot-title"><strong>{row.name}</strong><span>{row.status === "optimal" ? "Optimal" : row.status === "reforme" ? "Réforme" : "À surveiller"}</span></div>
        <dl>{[["Effectif",formatNumber(row.birds)],["Âge",`${row.ageWeeks} sem.`],["Ponte",`${row.layRate} %`],["Aliment",`${formatNumber(row.feedKg)} kg`]].map(([k,v]) =>
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </article>)}
    </div>
    <small className="reel-count" aria-live="polite">{current ? `${current.name} · ${index + 1} sur ${rows.length}` : "Aucun lot actif"}</small>
  </section>;
}
