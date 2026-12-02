"use client";

import { useLayoutEffect, useRef } from "react";
import { ChevronRight, PackagePlus } from "lucide-react";
import { feedReserve, type FlockRow } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

export type PlanTarget = ({kind:"lot"; lot:FlockRow; barn:string} | {kind:"reserve"}) & {trigger:HTMLButtonElement};

export function LotPreview({target,onDismiss,onInspect}:{target:PlanTarget;onDismiss:()=>void;onInspect:(id:string)=>void}) {
  const ref=useRef<HTMLDialogElement>(null);
  const panel=useRef<HTMLDivElement>(null);
  const {trigger}=target;
  const lot=target.kind==="lot"?target.lot:null;
  const title=lot?.name??"Réserve d’aliments";
  const watch=lot?lot.status!=="optimal":feedReserve.starterKg<feedReserve.starterThresholdKg;
  const status=lot?(lot.status==="reforme"?"Réforme":watch?"À surveiller":"Suivi normal"):(watch?"Amorçage bas":"Stock normal");
  useLayoutEffect(()=>{
    const dialog=ref.current!;
    dialog.showModal();
    function place(){
      const r=trigger.getBoundingClientRect();
      const menu=panel.current!;
      const w=menu.offsetWidth,h=menu.offsetHeight,gap=8,pad=10;
      const right=r.right+gap+w<=dialog.clientWidth-pad;
      const left=r.left-gap-w>=pad;
      const x=right?r.right+gap:left?r.left-gap-w:r.left;
      const y=right||left?r.top:r.bottom+gap+h<=dialog.clientHeight-pad?r.bottom+gap:r.top-gap-h;
      menu.style.left=`${Math.max(pad,Math.min(x,dialog.clientWidth-w-pad))}px`;
      menu.style.top=`${Math.max(pad,Math.min(y,dialog.clientHeight-h-pad))}px`;
      // Cut the real lot out of the blur, including at non-default plan zoom.
      for(const edge of ["top","right","bottom","left"] as const)
        dialog.style.setProperty(`--lot-${edge}`,`${r[edge]}px`);
    }
    place();
    const observer=new ResizeObserver(place);
    observer.observe(dialog);observer.observe(panel.current!);observer.observe(trigger);
    return ()=>{observer.disconnect();dialog.close();trigger.focus({preventScroll:true})};
  },[trigger]);
  return <dialog ref={ref} className="lot-preview" aria-label={`Aperçu : ${title}`}
    onCancel={e=>{e.preventDefault();onDismiss()}}
    onClick={e=>{if(e.target===e.currentTarget)onDismiss()}}>
    <div className="preview-surface" ref={panel}>
      <div className="preview-heading"><strong>{title}</strong><span className={`health-chip ${watch?"watch":""}`}>{status}</span></div>
      {target.kind==="lot"&&lot?<><p className="preview-meta">{target.barn} · {lot.ageWeeks} semaines</p>
      <dl><div><dt>Effectif</dt><dd>{formatNumber(lot.birds)} sujets</dd></div>
        <div><dt>Ponte</dt><dd>{lot.layRate} %</dd></div></dl>
      <button type="button" autoFocus onClick={()=>onInspect(lot.id)}>Ouvrir la fiche <ChevronRight size={15} aria-hidden="true"/></button></>:<>
      <dl><div><dt>Stock total</dt><dd>{formatNumber(feedReserve.totalKg)} kg</dd></div>
        <div><dt>Amorçage</dt><dd>{feedReserve.starterKg} kg</dd></div>
        <div><dt>Seuil d’alerte</dt><dd>{feedReserve.starterThresholdKg} kg</dd></div></dl>
      <div className="preview-receipt"><PackagePlus size={15} aria-hidden="true"/><div><strong>Dernière entrée</strong><time>{feedReserve.receipt.time}</time><p>{feedReserve.receipt.product} · +{feedReserve.receipt.kg} kg</p></div></div>
      <button type="button" autoFocus onClick={onDismiss}>Fermer</button></>}
    </div>
  </dialog>;
}
