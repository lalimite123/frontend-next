import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { eggCollection } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

/**
 * Histogramme des collectes d'oeufs sur 7 jours.
 * Chaque jour affiche la collecte totale (barre) avec les casses en surimpression.
 */
export function CollectionChart({ className }: { className?: string }) {
  const max = Math.max(...eggCollection.map((point) => point.collectes));
  const total = eggCollection.reduce((sum, point) => sum + point.collectes, 0);
  const broken = eggCollection.reduce((sum, point) => sum + point.casses, 0);

  return (
    <Card className={className}>
      <CardHeader>
        <div>
          <CardTitle>Collecte d&apos;oeufs</CardTitle>
          <CardDescription>7 derniers jours</CardDescription>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold tracking-tight">{formatNumber(total)}</p>
          <p className="text-muted-foreground text-xs">
            {formatNumber(broken)} casses
          </p>
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex h-48 items-end gap-2 sm:gap-3">
          {eggCollection.map((point) => (
            <div
              key={point.day}
              className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
            >
              <span className="text-xs font-semibold opacity-0 transition-opacity group-hover:opacity-100">
                {formatNumber(point.collectes)}
              </span>

              <div className="relative flex w-full flex-1 items-end">
                <div
                  className="from-brand-600 to-brand-400 group-hover:from-brand-700 group-hover:to-brand-500 w-full rounded-t-lg bg-gradient-to-t transition-all"
                  style={{ height: `${(point.collectes / max) * 100}%` }}
                  title={`${formatNumber(point.collectes)} oeufs collectes`}
                />
                <div
                  className="bg-destructive/45 absolute inset-x-0 bottom-0 rounded-t-sm"
                  style={{ height: `${(point.casses / max) * 100}%` }}
                  title={`${point.casses} casses`}
                />
              </div>

              <span className="text-muted-foreground text-xs">{point.day}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
