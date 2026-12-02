import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Fusionne des classes Tailwind conditionnelles en resolvant les conflits.
 * Base commune a tous les composants UI (convention shadcn/ui).
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formate un nombre entier selon les conventions francaises (espaces insecables). */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("fr-FR").format(value);
}

/** Formate un montant en francs CFA, sans decimales. */
export function formatFcfa(value: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(Math.round(value))} FCFA`;
}

/** Formate un montant en FCFA abrege (ex. 4,2 M FCFA) pour les cartes KPI. */
export function formatFcfaCompact(value: number): string {
  if (Math.abs(value) >= 1_000_000) {
    return `${new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 }).format(
      value / 1_000_000,
    )} M FCFA`;
  }
  if (Math.abs(value) >= 1_000) {
    return `${new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(
      value / 1_000,
    )} k FCFA`;
  }
  return formatFcfa(value);
}
