"use client";

import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { track } from "@/lib/analytics";
import { FLOOR_PLANS } from "@/lib/content";
import { useIsClient } from "@/lib/useIsClient";
import { ConfigLink } from "./Actions";
import { useLanding } from "./LandingProvider";

export function FloorPlans() {
  const { lockScroll } = useLanding();
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [viewed, setViewed] = useState(false);
  // The viewer is portalled to <body> so no transformed ancestor can break its fixed positioning.
  const isClient = useIsClient();
  const plan = FLOOR_PLANS[current];

  const lastFocus = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const boxImgRef = useRef<HTMLImageElement>(null);
  const zoomPoint = useRef({ x: 0.5, y: 0.5 });

  const selectPlan = (i: number) => {
    setCurrent(i);
    track("floor_plan_view", { configuration: FLOOR_PLANS[i].config, mode: "preview" });
  };

  const openViewer = () => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setOpen(true);
    setViewed(true);
    lockScroll(true);
    track("floor_plan_view", { configuration: plan.config, mode: "fullscreen" });
  };

  const close = () => {
    if (!open) return;
    setOpen(false);
    setZoomed(false);
    lockScroll(false);
    lastFocus.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (open) closeRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setZoomed(false);
      lockScroll(false);
      lastFocus.current?.focus({ preventScroll: true });
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, lockScroll]);

  const onImageClick = (e: MouseEvent<HTMLImageElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    zoomPoint.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    setZoomed((z) => !z);
  };

  // Centre the zoomed plan on the point that was tapped.
  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    const img = boxImgRef.current;
    if (!zoomed || !scroller || !img) return;
    const z = img.getBoundingClientRect();
    scroller.scrollLeft = z.width * zoomPoint.current.x - scroller.clientWidth / 2;
    scroller.scrollTop = z.height * zoomPoint.current.y - scroller.clientHeight / 2;
  }, [zoomed]);

  const lightbox = (
    <div
      className={`lightbox${open ? " is-open" : ""}${zoomed ? " is-zoomed" : ""}`}
      id="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Floor plan"
      aria-hidden={!open}
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget || e.target === scrollerRef.current) close();
      }}
    >
      <button type="button" className="pop-close" aria-label="Close floor plan" ref={closeRef} onClick={close}>
        <i></i>
        <i></i>
      </button>
      <div className="lightbox__scroller" ref={scrollerRef}>
        {viewed && <img ref={boxImgRef} src={plan.src} alt={plan.alt} onClick={onImageClick} />}
      </div>
      <p className="lightbox__hint">Tap the plan to zoom</p>
    </div>
  );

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
      {isClient && createPortal(lightbox, document.body)}
    </div>
  );
}
