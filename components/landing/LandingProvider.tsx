"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import type Lenis from "lenis";
import { initClickTracking, track } from "@/lib/analytics";
import { STORAGE_KEYS } from "@/lib/site";

export type Popup = "drawer" | "modal" | null;
export type DrawerIntent = "enquiry" | "visit";

export type Selection = {
  config: string;
  variant: string;
  token: string;
};

type LandingContextValue = {
  lenisRef: RefObject<Lenis | null>;
  lockScroll: (on: boolean) => void;
  scrollToTarget: (target: Element | 0) => void;

  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;

  popup: Popup;
  popupRef: RefObject<Popup>;
  drawerIntent: DrawerIntent;
  openDrawer: (intent: DrawerIntent) => void;
  openModal: () => void;
  closePopup: () => void;

  selection: Selection;
  selectVariant: (variant: string) => void;
  setConfig: (config: string) => void;
  setToken: (token: string) => void;
};

const LandingContext = createContext<LandingContextValue | null>(null);

export function useLanding() {
  const ctx = useContext(LandingContext);
  if (!ctx) throw new Error("useLanding must be used inside <LandingProvider>");
  return ctx;
}

const baseConfig = (variant: string) => (variant.startsWith("4.5") ? "4.5 BHK Duplex" : variant.slice(0, 5));

export const markPopupSeen = () => {
  try {
    sessionStorage.setItem(STORAGE_KEYS.popup, "1");
  } catch {}
};

export function LandingProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [popup, setPopup] = useState<Popup>(null);
  const popupRef = useRef<Popup>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [drawerIntent, setDrawerIntent] = useState<DrawerIntent>("enquiry");
  const [selection, setSelection] = useState<Selection>({ config: "", variant: "", token: "" });

  const lockScroll = useCallback((on: boolean) => {
    document.documentElement.classList.toggle("is-locked", on);
    const lenis = lenisRef.current;
    if (lenis) {
      if (on) lenis.stop();
      else lenis.start();
    }
  }, []);

  const scrollToTarget = useCallback((target: Element | 0) => {
    const lenis = lenisRef.current;
    if (lenis) lenis.scrollTo(target as HTMLElement | 0, { duration: 1.6 });
    else if (target === 0) window.scrollTo({ top: 0, behavior: "smooth" });
    else target.scrollIntoView({ behavior: "smooth" });
  }, []);

  const show = useCallback((next: Exclude<Popup, null>) => {
    if (popupRef.current === next) return;
    if (!popupRef.current) lastFocus.current = document.activeElement as HTMLElement | null;
    popupRef.current = next;
    setPopup(next);
    track("enquiry_modal_open", { form: next === "modal" ? "Popup" : "Sidebar" });
  }, []);

  const openDrawer = useCallback(
    (intent: DrawerIntent) => {
      markPopupSeen();
      setDrawerIntent(intent);
      show("drawer");
    },
    [show]
  );

  const openModal = useCallback(() => show("modal"), [show]);

  const closePopup = useCallback(() => {
    if (!popupRef.current) return;
    popupRef.current = null;
    setPopup(null);
    lastFocus.current?.focus?.({ preventScroll: true });
  }, []);

  // Only react to changes: on mount the preloader owns the scroll lock.
  const prevPopup = useRef<Popup>(null);
  useEffect(() => {
    if (prevPopup.current === popup) return;
    prevPopup.current = popup;
    lockScroll(popup !== null);
  }, [popup, lockScroll]);

  const prevMenuOpen = useRef(false);
  useEffect(() => {
    if (prevMenuOpen.current === menuOpen) return;
    prevMenuOpen.current = menuOpen;
    document.body.classList.toggle("menu-open", menuOpen);
    lockScroll(menuOpen);
  }, [menuOpen, lockScroll]);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    initClickTracking(signal);

    document.addEventListener(
      "keydown",
      (e) => {
        if (e.key !== "Escape") return;
        setMenuOpen(false);
        closePopup();
      },
      { signal }
    );

    const desktop = window.matchMedia("(min-width: 1101px)");
    desktop.addEventListener("change", (e) => e.matches && setMenuOpen(false), { signal });

    // Menu links scroll themselves once the scroll lock is released.
    document.addEventListener(
      "click",
      (e) => {
        const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
        if (!a || a.closest("#menu")) return;
        const id = a.getAttribute("href")!;
        const target = id === "#top" ? 0 : document.querySelector(id);
        if (target === null) return;
        e.preventDefault();
        scrollToTarget(target);
      },
      { signal }
    );

    const planMap = document.querySelector(".plan__map");
    let seenPlan: IntersectionObserver | undefined;
    if (planMap) {
      seenPlan = new IntersectionObserver(
        ([en]) => {
          if (!en.isIntersecting) return;
          seenPlan?.disconnect();
          track("masterplan_view");
        },
        { threshold: 0.5 }
      );
      seenPlan.observe(planMap);
    }

    return () => {
      controller.abort();
      seenPlan?.disconnect();
      document.body.classList.remove("menu-open");
      document.documentElement.classList.remove("is-locked");
    };
  }, [closePopup, scrollToTarget]);

  const selectVariant = useCallback(
    (variant: string) => setSelection((s) => ({ ...s, config: baseConfig(variant), variant })),
    []
  );
  const setConfig = useCallback((config: string) => setSelection((s) => ({ ...s, config, variant: "" })), []);
  const setToken = useCallback((token: string) => setSelection((s) => ({ ...s, token })), []);

  const value = useMemo<LandingContextValue>(
    () => ({
      lenisRef,
      lockScroll,
      scrollToTarget,
      menuOpen,
      setMenuOpen,
      popup,
      popupRef,
      drawerIntent,
      openDrawer,
      openModal,
      closePopup,
      selection,
      selectVariant,
      setConfig,
      setToken,
    }),
    [
      lockScroll,
      scrollToTarget,
      menuOpen,
      popup,
      drawerIntent,
      openDrawer,
      openModal,
      closePopup,
      selection,
      selectVariant,
      setConfig,
      setToken,
    ]
  );

  return <LandingContext.Provider value={value}>{children}</LandingContext.Provider>;
}
