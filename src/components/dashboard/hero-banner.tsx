"use client";

import { Lottie } from "lottie-react";
import { CalendarDays, Plus, Receipt } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { currentUser } from "@/lib/mock-data";

/**
 * Bandeau d'accueil : salutation, statut de synchronisation (Lottie "pulse"),
 * actions rapides et animation decorative "sparkle".
 */
export function HeroBanner() {
  const firstName = currentUser.name.split(" ")[0];

  return (
    <section className="from-brand-700 to-brand-900 text-primary-foreground shadow-float relative overflow-hidden rounded-3xl bg-gradient-to-br p-6 sm:p-8">
      <div className="from-accent/30 pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-gradient-to-br to-transparent blur-2xl" />
      <div className="from-clay-500/25 pointer-events-none absolute -bottom-24 -left-10 size-64 rounded-full bg-gradient-to-tr to-transparent blur-2xl" />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <div className="flex items-center gap-2">
            <Lottie
              src="/lottie/pulse.json"
              loop
              autoplay
              className="size-7"
              aria-hidden="true"
            />
            <Badge className="bg-primary-foreground/15 text-primary-foreground">
              Donnees de demonstration
            </Badge>
          </div>

          <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
            Bonjour {firstName}
          </h2>
          <p className="text-primary-foreground/80 mt-2 text-sm">
            Voici l&apos;etat de votre exploitation aujourd&apos;hui. Les collectes sont
            stables et deux alertes demandent votre attention.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button variant="accent" size="sm">
              <Plus />
              Nouvelle collecte
            </Button>
            <Button
              size="sm"
              className="bg-primary-foreground/12 text-primary-foreground hover:bg-primary-foreground/20"
            >
              <Receipt />
              Enregistrer une vente
            </Button>
            <span className="text-primary-foreground/70 inline-flex items-center gap-1.5 text-xs">
              <CalendarDays className="size-3.5" />
              Mise a jour il y a 5 min
            </span>
          </div>
        </div>

        <Lottie
          src="/lottie/sparkle.json"
          loop
          autoplay
          className="hidden size-32 shrink-0 lg:block"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
