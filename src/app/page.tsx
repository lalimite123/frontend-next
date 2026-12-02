import { CircleAlert, Egg, Wheat, ChartColumn, Receipt } from "lucide-react";
import { CollectionSession, HarvestCard } from "@/components/dashboard/collection-session";
import { CollectionRegister } from "@/components/dashboard/collection-register";
import { LotReel } from "@/components/dashboard/lot-reel";
import { Desk } from "@/components/layout/desk";
import { PanelGroup } from "@/components/dashboard/panel-group";
import { alerts, dashboardKpis, flocks, gradeDistribution, recentActivity, salesByMonth } from "@/lib/mock-data";
import { formatNumber, formatFcfa } from "@/lib/utils";

const icons = { eggs: Egg, revenue: Receipt, flock: ChartColumn, feed: Wheat };
const priorities = { high: "Prioritaire", medium: "Vigilance", low: "Information" };

export default function DashboardPage() {
  const total = gradeDistribution.reduce((n, g) => n + g.value, 0);
  const harvest = <HarvestCard/>;
  const watch = (summary: boolean) => (
      <section className="panel watch"><div className="panel-head"><div><small className="eyebrow">Points de vigilance</small><h2>{summary ? "Priorité du jour" : "Alertes de l’exploitation"}</h2></div><CircleAlert size={21}/></div>
        <div className="items">{(summary ? alerts.slice(0,1) : alerts).map(a => <article key={a.id}><small>{priorities[a.level]} · {a.time}</small><h3>{a.title}</h3><p>{a.detail}</p></article>)}</div>
        {summary && <a className="action-link" href="#vue-alertes">Voir les {alerts.length} alertes →</a>}
      </section>
  );
  const metrics = (overview = false) => (
      <section className="panel kpis"><small className="eyebrow">Inventaire & commerce</small><h2>Chiffres clés</h2>
        <dl className="metrics">{dashboardKpis.map(k => {
          const Icon = icons[k.icon];
          return <div key={k.id}><dt><Icon size={15}/>{k.label}</dt><dd>{formatNumber(k.value)} <small>{{percent:"%",kg:"kg","fcfa-compact":"FCFA",number:"œufs"}[k.format]}</small></dd>
            {overview && <dd className="metric-change" title="Variation par rapport à la période précédente"><span className="sr-only">Variation par rapport à la période précédente : </span>{k.delta > 0 ? "+" : ""}{formatNumber(k.delta)} %</dd>}</div>;
        })}</dl></section>
  );
  const journal = (
      <section className="panel"><small className="eyebrow">Journal de bord</small><h2>Activité récente</h2>
        <div className="items">{[...recentActivity].reverse().map(a => <div key={a.id} className="ledger"><time>{a.time}</time><div><strong>{a.label}</strong><p>{a.detail}</p></div><b>{a.amount}</b></div>)}</div>
      </section>
  );
  const stocks = (
      <section className="panel stocks"><small className="eyebrow">Réserve & recettes</small><h2>Stocks et ventes</h2><div className="items">
        <h3>Stock par calibre</h3>
        {gradeDistribution.map(g => <div key={g.label} className="grade"><div><span>{g.label}</span><b>{formatNumber(g.value)} œufs</b></div><meter aria-label={g.label} min={0} max={total} value={g.value}/></div>)}
        <h3>Historique des ventes</h3>{salesByMonth.map(s => <div className="ledger" key={s.month}><span>{s.month}</span><b>{formatFcfa(s.value)}</b></div>)}</div>
      </section>
  );
  return <CollectionSession><Desk views={{
    collectes: <CollectionRegister/>,
    bureau: <PanelGroup panels={[{label:"Collecte",content:harvest},{label:"Priorité",content:watch(true)},{label:"Chiffres clés",content:metrics(true)}]}/>,
    indicateurs: <PanelGroup panels={[{label:"Indicateurs",content:metrics()},{label:"Détail",content:stocks}]}/>,
    lots: <LotReel rows={flocks}/>,
    alertes: watch(false),
    journal,
  }}/></CollectionSession>;
}
