"use client";

import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Activity, Boxes, Egg, LayoutDashboard, Layers, TriangleAlert, UserRound, Mail, Settings, Map, Menu } from "lucide-react";
import { currentUser, demoMessages, flocks } from "@/lib/mock-data";
import { FarmBoard, barns } from "./farm-board";
import { LotDossier } from "./lot-dossier";

const links = [
  { id: "bureau", title: "Vue d’ensemble", icon: LayoutDashboard },
  { id: "collectes", title: "Collectes d’œufs", icon: Egg },
  { id: "indicateurs", title: "Stocks & ventes", icon: Boxes },
  { id: "lots", title: "Mes lots", icon: Layers },
  { id: "organisation", title: "Organisation", icon: Map },
  { id: "alertes", title: "À surveiller", icon: TriangleAlert },
  { id: "journal", title: "Journal", icon: Activity },
] as const;

const personal = [
  { id: "profil", title: "Profil", hint: "Mon identité", icon: UserRound },
  { id: "messages", title: "Messages", hint: "Boîte de réception", icon: Mail },
  { id: "reglages", title: "Réglages", hint: "Mon affichage", icon: Settings },
] as const;
const destinations = [...links, ...personal];
type View = typeof destinations[number]["id"];
function subscribe(change: () => void) {
  window.addEventListener("hashchange", change);
  return () => window.removeEventListener("hashchange", change);
}
function readView(): View {
  return destinations.find(link => `#vue-${link.id}` === window.location.hash)?.id ?? "bureau";
}

