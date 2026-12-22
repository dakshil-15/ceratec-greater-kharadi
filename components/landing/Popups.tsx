"use client";

import { useEffect, useRef } from "react";
import { CONSENT_LONG, CONSENT_SHORT } from "@/lib/content";
import { PHONE_DISPLAY, PHONE_TEL, STORAGE_KEYS } from "@/lib/site";
import { DrawerButton } from "./Actions";
import { markPopupSeen, useLanding } from "./LandingProvider";
import { LeadForm } from "./LeadForm";

/** Moves focus into a popup once its entrance transition has started. */
function useFocusOnOpen<T extends HTMLElement>(open: boolean) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => {
      ref.current
        ?.querySelector<HTMLInputElement>("input:not([type=checkbox]):not([type=radio]):not([type=hidden])")
        ?.focus({ preventScroll: true });
    }, 450);
    return () => clearTimeout(t);
  }, [open]);
  return ref;
}

export function Drawer() {
  const { popup, drawerIntent, closePopup } = useLanding();
  const open = popup === "drawer";
  const visit = drawerIntent === "visit";
  const ref = useFocusOnOpen<HTMLElement>(open);

  return (
    <>
      <DrawerButton className="side-tab">
        <span>Enquire Now</span>
      </DrawerButton>

      <div className={open ? "overlay is-open" : "overlay"} data-overlay onClick={closePopup}></div>

      <aside
        ref={ref}
        className={["drawer", open && "is-open", visit && "is-visit"].filter(Boolean).join(" ")}
        id="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        aria-hidden={!open}
        data-lenis-prevent
      >
        <button type="button" className="pop-close" data-close aria-label="Close form" onClick={closePopup}>
          <i></i>
          <i></i>
        </button>
        <div className="drawer__mode drawer__mode--enquire">
          <p className="kicker kicker--light">Priority Access</p>
          <h2 className="drawer__title" id="drawer-title">
            Get the <em>early advantage.</em>
          </h2>
          <p className="drawer__lede">
            Floor plans, launch pricing and Platinum / Gold token benefits, before public launch.
          </p>
        </div>
        <div className="drawer__mode drawer__mode--visit">
          <p className="kicker kicker--light">Site Visit</p>
          <h2 className="drawer__title">
            Book a <em>site visit.</em>
          </h2>
          <p className="drawer__lede">Pick a day and our team will confirm the time and share directions to the site.</p>
        </div>

        <LeadForm
          formName="Sidebar"
          idPrefix="d"
          compact
          withEmail
          withVisitDate
          withConfig
          intent={drawerIntent}
          consentText={CONSENT_LONG}
          submitLabel={visit ? "Request Site Visit" : "Get Early Access"}
        />

        <a href={PHONE_TEL} className="drawer__call">
          <span>Or call</span>
          {PHONE_DISPLAY}
        </a>
      </aside>
    </>
  );
}

export function Modal() {
  const { popup, popupRef, openModal, closePopup } = useLanding();
  const open = popup === "modal";
  const ref = useFocusOnOpen<HTMLDivElement>(open);

  // The popup only appears once the visitor has shown interest: a few seconds after reaching the offers,
  // or on desktop exit intent. Once per session, and never after they opened a form themselves or sent a lead.
  useEffect(() => {
    const seen = () => {
      try {
        return !!(sessionStorage.getItem(STORAGE_KEYS.popup) || localStorage.getItem(STORAGE_KEYS.lead));
      } catch {
        return false;
      }
    };
    if (seen()) return;

    const tryShow = () => {
      const body = document.body.classList;
      if (popupRef.current || seen() || body.contains("menu-open") || body.contains("is-loading")) return;
      markPopupSeen();
      openModal();
    };

    let timer: ReturnType<typeof setTimeout> | undefined;
    const advantage = document.getElementById("advantage");
    const offers = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        offers.disconnect();
        timer = setTimeout(tryShow, 5000);
      },
      { threshold: 0.25 }
    );
    if (advantage) offers.observe(advantage);

    const arrived = Date.now();
    const onMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget && e.clientY <= 0 && Date.now() - arrived > 15000) tryShow();
    };
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      offers.disconnect();
      clearTimeout(timer);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [openModal, popupRef]);

  return (
    <div
      ref={ref}
      className={open ? "modal is-open" : "modal"}
      id="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-hidden={!open}
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) closePopup();
      }}
    >
      <div className="modal__card">
        <button type="button" className="pop-close" data-close aria-label="Close form" onClick={closePopup}>
          <i></i>
          <i></i>
        </button>
        <figure className="modal__media">
          <img
            src="/assets/render-sky.webp"
            srcSet="/assets/render-sky-800.webp 800w, /assets/render-sky.webp 2400w"
            sizes="100vw"
            alt=""
            loading="lazy"
          />
          <figcaption>
            <span className="modal__badge">Pre-launch</span>
            <p className="modal__big">
              26 <small>Acres</small>
            </p>
            <p className="modal__sub">
              2, 3 &amp; 4.5 BHK from <b>&#8377;78.99 Lacs*</b>
            </p>
          </figcaption>
        </figure>
        <div className="modal__body">
          <p className="kicker kicker--light">Codename Greater Kharadi</p>
          <h2 className="modal__title" id="modal-title">
            Be first in <em>the circle.</em>
          </h2>
          <p className="modal__lede">Register now for priority inventory and the early advantage offer.</p>
          <LeadForm
            formName="Popup"
            idPrefix="m"
            compact
            consentText={CONSENT_SHORT}
            submitLabel="Unlock Early Access"
          />
        </div>
      </div>
    </div>
  );
}
