"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeftRight,
  Bird,
  Boxes,
  ChartColumn,
  Egg,
  HeartPulse,
  LayoutDashboard,
  Pill,
  Receipt,
  ScrollText,
  Settings,
  Users,
  Wheat,
  type LucideIcon,
} from "lucide-react";

import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { currentUser, navSections } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

/** Correspondance nom d'icone (mock-data) -> composant lucide. */
const iconMap: Record<string, LucideIcon> = {
  layout: LayoutDashboard,
  bird: Bird,
  egg: Egg,
  heart: HeartPulse,
  boxes: Boxes,
  wheat: Wheat,
  pill: Pill,
  arrows: ArrowLeftRight,
  receipt: Receipt,
  users: Users,
  chart: ChartColumn,
  scroll: ScrollText,
};

const itemClass =
  "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors";

/**
 * Barre laterale de navigation : regroupee par domaine metier.
 * Sur desktop elle est fixe ; sur mobile elle est affichee dans un panneau
 * coulissant gere par AppShell.
 */
export function Sidebar({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "border-border/70 bg-card/85 flex h-full flex-col border-r backdrop-blur-xl",
        className,
      )}
    >
      <div className="flex items-center gap-3 px-5 py-5">
        <div className="bg-primary text-primary-foreground shadow-soft grid size-10 shrink-0 place-items-center rounded-2xl">
          <Egg className="size-5" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-bold tracking-tight">DjanguiCore</p>
          <p className="text-muted-foreground text-xs">Gestion des stocks</p>
        </div>
      </div>

      <Separator className="opacity-70" />

      <nav className="flex-1 overflow-y-auto px-3 py-3">
        {navSections.map((section) => (
          <div key={section.title} className="mb-4">
            <p className="text-muted-foreground/80 px-3 pb-2 text-[0.68rem] font-semibold tracking-wider uppercase">
              {section.title}
            </p>
            <ul className="space-y-1">
              {section.items.map((item) => {
                const Icon = iconMap[item.icon] ?? LayoutDashboard;
                const isActive = item.active ?? pathname === item.href;
                const content = (
                  <>
                    <Icon className="size-4 shrink-0" />
                    <span className="flex-1 truncate text-left">{item.label}</span>
                    {item.badge ? (
                      <Badge variant="destructive" className="px-2 py-0 text-[0.6rem]">
                        {item.badge}
                      </Badge>
                    ) : null}
                  </>
                );

                return (
                  <li key={item.label}>
                    {isActive ? (
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        aria-current="page"
                        className={cn(
                          itemClass,
                          "bg-primary text-primary-foreground shadow-soft",
                        )}
                      >
                        {content}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        title="Ecran a venir"
                        onClick={onNavigate}
                        className={cn(
                          itemClass,
                          "text-muted-foreground hover:bg-muted hover:text-foreground",
                        )}
                      >
                        {content}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="mt-auto p-3">
        <div className="border-border/70 bg-background/60 flex items-center gap-3 rounded-2xl border p-3">
          <Avatar>{currentUser.initials}</Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{currentUser.name}</p>
            <p className="text-muted-foreground truncate text-xs">{currentUser.role}</p>
          </div>
          <Settings className="text-muted-foreground size-4 shrink-0" />
        </div>
      </div>
    </aside>
  );
}
