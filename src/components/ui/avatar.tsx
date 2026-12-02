import * as React from "react";

import { cn } from "@/lib/utils";

/** Avatar circulaire avec anneau colore (identite visuelle du design system). */
function Avatar({
  className,
  ring = true,
  ...props
}: React.ComponentProps<"div"> & { ring?: boolean }) {
  return (
    <div
      data-slot="avatar"
      className={cn(
        "relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/12 text-sm font-semibold text-brand-700 select-none",
        ring &&
          "ring-2 ring-offset-2 ring-offset-card ring-accent/50",
        className,
      )}
      {...props}
    />
  );
}

export { Avatar };
