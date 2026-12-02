"use client";

import dynamic from "next/dynamic";
import { useRef, useState, useSyncExternalStore } from "react";
import { Activity, CalendarDays, Egg, Layers, MapPin, ShieldCheck, TriangleAlert, Warehouse, Wheat } from "lucide-react";
import { alerts, flocks, type FlockRow } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";
import "./farm-board.css";

const Pulse = dynamic(() => import("lottie-react").then(m => m.Lottie), {ssr:false});
const motion = "(prefers-reduced-motion: reduce)";
function subscribeMotion(cb:()=>void) {
  const media = matchMedia(motion);
  media.addEventListener("change",cb);
  return ()=>media.removeEventListener("change",cb);
}
export const barns = [
  {name:"Poulailler nord", zones:["A1","B2"]},
  {name:"Poulailler sud", zones:["C3"]},
];

export function FarmBoard({lot,select,still}:{lot:FlockRow;select:(id:string)=>void;still:boolean}) {
  const [zoom,setZoom]=useState(100);
  const [inspect,setInspect]=useState(true);
  const canvas=useRef<HTMLDivElement>(null);
  const drag=useRef<{x:number;y:number;left:number;top:number}|null>(null);
  const reduced=useSyncExternalStore(subscribeMotion,()=>matchMedia(motion).matches,()=>true);
  const warnings=alerts.filter(a=>a.detail.includes(lot.name));
  const metrics=[
    {label:"Effectif",value:formatNumber(lot.birds),unit:"sujets",Icon:Layers},
    {label:"Âge",value:lot.ageWeeks,unit:"semaines",Icon:CalendarDays},
    {label:"Taux de ponte",value:lot.layRate,unit:"%",Icon:Egg},
    {label:"Aliment",value:formatNumber(lot.feedKg),unit:"kg",Icon:Wheat},
  ];
  return <section className="farm-board" data-inspect={inspect}>
    <div className="farm-body"><div className="farm-canvas" ref={canvas} tabIndex={0} role="region" aria-label="Plan des poulaillers" onPointerDown={e=>{
      if(e.pointerType!=="mouse"||e.button!==0||(e.target as HTMLElement).closest("button,[data-hint]"))return;
      const el=e.currentTarget;drag.current={x:e.clientX,y:e.clientY,left:el.scrollLeft,top:el.scrollTop};el.setPointerCapture(e.pointerId);
    }} onPointerMove={e=>{const d=drag.current;if(d)e.currentTarget.scrollTo(d.left+d.x-e.clientX,d.top+d.y-e.clientY)}} onLostPointerCapture={()=>{drag.current=null}}>
      <div className="farm-sheet" key={zoom} style={{zoom:zoom/100}}>
        <small className="compass">↑ NORD</small>
        <svg className="site-paths" viewBox="0 0 700 480" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#b6bdba" strokeWidth="2"><path d="M105 240H183Q199 240 199 224V130Q199 114 215 114H305M199 212V334Q199 350 215 350H320M198 280H102Q85 280 85 296V367"/></g></svg>
        {barns.map(b=><section key={b.name} className="barn"><h3><Warehouse size={16}/>{b.name}</h3><div className="pens">{b.zones.map(id=>{
          const f=flocks.find(r=>r.id===id)!;
          return <button key={id} className="plan-hint" aria-describedby={`tip-${id}`} onClick={()=>{select(id);setInspect(true)}} aria-pressed={lot.id===id}><strong>{f.name}</strong><small>{formatNumber(f.birds)} sujets</small>{f.status!=="optimal" && <em>À surveiller</em>}<span className="plan-tip" role="tooltip" id={`tip-${id}`}>{f.ageWeeks} semaines · Ponte {f.layRate} %<br/>Ouvrir la fiche du lot</span></button>;
        })}</div></section>)}
        <div className="farm-lane plan-hint" data-hint="" tabIndex={0} aria-describedby="tip-lane">Entrée · Allée de service<span className="plan-tip" role="tooltip" id="tip-lane">Accès aux deux poulaillers et à la réserve.</span></div><div className="feed-store plan-hint" data-hint="" tabIndex={0} aria-describedby="tip-store"><Warehouse size={16}/> Réserve d’aliments<span className="plan-tip" role="tooltip" id="tip-store">Stockage des aliments avant distribution aux lots.</span></div>
      </div></div>
      <aside className="farm-facts" hidden={!inspect} key={lot.id}><button className="facts-close" aria-label="Fermer la fiche" onClick={()=>{setInspect(false);canvas.current?.focus()}}>×</button><div className="farm-marker"><MapPin aria-label="Emplacement du lot" role="img"/>{!still&&!reduced&&<Pulse src="/lottie/pulse.json" className="farm-pulse" autoplay loop={false} aria-hidden="true"/>}</div>
        <small className="eyebrow">{barns.find(b=>b.zones.includes(lot.id))?.name}</small><h2>{lot.name}</h2>
        <span className={`health-chip ${warnings.length?"watch":""}`}>{warnings.length?"À surveiller":"Suivi normal"}</span>
        <h3 className="facts-subhead"><Activity size={15}/> Indicateurs du lot</h3>
        <dl className="facts-grid">{metrics.map(({label,value,unit,Icon})=><div key={label}><Icon size={16}/><dt>{label}</dt><dd>{value} <small>{unit}</small></dd></div>)}</dl>
        <h3 className="facts-subhead">Suivi du compartiment</h3>{warnings.length?warnings.map(w=><article className="follow-card" key={w.id}><TriangleAlert size={16}/><div><strong>{w.title}</strong><p>{w.detail}</p><small>{w.time}</small></div></article>):<article className="follow-card"><ShieldCheck size={17}/><div><strong>Aucune alerte</strong><p>Aucun signalement pour {lot.name}.</p></div></article>}
      </aside></div>
    <div className="plan-tools" aria-label="Outils du plan"><span>Plan du site</span><button aria-label="Réduire le plan" disabled={zoom===75} onClick={()=>setZoom(zoom-25)}>−</button><button title="Rétablir le cadrage" onClick={()=>{setZoom(100);canvas.current?.scrollTo(0,0)}}>{zoom} %</button><button aria-label="Agrandir le plan" disabled={zoom===150} onClick={()=>setZoom(zoom+25)}>+</button></div>
  </section>;
}
