"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { CalendarDays } from "lucide-react";
import { eggCollection, todayLabel } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

export const demoDay = "2026-11-29";
const days = eggCollection.map((day, index) => ({...day, date: `2026-11-${23 + index}`}));
export type Entry = { id: string; date: string; total: number; damaged: number; large: number; medium: number; small: number; notes: string };
const initial: Entry[] = days.map(({date, collectes: total, casses: damaged}, i) => {
  const good = total - damaged;
  const large = Math.floor(good * .5), medium = Math.floor(good * .35);
  return { id: `COL-${101+i}`, date, total, damaged, large, medium, small:good-large-medium, notes:"Relevé du matin" };
});
const Session = createContext<{entries:Entry[]; save:(entry:Entry)=>void} | null>(null);
export function CollectionSession({children}:{children:ReactNode}) {
  const [entries, setEntries] = useState(initial);
  function save(row:Entry) {
    setEntries(rows => [row, ...rows.filter(r => r.id !== row.id)]);
  }
  return <Session.Provider value={{entries,save}}>{children}</Session.Provider>;
}
export function useCollections() {
  const session = useContext(Session);
  if (!session) throw new Error("Session de collecte absente");
  return session;
}
export function HarvestCard(){
  const {entries} = useCollections();
  const week = days.map(d => ({...d, count:entries.reduce((n,r)=>n+(r.date===d.date?r.total:0),0)}));
  const today = week[6].count, diff = today-week[5].count;
  const peak = Math.max(1,...week.map(d=>d.count));
  return <section className="harvest panel sand">
    <small className="eyebrow">Bulletin de production</small><h2>Collecte du jour</h2>
    <p className="big">{formatNumber(today)} <span>œufs</span></p>
    <p className="stamp"><CalendarDays size={14}/>{todayLabel}</p>
    <p className="harvest-change">{diff>0?"+":""}{formatNumber(diff)} œufs par rapport à hier · <a href="#vue-collectes"><u>Ouvrir le registre</u></a></p>
    <figure className="weekly"><figcaption><span>Les sept derniers jours</span><strong>{formatNumber(week.reduce((s,d)=>s+d.count,0))} œufs</strong></figcaption>
      <div className="chart">{week.map(d=><div key={d.date}><b>{d.count}</b><i style={{height:`calc(var(--bar-height) * ${d.count/peak})`}}/><small>{d.day}</small></div>)}</div>
    </figure>
  </section>;
}
