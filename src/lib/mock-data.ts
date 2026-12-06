/**
 * Donnees de demonstration (mock) pour le tableau de bord.
 * Aucun appel reseau : ce fichier sera remplace par les hooks API
 * (TanStack Query) lors du branchement sur le backend Spring Boot.
 */

export type Tone = "brand" | "gold" | "clay" | "sky";
export type ValueFormat = "number" | "percent" | "fcfa-compact" | "kg";

export interface KpiStat {
  id: string;
  label: string;
  value: number;
  format: ValueFormat;
  /** Variation vs periode precedente, en pourcentage. */
  delta: number;
  trend: number[];
  icon: "eggs" | "flock" | "revenue" | "feed";
  tone: Tone;
}

export const feedReserve = {
  totalKg: 3400, starterKg: 180, starterThresholdKg: 250,
  receipt: { product: "Provende croissance", kg: 500, time: "11:02" },
};

export const dashboardKpis: KpiStat[] = [
  {
    id: "stock-oeufs",
    label: "Stock d’œufs",
    value: 12480,
    format: "number",
    delta: 4.2,
    trend: [9800, 10240, 10600, 10480, 11250, 11800, 12100, 12480],
    icon: "eggs",
    tone: "brand",
  },
  {
    id: "taux-ponte",
    label: "Taux de ponte",
    value: 92,
    format: "percent",
    delta: 1.8,
    trend: [88, 89, 90, 89, 91, 92, 91, 92],
    icon: "flock",
    tone: "gold",
  },
  {
    id: "ventes-mois",
    label: "Ventes du mois",
    value: 4250000,
    format: "fcfa-compact",
    delta: 12.5,
    trend: [2600, 2900, 3100, 3000, 3400, 3800, 4000, 4250].map((k) => k * 1000),
    icon: "revenue",
    tone: "clay",
  },
  {
    id: "stock-aliment",
    label: "Stock aliment",
    value: feedReserve.totalKg,
    format: "kg",
    delta: -6.4,
    trend: [4200, 4100, 4000, 3900, 3800, 3650, 3500, 3400],
    icon: "feed",
    tone: "sky",
  },
];

export interface EggCollectionPoint {
  day: string;
  collectes: number;
  casses: number;
}

/** Collecte d'oeufs sur les 7 derniers jours. */
export const eggCollection: EggCollectionPoint[] = [
  { day: "Lun", collectes: 780, casses: 24 },
  { day: "Mar", collectes: 820, casses: 18 },
  { day: "Mer", collectes: 790, casses: 21 },
  { day: "Jeu", collectes: 860, casses: 15 },
  { day: "Ven", collectes: 910, casses: 19 },
  { day: "Sam", collectes: 880, casses: 12 },
  { day: "Dim", collectes: 820, casses: 14 },
];

export interface SalesPoint {
  month: string;
  value: number;
}

/** Chiffre d'affaires par mois (FCFA). */
export const salesByMonth: SalesPoint[] = [
  { month: "Juil", value: 2600000 },
  { month: "Août", value: 2950000 },
  { month: "Sept", value: 3100000 },
  { month: "Oct", value: 3480000 },
  { month: "Nov", value: 4250000 },
];

export interface GradeSlice {
  label: string;
  value: number;
  color: string;
}

/** Repartition du stock d'oeufs par calibre. */
export const gradeDistribution: GradeSlice[] = [
  { label: "Gros", value: 6240, color: "#4e6028" },
  { label: "Moyens", value: 4368, color: "#9bb262" },
  { label: "Petits", value: 1872, color: "#dfa521" },
];

export type AlertLevel = "high" | "medium" | "low";

export interface AlertItem {
  id: string;
  lotId?: string;
  level: AlertLevel;
  title: string;
  detail: string;
  time: string;
}

export const alerts: AlertItem[] = [
  {
    id: "a1",
    level: "high",
    title: "Stock d'aliment bas",
    detail: `Amorçage : ${feedReserve.starterKg} kg restants (seuil ${feedReserve.starterThresholdKg} kg)`,
    time: "Il y a 20 min",
  },
  {
    id: "a2",
    lotId: "B2",
    level: "medium",
    title: "Mortalité inhabituelle",
    detail: "Lot B2 : 8 sujets sur 24 h, au-dessus de la moyenne",
    time: "Il y a 2 h",
  },
  {
    id: "a3",
    lotId: "B2",
    level: "low",
    title: "Fin de ponte proche",
    detail: "Lot B2 : 58 semaines, réforme à prévoir",
    time: "Aujourd'hui",
  },
];

