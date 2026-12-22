// Events for GTM / GA4 / ad pixels. Never include name, phone or email.

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

export function placeOf(el: Element) {
  const box = el.closest("section, header, footer, .dock, .drawer, .modal, .menu");
  return box ? box.id || box.getAttribute("aria-label") || box.classList[0] : "page";
}

export function initClickTracking(signal: AbortSignal) {
  document.addEventListener(
    "click",
    (e) => {
      const el = (e.target as Element | null)?.closest("a, button");
      if (!el) return;
      if (el.matches('a[href^="tel:"]')) return track("call_click", { location: placeOf(el) });
      if (el.matches("[data-wa]")) return track("whatsapp_click", { location: placeOf(el) });
      if (el.matches('[data-drawer-open], a[href="#enquire"], .btn:not([type="submit"])')) {
        track("cta_click", {
          cta_text: (el.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 60),
          location: placeOf(el),
        });
      }
    },
    { signal }
  );

  document.addEventListener(
    "change",
    (e) => {
      const input = e.target as HTMLInputElement;
      if (input.matches('input[name="config"]')) {
        track("configuration_select", { configuration: input.value, location: placeOf(input) });
      }
    },
    { signal }
  );
}
