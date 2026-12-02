"use client";

import { useState, type FormEvent } from "react";
import { Plus, Pencil, Search } from "lucide-react";
import { demoDay, useCollections, type Entry } from "./collection-session";
import { formatNumber } from "@/lib/utils";
import "./register.css";

const labels = {total:"Récoltés",damaged:"Endommagés",large:"Gros",medium:"Moyens",small:"Petits"};
const keys = Object.keys(labels) as (keyof typeof labels)[];
const dateLabel = (date:string) => date.split("-").reverse().join("/");
const pageSize = 5;

function EditAction({entry, edit}:{entry:Entry; edit:(row:Entry)=>void}) {
  const [dismissed, dismiss] = useState(false);
  return <span className="reg-edit" data-dismissed={dismissed} onPointerEnter={()=>dismiss(false)} onFocus={()=>dismiss(false)}>
    <button type="button" aria-label={`Modifier ${entry.id}`} aria-describedby={`edit-tip-${entry.id}`}
      onKeyDown={e=>{if(e.key==="Escape") dismiss(true)}} onClick={()=>edit(entry)}><Pencil size={15}/></button>
    <span role="tooltip" id={`edit-tip-${entry.id}`}>Modifier le relevé</span>
  </span>;
}

function Editor({row,done,cancel}:{row:Partial<Entry>;done:(entry:Entry)=>void;cancel:()=>void}) {
  const [error,setError] = useState("");
  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const n = (key:string) => Number(data.get(key));
    const classified = n("large")+n("medium")+n("small");
    if(n("damaged")>n("total") || (classified>0 && classified+n("damaged")!==n("total"))){
      setError("Vérifiez les quantités : les endommagés ne peuvent pas dépasser la récolte. Si les calibres sont renseignés, calibres + endommagés doivent correspondre au total.");return;
    }
    done({id:row.id ?? `COL-${crypto.randomUUID().slice(0,8).toUpperCase()}`,date:String(data.get("date")),total:n("total"),damaged:n("damaged"),large:n("large"),medium:n("medium"),small:n("small"),notes:String(data.get("notes")).trim()});
  }
  return <section className="panel register"><small className="eyebrow">Cahier de production</small><h2>{row.id?"Corriger le relevé":"Nouvelle collecte"}</h2>
    <form onSubmit={submit} onChange={()=>setError("")} className="reg-form">
      <label>Date du relevé<input type="date" name="date" max={demoDay} defaultValue={row.date??demoDay} required autoFocus/></label>
      {keys.map(k=><label key={k}>{labels[k]}<input type="number" name={k} step={1} min={k==="total"?1:0} required={k==="total"} defaultValue={row[k]??(k==="total"?"":0)}/></label>)}
      <label className="full">Notes<textarea name="notes" defaultValue={row.notes} placeholder="Précision sur le relevé (facultatif)" rows={2}/></label>
      <p className="full reg-muted">Les calibres sont facultatifs. Les bons œufs correspondent au total récolté moins les endommagés.</p>
      {error && <p className="full reg-error" role="alert">{error}</p>}
      <div className="full reg-actions"><button type="button" onClick={cancel}>Annuler</button><button className="primary">Enregistrer</button></div>
    </form></section>;
}

export function CollectionRegister(){
  const {entries,save} = useCollections();
  const [editor,edit] = useState<Partial<Entry>|null>(null);
  const [query,search] = useState(""), [period,filter] = useState("all");
  const [page,setPage] = useState(0), [notice,notify] = useState("");
  const filtered = entries.filter(r=>(period==="all"||r.date===demoDay) && `${r.id} ${r.date} ${dateLabel(r.date)} ${r.notes}`.toLocaleLowerCase("fr").includes(query.trim().toLocaleLowerCase("fr"))).sort((a,b)=>b.date.localeCompare(a.date));
  const pages=Math.max(1,Math.ceil(filtered.length/pageSize));
  const total=filtered.reduce((s,r)=>s+r.total,0), damage=filtered.reduce((s,r)=>s+r.damaged,0);
  if(editor) return <Editor row={editor} cancel={()=>edit(null)} done={r=>{save(r);edit(null);search("");filter("all");setPage(0);notify(`Relevé ${r.id} enregistré dans la démonstration.`)}}/>;
  return <section className="register panel">
    <header className="reg-heading"><div><small className="eyebrow">Production · Registre</small><h2>Collectes d’œufs</h2></div><button className="primary" onClick={()=>edit({})}><Plus size={15}/>Nouvelle collecte</button></header>
    <dl className="reg-summary">{[["Relevés",filtered.length],["Récoltés",total],["Bons œufs",total-damage],["Endommagés",damage]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{formatNumber(Number(value))}</dd></div>)}</dl>
    <div className="reg-tools"><label><Search size={15}/><input aria-label="Rechercher un relevé" type="search" placeholder="Référence, date ou note…" value={query} onChange={e=>{search(e.target.value);setPage(0)}}/></label>
      <select aria-label="Période" value={period} onChange={e=>{filter(e.target.value);setPage(0)}}><option value="all">Toutes les dates</option><option value="today">Jour de démonstration</option></select></div>
    {notice && <small role="status">{notice}</small>}
    <div className="reg-scroll" tabIndex={0} aria-label="Liste des collectes"><table><caption className="sr-only">Registre de collecte par date décroissante</caption>
      <thead><tr>{["Relevé","Date","Récoltés","Endommagés","Bons œufs","Gros","Moyens","Petits","Notes","Action"].map(h=><th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{filtered.slice(page*pageSize,(page+1)*pageSize).map(r=><tr key={r.id}><th scope="row">{r.id}</th><td>{dateLabel(r.date)}</td><td>{formatNumber(r.total)}</td><td>{r.damaged}</td><td><span className="good">{formatNumber(r.total-r.damaged)}</span></td><td>{r.large}</td><td>{r.medium}</td><td>{r.small}</td><td>{r.notes||"—"}</td><td><EditAction entry={r} edit={edit}/></td></tr>)}</tbody></table>
      {!filtered.length && <p className="reg-empty">Aucun relevé ne correspond à ces critères.</p>}</div>
    <footer className="reg-footer"><small>Page {page+1} sur {pages} · {filtered.length} relevé(s)</small><div className="reg-actions"><button disabled={!page} onClick={()=>setPage(page-1)}>Précédent</button><button disabled={page+1>=pages} onClick={()=>setPage(page+1)}>Suivant</button></div></footer>
  </section>;
}
