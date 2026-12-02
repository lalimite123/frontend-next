import {
  ArrowLeftRight,
  Egg,
  Receipt,
  Syringe,
  type LucideIcon,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { recentActivity, type ActivityItem, type Tone } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const typeMeta: Record<ActivityItem["type"], { Icon: LucideIcon; label: string }> = {
  collecte: { Icon: Egg, label: "Collecte" },
  vente: { Icon: Receipt, label: "Vente" },
  entree: { Icon: ArrowLeftRight, label: "Entree" },
  traitement: { Icon: Syringe, label: "Traitement" },
};

const toneDot: Record<Tone, string> = {
  brand: "bg-primary",
  gold: "bg-accent",
  clay: "bg-clay-500",
  sky: "bg-brand-400",
};

/** Fil des derniers mouvements du jour. */
export function ActivityFeed({ className }: { className?: string }) {
  return (
    <Card className={className}>
      <CardHeader>
        <div>
          <CardTitle>Activite recente</CardTitle>
          <CardDescription>Aujourd&apos;hui</CardDescription>
        </div>
      </CardHeader>

      <CardContent>
        <ol className="relative space-y-4">
          <span className="bg-border absolute top-2 bottom-2 left-[15px] w-px" aria-hidden="true" />
          {recentActivity.map((item) => {
            const { Icon } = typeMeta[item.type];
            return (
              <li key={item.id} className="relative flex gap-3">
                <div className="bg-card border-border z-10 grid size-8 shrink-0 place-items-center rounded-full border">
                  <Icon className="text-muted-foreground size-4" />
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex items-center gap-2">
                    <span className={cn("size-2 shrink-0 rounded-full", toneDot[item.tone])} />
                    <p className="truncate text-sm font-medium">{item.label}</p>
                    <span className="text-muted-foreground ml-auto shrink-0 text-xs">
                      {item.time}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-2">
                    <p className="text-muted-foreground truncate text-xs">{item.detail}</p>
                    <Badge variant="outline" className="ml-auto">
                      {item.amount}
                    </Badge>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </CardContent>
    </Card>
  );
}
