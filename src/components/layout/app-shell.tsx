"use client";

import { useState } from "react";
import { X } from "lucide-react";

import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { Button } from "@/components/ui/button";

/**
 * Coquille de l'application : barre laterale (fixe sur desktop, panneau
 * coulissant sur mobile) + barre superieure + zone de contenu.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="app-canvas relative min-h-svh">
      <Sidebar className="fixed inset-y-0 left-0 z-40 hidden w-[272px] lg:flex" />

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Fermer le menu"
            onClick={() => setMobileOpen(false)}
            className="bg-foreground/40 absolute inset-0 backdrop-blur-sm"
          />
          <div className="animate-in slide-in-from-left duration-200 absolute inset-y-0 left-0 w-[280px]">
            <Sidebar className="h-full" onNavigate={() => setMobileOpen(false)} />
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-3"
              onClick={() => setMobileOpen(false)}
              aria-label="Fermer"
            >
              <X className="size-5" />
            </Button>
          </div>
        </div>
      ) : null}

      <div className="lg:pl-[272px]">
        <Topbar onOpenSidebar={() => setMobileOpen(true)} />
        <main className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-6 pb-16 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
