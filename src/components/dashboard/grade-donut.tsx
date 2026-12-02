import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { gradeDistribution } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

const RADIUS = 56;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Repartition du stock d'oeufs par calibre (anneau + legende). */
export function GradeDonut({ className }: { className?: string }) {
  const total = gradeDistribution.reduce((sum, slice) => sum + slice.value, 0);

  let running = 0;
  const segments = [];
  for (const slice of gradeDistribution) {
    const length = (slice.value / total) * CIRCUMFERENCE;
    segments.push({ ...slice, length, offset: running });
    running += length;
  }

  return (
    <Card className={className}>
      <CardHeader>
        <div>
          <CardTitle>Stock par calibre</CardTitle>
          <CardDescription>Repartition actuelle</CardDescription>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-6">
        <div className="relative size-40">
          <svg viewBox="0 0 140 140" className="size-full -rotate-90">
            <circle
              cx="70"
              cy="70"
              r={RADIUS}
              fill="none"
              stroke="var(--color-muted)"
              strokeWidth="14"
            />
            {segments.map((segment) => (
              <circle
                key={segment.label}
                cx="70"
                cy="70"
                r={RADIUS}
                fill="none"
                stroke={segment.color}
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={`${segment.length} ${CIRCUMFERENCE - segment.length}`}
                strokeDashoffset={-segment.offset}
              />
            ))}
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <p className="text-xl font-bold tracking-tight">{formatNumber(total)}</p>
              <p className="text-muted-foreground text-xs">oeufs</p>
            </div>
          </div>
        </div>

        <ul className="w-full space-y-2">
          {gradeDistribution.map((slice) => (
            <li key={slice.label} className="flex items-center gap-3 text-sm">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: slice.color }}
              />
              <span className="flex-1">{slice.label}</span>
              <span className="text-muted-foreground">
                {Math.round((slice.value / total) * 100)} %
              </span>
              <span className="w-16 text-right font-medium">
                {formatNumber(slice.value)}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