export function Desk({ views }: { views: Record<Exclude<typeof links[number]["id"],"organisation">, ReactNode> }) {
  const view = useSyncExternalStore(subscribe, readView, () => "bureau" as const);
  const active = destinations.find(link => link.id === view)!;
  const [still, setStill] = useState(false);
  const [open,setOpen]=useState(false);
  const [dossierOpen,setDossierOpen]=useState(false);
  const [dossierLot,setDossierLot]=useState(flocks[0]);
  const returnTarget=useRef<HTMLButtonElement|null>(null);
  const hoverMenu=useRef(false);
  const menuButton=useRef<HTMLButtonElement>(null);
  const [lastView,rememberView]=useState(view);
  if(lastView!==view){rememberView(view);setOpen(false);setDossierOpen(false)}
  const focus=view==="organisation";
  const [lotId,selectLot]=useState(flocks[0].id);
  const [thread,selectThread]=useState<number|null>(null);
  const [read,markRead]=useState<number[]>([]);
  const [replies,setReplies]=useState<Record<number,string[]>>({});
  function hideMenu(){hoverMenu.current=false;setOpen(false);menuButton.current?.focus()}
  const selected = personal.findIndex(link => link.id === view);
  const content = {
    ...views,
    organisation:<FarmBoard lot={flocks.find(f=>f.id===lotId)!} select={selectLot} still={still}
      onDossier={(row,trigger)=>{returnTarget.current=trigger;setDossierLot(row);setOpen(false);setDossierOpen(true)}}/>,
    profil: <section className="panel"><small className="eyebrow">Profil de démonstration</small><h2>{currentUser.name}</h2><p>{currentUser.role}</p><div className="personal-row"><strong>Responsabilités</strong><span>Suivi de ponte, alimentation et collecte</span></div><h3>Lots suivis sur le plan</h3><div className="profile-lots">{flocks.map(f=><a key={f.id} href="#vue-organisation" onClick={()=>selectLot(f.id)}>{f.name} · {f.layRate} % de ponte</a>)}</div></section>,
    messages: <section className="panel"><small className="eyebrow">Équipe de l’exploitation</small><h2>Boîte de réception</h2><div className="thread-list">{demoMessages.map((m,i)=><button key={m.subject} aria-pressed={thread===i} onClick={()=>{selectThread(i);markRead(ids=>ids.includes(i)?ids:[...ids,i])}}><strong>{m.sender}</strong> · {read.includes(i)?"Lu":"Non lu"}<br/>{m.subject}</button>)}</div>
      {thread===null?<p>Sélectionnez une conversation.</p>:<article className="items" key={thread}><h3>{demoMessages[thread].subject}</h3><p className="thread-preview">{demoMessages[thread].body}</p>{replies[thread]?.map((text,i)=><p key={i} className="personal-row"><strong>Vous</strong>{text}</p>)}<form className="thread-form" onSubmit={e=>{e.preventDefault();const form=e.currentTarget;const text=String(new FormData(form).get("reply")).trim();if(text){setReplies(old=>({...old,[thread]:[...(old[thread]??[]),text]}));form.reset()}}}><label htmlFor="reply">Réponse de démonstration</label><textarea id="reply" name="reply" required/><button>Répondre localement</button></form></article>}</section>,
    reglages: <section className="panel"><small className="eyebrow">Préférences du bureau</small><h2>Affichage</h2><label className="motion-option"><input type="checkbox" checked={still} onChange={e => setStill(e.target.checked)}/> Désactiver les animations du bureau</label><p className="stamp">Pour cette session. La préférence de mouvement réduit du système reste prioritaire.</p></section>,
  };
  return <><div className={`desk${focus?" plan-desktop":""}`} inert={focus&&dossierOpen} data-away={focus&&dossierOpen} data-still={still} onKeyDown={e=>{if(focus&&open&&e.key==="Escape")hideMenu()}}>
    <header className="mast">
      <a href="#vue-bureau" className="wordmark" aria-label={focus?"Retour au bureau":undefined}><span>{focus?"←":<Egg size={23}/>}</span>{focus?"Plan de l’exploitation":"DjanguiCore"}</a>
      {focus&&<button ref={menuButton} className="menu-handle" aria-controls="desk-menus" aria-expanded={open} onClick={()=>{hoverMenu.current=false;setOpen(!open)}}><Menu size={16}/>{open?"Masquer":"Menus"}</button>}
      <span className="edition">{focus?"ORGANISATION":"ESPACE DE PILOTAGE"}</span>
      <span className="demo">Données de démonstration</span>
      <div className="identity"><span><strong>{currentUser.name}</strong><small>{currentUser.role}</small></span><b>{currentUser.initials}</b></div>
    </header>
    <div className={`workspace${focus?" focus-plan":""}`} onPointerLeave={()=>{if(focus&&hoverMenu.current&&!document.activeElement?.closest("#desk-menus"))setOpen(false)}}>
      {focus&&<div className="menu-edge" aria-hidden="true" onPointerEnter={e=>{if(e.pointerType==="mouse"&&!open){hoverMenu.current=true;setOpen(true)}}}/>}
      <aside id="desk-menus" className="desk-rail" inert={focus&&!open} onBlur={e=>{if(focus&&e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget)&&e.relatedTarget!==menuButton.current)setOpen(false)}} onClick={e=>{if(focus && (e.target as HTMLElement).closest("a"))hideMenu()}}><div className="dock sand"><small className="eyebrow">Mon espace</small>
        <nav aria-label="Rubriques du tableau de bord">{links.map(({ id, title, icon: Icon }) =>
          <a key={id} href={`#vue-${id}`} title={title} aria-current={view === id ? "page" : undefined}><Icon size={17}/><span>{title}</span></a>)}</nav>
        <small className="future">Facturation · À venir</small>
      </div>
      <nav className="personal-nav" aria-label="Espace personnel">
        <span className="personal-highlight" aria-hidden="true" style={{opacity: selected < 0 ? 0 : 1, transform:`translateY(${Math.max(selected,0)*100}%)`}}/>
        {personal.map(({id,title,hint,icon:Icon}) => <a key={id} href={`#vue-${id}`} aria-label={title} title={title} aria-current={view === id ? "page" : undefined}>
          <i><Icon size={16}/></i><span>{title}<small>{hint}</small></span>
        </a>)}
      </nav>
      </aside>
      <main className="screen" aria-label={active.title} onPointerMove={e=>{if(focus&&open&&hoverMenu.current&&e.pointerType==="mouse"&&!document.activeElement?.closest("#desk-menus"))setOpen(false)}} onPointerDown={()=>{if(focus&&open)setOpen(false)}}>
        <div key={view} className={`stage stage-${view}`}>{content[view]}</div>
      </main>
    </div>
  </div>{focus&&<LotDossier lot={dossierLot} barn={barns.find(b=>b.zones.includes(dossierLot.id))!.name} open={dossierOpen} still={still}
    onBack={()=>{setDossierOpen(false);requestAnimationFrame(()=>returnTarget.current?.focus({preventScroll:true}))}}/>}</>;
}
