"use client";

import { useCallback, useState } from "react";
import { track } from "@/lib/analytics";
import { FLOOR_PLANS } from "@/lib/content";
import { ConfigLink } from "./Actions";
import { Lightbox } from "./Lightbox";

export function FloorPlans() {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const [viewed, setViewed] = useState(false);
  const plan = FLOOR_PLANS[current];

  const selectPlan = (i: number) => {
    setCurrent(i);
    track("floor_plan_view", { configuration: FLOOR_PLANS[i].config, mode: "preview" });
  };

  const openViewer = () => {
    setOpen(true);
    setViewed(true);
    track("floor_plan_view", { configuration: plan.config, mode: "fullscreen" });
  };

  const close = useCallback(() => setOpen(false), []);

  return (
    <div className="plans" id="floor-plans">
      <div className="plans__head">
        <h3 className="price-table__title">
          Floor <b>plans</b>
        </h3>
        <div className="plans__tabs" role="tablist" aria-label="Floor plans">
          {FLOOR_PLANS.map((p, i) => (
            <button key={p.tab} type="button" role="tab" aria-selected={i === current} onClick={() => selectPlan(i)}>
              {p.tab}
            </button>
          ))}
        </div>
      </div>
      <div className="plans__body">
        <button type="button" className="plans__figure" aria-label="Open floor plan full screen" onClick={openViewer}>
          <img
            src={plan.src}
            srcSet={plan.srcSet}
            sizes="(max-width: 900px) 100vw, 50vw"
            alt={plan.alt}
            width="1200"
            height="1688"
            loading="lazy"
          />
          <span className="plans__expand">View full screen</span>
        </button>
        <div className="plans__info">
          <p className="plans__wing">{plan.wing}</p>
          <p className="plans__desc">{plan.desc}</p>
          <ConfigLink config={plan.config} className="btn btn--red">
            <span>Get unit plans &amp; cost sheet</span>
            <i>&rarr;</i>
          </ConfigLink>
          <p className="plans__note">
            Plans are from the project brochure and are for representation only. Final layouts are subject to approvals.
          </p>
        </div>
      </div>
      {viewed && <Lightbox open={open} onClose={close} src={plan.src} alt={plan.alt} label="Floor plan" />}
    </div>
  );
}
