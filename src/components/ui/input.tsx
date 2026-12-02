import * as React from "react";

import { cn } from "@/lib/utils";

/** Champ de saisie du design system (recherche, formulaires). */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "border-border bg-card text-foreground placeholder:text-muted-foreground/80 h-10 w-full rounded-xl border px-3 text-sm shadow-soft outline-none transition-colors",
        "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
