"use client";

import { useEffect, useRef, useState } from "react";
import { CONNECT_TABS } from "@/lib/content";
import { animateListIn } from "@/lib/landing/motion";

const MAX_KM = 16;

function fillDistances(panel: Element) {
  const rows = [...panel.querySelectorAll<HTMLLIElement>("li")];
  rows.forEach((li) => li.style.setProperty("--w", "0"));
  requestAnimationFrame(() =>
    requestAnimationFrame(() =>
      rows.forEach((li, i) => {
        li.style.transitionDelay = `${i * 0.06}s`;
        li.style.setProperty("--w", String(Math.min(1, parseFloat(li.dataset.km ?? "0") / MAX_KM)));
      })
    )
  );
}

export function ConnectTabs() {
  const [active, setActive] = useState(CONNECT_TABS[0].id);
  const rootRef = useRef<HTMLDivElement>(null);
  const prevActive = useRef(active);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        const panel = root.querySelector(".dist.is-active");
        if (panel) fillDistances(panel);
        io.disconnect();
      },
      { threshold: 0.3 }
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (prevActive.current === active) return;
    prevActive.current = active;
    const panel = rootRef.current?.querySelector(`[data-cpanel="${active}"]`);
    if (!panel) return;
    fillDistances(panel);
    animateListIn([...panel.querySelectorAll("li")]);
  }, [active]);

  return (
    <div className="connect" ref={rootRef}>
      <div className="connect__tabs" role="tablist" aria-label="Distance categories">
        {CONNECT_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={tab.id === active}
            data-ctab={tab.id}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="connect__panels">
        {CONNECT_TABS.map((tab) => (
          <ul key={tab.id} className={tab.id === active ? "dist is-active" : "dist"} data-cpanel={tab.id}>
            {tab.places.map(([place, km]) => (
              <li key={place} data-km={km}>
                <span>{place}</span>
                <b>{km} Km</b>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
