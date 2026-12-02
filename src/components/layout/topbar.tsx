"use client";

import { Bell, CalendarDays, Menu, Search } from "lucide-react";

import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { currentUser, todayLabel } from "@/lib/mock-data";

/** Barre superieure : titre de page, recherche, notifications et profil. */
export function Topbar({ onOpenSidebar }: { onOpenSidebar: () => void }) {
  return (
    <header className="border-border/70 bg-background/70 sticky top-0 z-30 border-b backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onOpenSidebar}
          aria-label="Ouvrir le menu"
        >
          <Menu className="size-5" />
        </Button>

        <div className="min-w-0">
          <h1 className="truncate text-base font-bold tracking-tight sm:text-lg">
            Tableau de bord
          </h1>
          <p className="text-muted-foreground hidden items-center gap-1 text-xs sm:flex">
            <CalendarDays className="size-3" />
            {todayLabel}
          </p>
        </div>

        <div className="relative ml-auto hidden w-72 md:block">
          <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <Input
            placeholder="Rechercher un lot, un client, une facture..."
            className="pl-9"
            aria-label="Recherche globale"
          />
        </div>

        <Button
          variant="outline"
          size="icon"
          className="relative ml-auto md:ml-0"
          aria-label="Notifications"
        >
          <Bell className="size-4" />
          <span className="bg-destructive text-destructive-foreground absolute -top-0.5 -right-0.5 grid size-4 place-items-center rounded-full text-[0.6rem] font-bold">
            3
          </span>
        </Button>

        <Avatar className="hidden sm:flex">{currentUser.initials}</Avatar>
      </div>
    </header>
  );
}
