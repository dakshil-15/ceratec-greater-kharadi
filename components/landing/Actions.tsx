"use client";

import type { MouseEvent, ReactNode } from "react";
import { DEFAULT_WA_TEXT, whatsappLink } from "@/lib/site";
import { useLanding, type DrawerIntent } from "./LandingProvider";

type Common = { className?: string; children: ReactNode };

/** Link to the enquiry form that pre-selects a configuration in it. */
export function ConfigLink({ config, className, children }: Common & { config: string }) {
  const { selectVariant } = useLanding();
  return (
    <a href="#enquire" className={className} data-config={config} data-hover onClick={() => selectVariant(config)}>
      {children}
    </a>
  );
}

/** Link to the enquiry form that pre-selects an early-advantage token. */
export function TokenLink({ token, className, children }: Common & { token: string }) {
  const { setToken } = useLanding();
  return (
    <a href="#enquire" className={className} data-token={token} data-hover onClick={() => setToken(token)}>
      {children}
    </a>
  );
}

export function DrawerButton({ intent = "enquiry", className, children }: Common & { intent?: DrawerIntent }) {
  const { openDrawer, popup } = useLanding();
  return (
    <button
      type="button"
      className={className}
      data-drawer-open
      data-intent={intent === "visit" ? "visit" : undefined}
      aria-controls="drawer"
      aria-expanded={popup === "drawer"}
      data-hover
      onClick={() => openDrawer(intent)}
    >
      {children}
    </button>
  );
}

/** WhatsApp link whose message carries the chosen configuration and ad source. */
export function WhatsAppLink({ className, children, hover = false }: Common & { hover?: boolean }) {
  const { selection } = useLanding();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const utm = new URLSearchParams(window.location.search);
    const parts = ["Hi, I'm interested in Codename Greater Kharadi, Awhalwadi."];
    const config = selection.variant || selection.config;
    if (config) parts.push(`Configuration: ${config}.`);
    const source = ["utm_source", "utm_medium", "utm_campaign"]
      .map((k) => utm.get(k))
      .filter(Boolean)
      .join(" / ");
    if (source) parts.push(`Source: ${source}`);
    e.currentTarget.href = whatsappLink(parts.join(" "));
  };

  return (
    <a
      href={whatsappLink(DEFAULT_WA_TEXT)}
      target="_blank"
      rel="noopener"
      className={className}
      data-wa
      data-hover={hover || undefined}
      onClick={onClick}
    >
      {children}
    </a>
  );
}
