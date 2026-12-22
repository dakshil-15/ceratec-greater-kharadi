"use client";

import type { CSSProperties, MouseEvent } from "react";
import { Brand } from "@/components/Brand";
import { MENU_LINKS, NAV_LINKS } from "@/lib/content";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import { WhatsAppLink } from "./Actions";
import { useLanding } from "./LandingProvider";

export function Nav() {
  const { menuOpen, setMenuOpen } = useLanding();
  return (
    <header className="nav">
      <Brand href="#top" />
      <nav className="nav__links" aria-label="Primary">
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} data-hover>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="nav__cta">
        <a href={PHONE_TEL} className="nav__phone" data-hover>
          <span>Call</span> {PHONE_DISPLAY}
        </a>
        <a href="#enquire" className="btn btn--red btn--sm" data-hover>
          <span>Enquire</span>
        </a>
        <button
          type="button"
          className="nav__burger"
          aria-controls="menu"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i></i>
          <i></i>
        </button>
      </div>
    </header>
  );
}

export function MobileMenu() {
  const { menuOpen, setMenuOpen, scrollToTarget } = useLanding();

  // Scroll only after the lock is released, otherwise Lenis measures the target against the locked layout.
  const onLink = (e: MouseEvent<HTMLAnchorElement>) => {
    const id = e.currentTarget.getAttribute("href")!;
    setMenuOpen(false);
    if (!id.startsWith("#")) return;
    e.preventDefault();
    const target = document.querySelector(id);
    if (!target) return;
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToTarget(target)));
  };

  return (
    <div className={menuOpen ? "menu is-open" : "menu"} id="menu" aria-hidden={!menuOpen} data-lenis-prevent>
      <span className="menu__bg" aria-hidden="true">
        <span className="menu__ring"></span>
      </span>
      <nav className="menu__links" aria-label="Mobile">
        {MENU_LINKS.map((l, i) => (
          <a key={l.href} href={l.href} style={{ "--i": i } as CSSProperties} onClick={onLink}>
            <small>{String(i + 1).padStart(2, "0")}</small>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="menu__foot" style={{ "--i": MENU_LINKS.length } as CSSProperties}>
        <a href={PHONE_TEL} className="menu__call" onClick={() => setMenuOpen(false)}>
          <span>Call</span>
          {PHONE_DISPLAY}
        </a>
        <div className="menu__actions">
          <WhatsAppLink className="menu__wa">WhatsApp</WhatsAppLink>
          <a href="#enquire" className="btn btn--red" onClick={onLink}>
            <span>Enquire Now</span>
            <i>&rarr;</i>
          </a>
        </div>
        <p className="menu__script">Kharadi</p>
      </div>
    </div>
  );
}
