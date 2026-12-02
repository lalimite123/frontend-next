"use client";

import { useState, type ReactNode } from "react";

// On short screens the same panels become pages, not a clipped stack.
export function PanelGroup({ panels }: { panels: { label: string; content: ReactNode }[] }) {
  const [index, select] = useState(0);
  return <div className="panel-group">
    <div className="panel-switch" role="group" aria-label="Compartiment affiché">
      {panels.map((p, i) => <button key={p.label} type="button" aria-pressed={index === i}
        onClick={() => select(i)}>{p.label}</button>)}
    </div>
    {panels.map((p, i) => <div className="compartment" key={p.label} data-selected={index === i}>{p.content}</div>)}
  </div>;
}
