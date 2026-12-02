"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { alerts, getLotRecords, todayLabel, type FlockRow } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";
import "./lot-dossier.css";

type Props = { lot: FlockRow; barn: string; open: boolean; still: boolean; onBack: () => void };

function downloadCsv(id: string, records: ReturnType<typeof getLotRecords>) {
  const rows = [["Lot", "Date", "Opération", "Détail"], ...records.map(r => [id, r.date, r.operation, r.detail])];
  const csv = rows.map(row => row.map(v => `"${v.replaceAll('"', '""')}"`).join(";")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `releves-lot-${id}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function LotDossier({ lot, barn, open, still, onBack }: Props) {
  const [tab, setTab] = useState<"rapport" | "releves">("rapport");
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setTab("rapport");
  }
  const back = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => { if (open) back.current?.focus({ preventScroll: true }); }, [open]);
  const records = getLotRecords(lot.id);
  const notices = alerts.filter(a => a.lotId === lot.id);
  const status = { optimal: "Suivi normal", "a surveiller": "À surveiller", reforme: "Réforme" }[lot.status];
  return <section className="lot-dossier" aria-label={`Dossier du ${lot.name}`} inert={!open}
    data-open={open} data-still={still} onKeyDown={e => { if (e.key === "Escape") onBack(); }}>
    <div className="dossier-bar"><button ref={back} onClick={onBack}><ArrowLeft size={16}/> Retour au plan</button><small>Organisation / Dossier d’exploitation</small></div>
    <div className="dossier-content">
      <header><small className="eyebrow">{barn} · Données de démonstration</small>
        <h1>{lot.name} <span className={`health-chip ${lot.status !== "optimal" ? "watch" : ""}`}>{status}</span></h1>
        <p>{todayLabel} · {lot.ageWeeks} semaines</p></header>
      <nav aria-label="Sections du dossier">
        <button aria-pressed={tab === "rapport"} onClick={() => setTab("rapport")}>Rapport</button>
        <button aria-pressed={tab === "releves"} onClick={() => setTab("releves")}>Relevés ({records.length})</button>
      </nav>
      <section className="dossier-paper" hidden={tab !== "rapport"}>
        <h2>Rapport d’exploitation</h2>
        <dl>{[["Effectif", `${formatNumber(lot.birds)} sujets`], ["Taux de ponte", `${lot.layRate} %`], ["Aliment", `${formatNumber(lot.feedKg)} kg`]].map(([label,value]) =>
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <h3>Points de vigilance</h3>
        {notices.length ? notices.map(n => <article key={n.id}><strong>{n.title}</strong><p>{n.detail}</p></article>) : <p>Aucune alerte signalée pour ce lot.</p>}
        <button className="dossier-action" onClick={() => window.print()}><Printer size={16}/> Imprimer le rapport / PDF</button>
      </section>
      <section className="dossier-paper" hidden={tab !== "releves"}>
        <h2>Relevés du {lot.name.toLowerCase()}</h2>
        {records.length ? <table><thead><tr><th>Date</th><th>Opération</th><th>Détail</th></tr></thead>
          <tbody>{records.map(r => <tr key={r.id}><td><time dateTime={r.date}>{r.date.split("-").reverse().join("/")}</time></td><td>{r.operation}</td><td>{r.detail}</td></tr>)}</tbody></table> : <p>Aucun relevé pour ce lot.</p>}
        <button className="dossier-action" disabled={!records.length} onClick={() => downloadCsv(lot.id, records)}><Download size={16}/> Télécharger le tableau CSV</button>
      </section>
    </div>
  </section>;
}
