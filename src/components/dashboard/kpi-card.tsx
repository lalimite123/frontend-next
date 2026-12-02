import {
  Banknote,
  Bird,
  Egg,
  TrendingDown,
  TrendingUp,
  Wheat,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { KpiStat, Tone } from "@/lib/mock-data";
import { cn, formatFcfaCompact, formatNumber } from "@/lib/utils";

/** Couleurs associees a chaque "ton" du design system (puce + courbe). */
const toneStyles: Record<Tone, { chip: string; stroke: string }> = {
  brand: { chip: "bg-primary/12 text-brand-700", stroke: "#4e6028" },
  gold: { chip: "bg-accent/18 text-clay-600", stroke: "#dfa521" },
  clay: { chip: "bg-clay-100 text-clay-600", stroke: "#bc7046" },
  sky: { chip: "bg-brand-100 text-brand-700", stroke: "#7d9740" },
};

const iconMap: Record<KpiStat["icon"], LucideIcon> = {
  eggs: Egg,
  flock: Bird,
  revenue: Banknote,
  feed: Wheat,
};

function formatValue(stat: KpiStat) {
  switch (stat.format) {
    case "percent":
      return `${formatNumber(stat.value)} %`;
    case "fcfa-compact":
      return formatFcfaCompact(stat.value);
    case "kg":
      return `${formatNumber(stat.value)} kg`;
    default:
      return formatNumber(stat.value);
  }
}

/** Petite courbe de tendance (SVG) tracee a partir d'une serie de valeurs. */
function Sparkline({
  data,
  stroke,
  className,
}: {
  data: number[];
  stroke: string;
  className?: string;
}) {
  const width = 120;
  const height = 40;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - ((value - min) / span) * height;
    return [x, y] as const;
  });

  const line = points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");
  const area = `${line} L${width},${height} L0,${height} Z`;
  const gradientId = `spark-${stroke.replace("#", "")}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.28" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gradientId})`} />
      <path
        d={line}
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Carte d'indicateur cle (KPI) du tableau de bord. */
export function KpiCard({ stat }: { stat: KpiStat }) {
  const tone = toneStyles[stat.tone];
  const Icon = iconMap[stat.icon];
  const positive = stat.delta >= 0;
  const Trend = positive ? TrendingUp : TrendingDown;

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-xl",
            tone.chip,
          )}
        >
          <Icon className="size-5" />
        </div>
        <Badge variant={positive ? "success" : "destructive"}>
          <Trend className="size-3" />
          {positive ? "+" : ""}
          {stat.delta.toFixed(1)} %
        </Badge>
      </div>

      <p className="text-muted-foreground mt-4 text-xs font-medium">{stat.label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight">{formatValue(stat)}</p>

      <Sparkline data={stat.trend} stroke={tone.stroke} className="mt-3 h-10 w-full" />
    </Card>
  );
}
