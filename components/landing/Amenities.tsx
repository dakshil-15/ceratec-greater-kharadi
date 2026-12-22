"use client";

import { useEffect, useRef, useState } from "react";
import { AMENITY_HIGHLIGHTS, AMENITY_TABS } from "@/lib/content";
import { animateListIn, refreshScrollTriggers } from "@/lib/landing/motion";
import { MoreButton } from "./MoreButton";

export function Amenities() {
  const [active, setActive] = useState(AMENITY_TABS[0].id);
  const [expanded, setExpanded] = useState(false);
  const panelsRef = useRef<HTMLDivElement>(null);
  const prevActive = useRef(active);

  useEffect(() => {
    if (prevActive.current === active) return;
    prevActive.current = active;
    const panel = panelsRef.current?.querySelector(`[data-panel="${active}"]`);
    if (panel) animateListIn([...panel.querySelectorAll("li")]);
  }, [active]);

  useEffect(() => {
    if (expanded) refreshScrollTriggers();
  }, [expanded]);

  return (
    <div className={expanded ? "amen" : "amen is-collapsed"} id="amenities">
      <div className="amen__head">
        <h3 className="amen__title">
          Landscapes that <b>breathe life.</b>
        </h3>
        <div className="amen__tabs" role="tablist" aria-label="Amenity categories">
          {AMENITY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={tab.id === active}
              data-tab={tab.id}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="amen__panels" ref={panelsRef}>
        <ul className="amen__list amen__list--top" data-panel="top">
          {AMENITY_HIGHLIGHTS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {AMENITY_TABS.map((tab) => (
          <ul key={tab.id} className={tab.id === active ? "amen__list is-active" : "amen__list"} data-panel={tab.id}>
            {tab.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
      <MoreButton controls="amenities" expanded={expanded} onExpand={() => setExpanded(true)}>
        View all 50+ amenities
      </MoreButton>
    </div>
  );
}
