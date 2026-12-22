"use client";

import { useEffect, useState } from "react";
import { SPECS } from "@/lib/content";
import { refreshScrollTriggers } from "@/lib/landing/motion";
import { MoreButton } from "./MoreButton";

export function Specs() {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (expanded) refreshScrollTriggers();
  }, [expanded]);

  return (
    <section className="specs" aria-label="Specifications">
      <header className="section-head section-head--light">
        <p className="kicker kicker--light">Specifications</p>
        <h2 className="display">
          Built to <em>last.</em>
          <br />
          Finished to <em>delight.</em>
        </h2>
      </header>
      <div className={expanded ? "specs__grid" : "specs__grid is-collapsed"} id="specs-grid">
        {SPECS.map((spec, i) => (
          <article key={spec.title} className="spec">
            <span className="spec__no">{String(i + 1).padStart(2, "0")}</span>
            <h3>{spec.title}</h3>
            <p>{spec.text}</p>
          </article>
        ))}
      </div>
      <MoreButton controls="specs-grid" expanded={expanded} onExpand={() => setExpanded(true)}>
        View all {SPECS.length} specifications
      </MoreButton>
    </section>
  );
}
