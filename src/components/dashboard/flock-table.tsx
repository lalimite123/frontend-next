import { Bird, Egg, Scale } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { flocks, type FlockRow } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

const statusMeta: Record<
  FlockRow["status"],
  { variant: "success" | "accent" | "destructive"; label: string }
> = {
  optimal: { variant: "success", label: "Optimal" },
  "a surveiller": { variant: "accent", label: "A surveiller" },
  reforme: { variant: "destructive", label: "Reforme" },
};

/** Tableau de suivi des lots de poules pondeuses. */
export function FlockTable({ className }: { className?: string }) {
  return (
    <Card className={className}>
      <CardHeader>
        <div>
          <CardTitle>Lots de pondeuses</CardTitle>
          <CardDescription>{flocks.length} lots actifs</CardDescription>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="text-muted-foreground border-border/70 border-b text-left text-xs">
                <th className="py-2.5 pr-4 font-medium">Lot</th>
                <th className="py-2.5 pr-4 font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Bird className="size-3.5" /> Sujets
                  </span>
                </th>
                <th className="py-2.5 pr-4 font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Egg className="size-3.5" /> Taux de ponte
                  </span>
                </th>
                <th className="py-2.5 pr-4 font-medium">Age</th>
                <th className="py-2.5 pr-4 font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Scale className="size-3.5" /> Aliment
                  </span>
                </th>
                <th className="py-2.5 font-medium">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-border/70 divide-y">
              {flocks.map((flock) => {
                const status = statusMeta[flock.status];
                return (
                  <tr key={flock.id} className="hover:bg-muted/50 transition-colors">
                    <td className="py-3 pr-4 font-semibold">{flock.name}</td>
                    <td className="py-3 pr-4">{formatNumber(flock.birds)}</td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2.5">
                        <Progress
                          value={flock.layRate}
                          className="h-1.5 w-24"
                          indicatorClassName="bg-primary"
                        />
                        <span className="text-xs font-medium">{flock.layRate} %</span>
                      </div>
                    </td>
                    <td className="text-muted-foreground py-3 pr-4">
                      {flock.ageWeeks} sem.
                    </td>
                    <td className="py-3 pr-4">{formatNumber(flock.feedKg)} kg</td>
                    <td className="py-3">
                      <Badge variant={status.variant}>{status.label}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
