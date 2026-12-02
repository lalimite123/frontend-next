import { AlertTriangle, CircleAlert, ShieldCheck, type LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { alerts, type AlertLevel } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const levelStyles: Record<
  AlertLevel,
  {
    Icon: LucideIcon;
    chip: string;
    variant: "destructive" | "accent" | "primary";
    label: string;
  }
> = {
  high: {
    Icon: AlertTriangle,
    chip: "bg-destructive/12 text-destructive",
    variant: "destructive",
    label: "Critique",
  },
  medium: {
    Icon: CircleAlert,
    chip: "bg-accent/18 text-clay-600",
    variant: "accent",
    label: "Attention",
  },
  low: {
    Icon: ShieldCheck,
    chip: "bg-brand-100 text-brand-700",
    variant: "primary",
    label: "Info",
  },
};

/** Alertes operationnelles : stock bas, mortalite, fin de ponte. */
export function AlertsList({ className }: { className?: string }) {
  return (
    <Card className={className}>
      <CardHeader>
        <div>
          <CardTitle>Alertes</CardTitle>
          <CardDescription>{alerts.length} points a surveiller</CardDescription>
        </div>
        <Badge variant="destructive">{alerts.length}</Badge>
      </CardHeader>

      <CardContent className="pt-0">
        <ul className="divide-border/70 divide-y">
          {alerts.map((alert) => {
            const style = levelStyles[alert.level];
            return (
              <li key={alert.id} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                <div
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-xl",
                    style.chip,
                  )}
                >
                  <style.Icon className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-semibold">{alert.title}</p>
                    <Badge variant={style.variant}>{style.label}</Badge>
                  </div>
                  <p className="text-muted-foreground mt-0.5 text-xs">{alert.detail}</p>
                </div>
                <span className="text-muted-foreground shrink-0 text-xs">
                  {alert.time}
                </span>
              </li>
            );
          })}
        </ul>
        <Separator className="mt-4 opacity-60" />
      </CardContent>
    </Card>
  );
}