export interface FlockRow {
  id: string;
  name: string;
  birds: number;
  layRate: number;
  ageWeeks: number;
  feedKg: number;
  status: "optimal" | "a surveiller" | "reforme";
}

export const flocks: FlockRow[] = [
  { id: "A1", name: "Lot A10", birds: 2000, layRate: 94, ageWeeks: 42, feedKg: 1240, status: "optimal" },
  { id: "B2", name: "Lot B2", birds: 1800, layRate: 86, ageWeeks: 58, feedKg: 1180, status: "a surveiller" },
  { id: "C3", name: "Lot C3", birds: 1400, layRate: 91, ageWeeks: 30, feedKg: 980, status: "optimal" },
];

export interface ActivityItem {
  id: string;
  lotId?: string;
  type: "collecte" | "vente" | "entree" | "traitement";
  label: string;
  detail: string;
  amount: string;
  time: string;
  tone: Tone;
}

export const recentActivity: ActivityItem[] = [
  {
    id: "m1",
    lotId: "A10",
    type: "collecte",
    label: "Collecte d’œufs",
    detail: "Lot A10 · 820 œufs",
    amount: "+820",
    time: "07:40",
    tone: "brand",
  },
  {
    id: "m2",
    type: "vente",
    label: "Vente",
    detail: "Marché Central · 300 œufs",
    amount: "-300",
    time: "09:15",
    tone: "gold",
  },
  {
    id: "m3",
    type: "entree",
    label: "Entrée d’aliment",
    detail: `${feedReserve.receipt.product} · ${feedReserve.receipt.kg} kg`,
    amount: `+${feedReserve.receipt.kg}`,
    time: feedReserve.receipt.time,
    tone: "sky",
  },
  {
    id: "m4",
    lotId: "C3",
    type: "traitement",
    label: "Traitement",
    detail: "Vaccin Newcastle · Lot C3",
    amount: "1 lot",
    time: "14:30",
    tone: "clay",
  },
];

/** Libelle de date affiche dans la barre superieure (chaîne statique : demo). */
export const todayLabel = "Dimanche 29 novembre 2026";

// All demo journal entries belong to the same operating day.
export function getLotRecords(id: string) {
  return [
    ...recentActivity.filter(row => row.lotId === id).map(row => ({
      id: row.id, date: "2026-11-29", operation: row.label, detail: row.detail,
    })),
    ...alerts.filter(row => row.lotId === id).map(row => ({
      id: row.id, date: "2026-11-29", operation: row.title, detail: row.detail,
    })),
  ];
}

export interface CurrentUser {
  name: string;
  role: string;
  initials: string;
}

export const currentUser: CurrentUser = {
  name: "Awa Diallo",
  role: "Responsable d'exploitation",
  initials: "AD",
};

export interface NavItem {
  label: string;
  icon: string;
  href: string;
  active?: boolean;
  badge?: string;
}

export const demoMessages = [
  { sender: "Magasin", subject: "Réapprovisionnement en aliment", body: "Le stock d’amorçage est sous le seuil. Peux-tu confirmer la quantité à commander ?" },
  { sender: "Équipe de collecte", subject: "Relevé du matin disponible", body: "La collecte du jour a été enregistrée dans le journal de l’exploitation." },
];

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const navSections: NavSection[] = [
  {
    title: "Pilotage",
    items: [{ label: "Tableau de bord", icon: "layout", href: "/", active: true }],
  },
  {
    title: "Elevage",
    items: [
      { label: "Poules pondeuses", icon: "bird", href: "/elevage/lots" },
      { label: "Collectes d'oeufs", icon: "egg", href: "/elevage/collectes" },
      { label: "Sante & traitements", icon: "heart", href: "/elevage/sante" },
    ],
  },
  {
    title: "Stocks",
    items: [
      { label: "Inventaire oeufs", icon: "boxes", href: "/stocks/inventaire" },
      { label: "Aliments", icon: "wheat", href: "/stocks/aliments", badge: "Bas" },
      { label: "Medicaments", icon: "pill", href: "/stocks/medicaments" },
      { label: "Mouvements", icon: "arrows", href: "/stocks/mouvements" },
    ],
  },
  {
    title: "Commercial",
    items: [
      { label: "Ventes & factures", icon: "receipt", href: "/commercial/ventes" },
      { label: "Clients", icon: "users", href: "/commercial/clients" },
    ],
  },
  {
    title: "Analyse",
    items: [
      { label: "Statistiques", icon: "chart", href: "/analyse/statistiques" },
      { label: "Journal d'audit", icon: "scroll", href: "/analyse/audit" },
    ],
  },
];
