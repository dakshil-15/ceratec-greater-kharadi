import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { RefObject } from "react";
import { STORAGE_KEYS } from "@/lib/site";

declare global {
  interface Window {
    __gkMotion?: boolean;
  }
}

const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => [...c.querySelectorAll<T>(s)];

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Entrance for list items revealed by a tab switch. */
export function animateListIn(items: Element[]) {
  if (prefersReducedMotion() || !items.length) return;
  gsap.from(items, {
    y: 24,
    autoAlpha: 0,
    stagger: 0.035,
    duration: 0.8,
    ease: "expo.out",
    clearProps: "transform,opacity,visibility",
  });
}

export function refreshScrollTriggers() {
  ScrollTrigger.refresh();
}

function centreLocationMap(signal: AbortSignal) {
  const centre = () => {
    const el = $(".loc-map__scroller");
    if (!el || el.scrollWidth <= el.clientWidth) return;
    el.scrollLeft = el.scrollWidth * 0.69 - el.clientWidth / 2;
  };
  if (document.readyState === "complete") centre();
  else window.addEventListener("load", centre, { signal });
  window.addEventListener("orientationchange", () => setTimeout(centre, 300), { signal });
}

/**
 * Scroll choreography for the landing page. Runs once after hydration and returns a cleanup.
 * The markup it animates is server-rendered and never re-rendered by React, so GSAP can own its inline styles.
 */
export function initMotion({ lenisRef }: { lenisRef: RefObject<Lenis | null> }) {
  const reduceMotion = prefersReducedMotion();
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const controller = new AbortController();
  const { signal } = controller;
  const html = document.documentElement;

  window.__gkMotion = true;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
  centreLocationMap(signal);

  const loader = $(".loader");
  const loaderActive = !!loader && !loader.classList.contains("is-done");
  if (loaderActive) document.body.classList.add("is-loading");
  const finishLoading = () => {
    loader?.classList.add("is-done");
    document.body.classList.remove("is-loading");
  };

  if (reduceMotion) {
    html.classList.add("no-motion");
    finishLoading();
    const nav = $(".nav");
    const dock = $(".dock");
    const onScroll = () => {
      nav?.classList.toggle("is-scrolled", window.scrollY > 40);
      dock?.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener("scroll", onScroll, { passive: true, signal });
    onScroll();
    return () => {
      controller.abort();
      html.classList.remove("no-motion");
    };
  }

  gsap.registerPlugin(ScrollTrigger);

  // On fast jumps (menu links, End key, scrollbar drag) finish entrance animations at once,
  // so the visitor never lands on a section that is still fading in.
  ScrollTrigger.defaults({
    onEnter: (self) => {
      if (self.vars.scrub || self.vars.pin || !self.animation) return;
      if (Math.abs(self.getVelocity()) > 2500) self.animation.progress(1);
    },
  });

  /* Smooth scroll */
  const lenis = new Lenis({
    duration: 1.25,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
  lenisRef.current = lenis;

  const mm = gsap.matchMedia();
  // Phones get shorter pinned stories. Read inside function-based `end`s so a resize picks up the other value.
  const isPhone = () => window.matchMedia("(max-width: 900px)").matches;

  const ctx = gsap.context(() => {
    /* Preloader -> Hero intro */
    if (!loaderActive) {
      document.body.classList.remove("is-loading");
      lenis.start();
    } else {
      const heroChars = $$(".hero__greater .char");
      gsap.set(heroChars, { yPercent: 110 });
      gsap.set([".hero__eyebrow", ".hero__place", ".hero__sub", ".hero__base", ".nav"], { autoAlpha: 0 });
      gsap.set([".hero__eyebrow", ".hero__place", ".hero__sub"], { y: 20 });
      gsap.set(".hero__base", { y: 30 });
      gsap.set(".hero__script", { clipPath: "inset(0 100% 0 0)" });

      const counter = { v: 0 };
      const numEl = $(".loader__num");
      let introSeen = false;
      try {
        introSeen = !!sessionStorage.getItem(STORAGE_KEYS.intro);
      } catch {}
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      if (introSeen) intro.timeScale(3);

      intro
        .to(".loader__mark path", { strokeDashoffset: 0, duration: 1, ease: "power2.inOut" }, 0)
        .to(
          counter,
          {
            v: 26,
            duration: 1.1,
            ease: "power3.inOut",
            onUpdate: () => {
              if (numEl) numEl.textContent = String(Math.round(counter.v)).padStart(2, "0");
            },
          },
          0
        )
        .to(".loader__inner", { autoAlpha: 0, y: -30, duration: 0.4, ease: "power2.in" }, "+=0.05")
        .to(".loader__panel--a", { yPercent: -100, duration: 1, ease: "expo.inOut" }, "-=0.1")
        .to(".loader__panel--b", { yPercent: 100, duration: 1, ease: "expo.inOut" }, "<")
        .add(() => {
          document.body.classList.remove("is-loading");
          lenis.start();
          try {
            sessionStorage.setItem(STORAGE_KEYS.intro, "1");
          } catch {}
        }, "-=0.6")
        .to(heroChars, { yPercent: 0, duration: 1.4, stagger: 0.06 }, "-=0.85")
        .to(".hero__base", { autoAlpha: 1, y: 0, duration: 1.2 }, "<0.1")
        .to(".nav", { autoAlpha: 1, duration: 1 }, "<")
        .to(".hero__eyebrow", { autoAlpha: 1, y: 0, duration: 1.2 }, "<0.1")
        .to(".hero__script", { clipPath: "inset(0 0% 0 0)", duration: 1.8, ease: "power2.inOut" }, "<0.3")
        .to(".hero__place", { autoAlpha: 1, y: 0, duration: 1.2 }, "<0.5")
        .to(".hero__sub", { autoAlpha: 1, y: 0, duration: 1.2 }, "<0.15")
        .add(() => loader?.classList.add("is-done"));
    }

    /* Nav state + mobile dock */
    const nav = $(".nav")!;
    const dock = $(".dock")!;
    let lastY = 0;
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        nav.classList.toggle("is-scrolled", y > 40);
        nav.classList.toggle("is-hidden", y > lastY && y > window.innerHeight * 0.9);
        dock.classList.toggle("is-visible", y > window.innerHeight * 0.6);
        lastY = y;
      },
    });

    /* Hero scroll-out parallax */
    gsap
      .timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } })
      .to(".hero__title", { yPercent: -35, scale: 1.08, ease: "none" }, 0)
      .to(".hero__content", { autoAlpha: 0.15, ease: "none" }, 0)
      .fromTo(
        ".hero__base",
        { yPercent: 0, autoAlpha: 1 },
        { yPercent: 60, autoAlpha: 0, ease: "none", immediateRender: false },
        0
      );

    /* Marquee driven by time + scroll velocity */
    const mq = gsap.to(".marquee__track", { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
    ScrollTrigger.create({
      onUpdate: (self) => {
        const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300);
        gsap.to(mq, { timeScale: 1 + Math.abs(v), duration: 0.3, overwrite: true });
        gsap.to(mq, { timeScale: 1, duration: 1.2, delay: 0.3 });
      },
    });

    /* Dear Pune: the teaser film, told line by line on scroll */
    const filmLines = $$(".film__line");
    const filmFrames = $$(".film__frames img");
    const filmCount = $(".film__count b");
    gsap.set(filmLines, { autoAlpha: 0 });
    gsap.set(filmLines[0], { autoAlpha: 1 });
    gsap.set(filmFrames, { autoAlpha: 0 });
    gsap.set(filmFrames[0], { autoAlpha: 1 });

    let filmIdx = 0;
    let frameIdx = 0;
    const showFrame = (f: number) => {
      if (f === frameIdx) return;
      gsap.to(filmFrames[frameIdx], { autoAlpha: 0, duration: 1.1, ease: "power2.inOut", overwrite: true });
      gsap.fromTo(
        filmFrames[f],
        { autoAlpha: 0, scale: 1.14 },
        { autoAlpha: 1, scale: 1.02, duration: 2.4, ease: "expo.out", overwrite: true }
      );
      frameIdx = f;
    };
    const showFilmLine = (i: number) => {
      if (i === filmIdx) return;
      const dir = i > filmIdx ? 1 : -1;
      gsap.to(filmLines[filmIdx], {
        autoAlpha: 0,
        y: -30 * dir,
        filter: "blur(8px)",
        duration: 0.5,
        ease: "power2.in",
        overwrite: true,
      });
      const next = filmLines[i];
      gsap.fromTo(
        next,
        { autoAlpha: 0, y: 30 * dir, filter: "blur(8px)" },
        { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "expo.out", delay: 0.2, overwrite: true }
      );
      gsap.fromTo(
        $$(".w", next),
        { yPercent: 70, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.05, duration: 0.9, ease: "expo.out", delay: 0.25 }
      );
      showFrame(parseInt(next.dataset.frame ?? "0", 10) || 0);
      if (filmCount) filmCount.textContent = String(i + 1).padStart(2, "0");
      filmIdx = i;
    };

    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".film",
          start: "top top",
          end: () => "+=" + filmLines.length * (isPhone() ? 28 : 55) + "%",
          pin: ".film__stage",
          scrub: 0.5,
          onUpdate: (self) =>
            showFilmLine(Math.min(filmLines.length - 1, Math.floor(self.progress * filmLines.length * 0.999))),
        },
      })
      .fromTo(".film__bar i", { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0)
      .fromTo(".film__frames", { scale: 1 }, { scale: 1.12, ease: "none" }, 0);

    /* Counters */
    $$("[data-num]").forEach((el) => {
      const target = parseFloat(el.dataset.num ?? "0");
      const dec = parseInt(el.dataset.dec || "0", 10);
      const fmt = (v: number) => (el.dataset.sep ? Math.round(v).toLocaleString("en-IN") : v.toFixed(dec));
      const o = { v: 0 };
      el.textContent = fmt(0);
      gsap.to(o, {
        v: target,
        duration: 2.2,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%" },
        onUpdate: () => {
          el.textContent = fmt(o.v);
        },
      });
    });

    /* Trinity: one pinned "26", three meanings */
    const labels = $$(".trinity__label");
    const dots = $$(".trinity__dots li");
    gsap.set(labels.slice(1), { autoAlpha: 0 });

    let activeLabel = 0;
    const showLabel = (i: number) => {
      if (i === activeLabel) return;
      const prev = labels[activeLabel];
      const next = labels[i];
      const dir = i > activeLabel ? 1 : -1;
      gsap.to(prev, { autoAlpha: 0, y: -40 * dir, duration: 0.5, ease: "power2.in", overwrite: true });
      gsap.fromTo(
        next,
        { autoAlpha: 0, y: 50 * dir },
        { autoAlpha: 1, y: 0, duration: 0.9, ease: "expo.out", delay: 0.25, overwrite: true }
      );
      gsap.fromTo(
        $$(".w", next),
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.02, duration: 0.8, ease: "expo.out", delay: 0.35 }
      );
      dots.forEach((d, k) => d.classList.toggle("is-active", k === i));
      activeLabel = i;
    };

    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".trinity",
          start: "top top",
          end: () => (isPhone() ? "+=120%" : "+=220%"),
          pin: ".trinity__stage",
          scrub: 0.6,
          onUpdate: (self) => showLabel(Math.min(2, Math.floor(self.progress * 3))),
        },
      })
      .fromTo(".trinity__fill", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", ease: "none" }, 0)
      .fromTo(".trinity__num", { rotate: -4, scale: 0.92 }, { rotate: 0, scale: 1, ease: "none" }, 0);

    /* Circle reveal. Pinned triggers must be created in page order, so this follows Trinity. */
    gsap
      .timeline({
        scrollTrigger: { trigger: ".reveal", start: "top top", end: () => (isPhone() ? "+=80%" : "+=160%"), pin: ".reveal__stage", scrub: 0.6 },
      })
      .to(".reveal__media", { clipPath: "circle(85% at 50% 50%)", ease: "power2.inOut", duration: 1 }, 0)
      .to(".reveal__media img", { scale: 1, ease: "power2.out", duration: 1 }, 0)
      .to(".reveal__intro", { autoAlpha: 0, y: 40, ease: "power1.in", duration: 0.35 }, 0)
      .to(".reveal__shade", { opacity: 1, ease: "none", duration: 0.4 }, 0.65)
      .from(".reveal__copy > *", { y: 60, autoAlpha: 0, stagger: 0.1, ease: "expo.out", duration: 0.4 }, 0.7);

    /* Manifesto: words ignite as you read */
    gsap.to($$(".manifesto__text .w"), {
      opacity: 1,
      stagger: 0.1,
      ease: "none",
      scrollTrigger: { trigger: ".manifesto__text", start: "top 80%", end: "bottom 45%", scrub: true },
    });

    /* Township: horizontal on desktop, stacked on mobile */
    mm.add("(min-width: 901px)", () => {
      const track = $(".township__track")!;
      const distance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: ".township",
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      gsap.to(".township__progress span", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: ".township", start: "top top", end: () => "+=" + distance(), scrub: true },
      });

      $$(".panel--feature").forEach((panel) => {
        gsap.fromTo(
          $(".panel__media", panel),
          { clipPath: "inset(12% 12% 12% 12%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 95%", end: "center 55%", scrub: true },
          }
        );
        gsap.fromTo(
          $("img", panel),
          { scale: 1.3 },
          {
            scale: 1.02,
            ease: "none",
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          }
        );
        gsap.from($$(".panel__copy > *", panel), {
          y: 40,
          autoAlpha: 0,
          stagger: 0.08,
          ease: "expo.out",
          duration: 1.2,
          scrollTrigger: {
            trigger: panel,
            containerAnimation: tween,
            start: "left 70%",
            toggleActions: "play none none reverse",
          },
        });
      });
    });

    mm.add("(max-width: 900px)", () => {
      $$(".panel").forEach((panel) => {
        gsap.from(panel, {
          y: 60,
          autoAlpha: 0,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: panel, start: "top 85%" },
        });
        const img = $("img", panel);
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.25 },
            {
              scale: 1.02,
              ease: "none",
              scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        }
      });
    });

    /* Generic reveals */
    $$("[data-reveal]").forEach((el) =>
      gsap.from(el, { y: 60, autoAlpha: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } })
    );
    $$("main .kicker").forEach((el) =>
      gsap.from(el, { x: -30, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%" } })
    );
    $$(".section-head--light .display, .panel--intro .display, .enquire .display").forEach((el) =>
      gsap.from(el, { y: 70, autoAlpha: 0, duration: 1.5, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } })
    );

    /* Residences */
    gsap.from(".res-card", {
      y: 120,
      autoAlpha: 0,
      rotateX: 12,
      stagger: 0.15,
      duration: 1.6,
      ease: "expo.out",
      scrollTrigger: { trigger: ".res-grid", start: "top 82%" },
    });
    gsap.fromTo(
      ".duplex-visual__line",
      { scaleY: 0 },
      { scaleY: 1, duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: ".res-card--duplex", start: "top 70%" } }
    );
    $$(".res-card__big span").forEach((el) =>
      gsap.from(el, { yPercent: 40, autoAlpha: 0, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%" } })
    );

    /* Facts */
    gsap.from(".fact", {
      y: 60,
      autoAlpha: 0,
      stagger: 0.06,
      duration: 1.3,
      ease: "expo.out",
      scrollTrigger: { trigger: ".facts__grid", start: "top 82%" },
    });
    gsap.to(".facts__bg", {
      yPercent: 10,
      ease: "none",
      scrollTrigger: { trigger: ".facts", start: "top bottom", end: "bottom top", scrub: true },
    });

    /* Masterplan */
    gsap.fromTo(
      ".plan__map-inner img",
      { scale: 1.25 },
      { scale: 1, ease: "none", scrollTrigger: { trigger: ".plan__map", start: "top bottom", end: "center center", scrub: true } }
    );
    gsap.from(".deck", {
      y: 80,
      autoAlpha: 0,
      stagger: 0.12,
      duration: 1.4,
      ease: "expo.out",
      scrollTrigger: { trigger: ".decks", start: "top 85%" },
    });
    gsap.from(".amen", { y: 80, autoAlpha: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".amen", start: "top 85%" } });

    /* Air */
    gsap.fromTo(
      ".air__wind",
      { clipPath: "inset(0 0 0 100%)" },
      { clipPath: "inset(0 0 0 0%)", duration: 1.8, ease: "expo.inOut", scrollTrigger: { trigger: ".air__visual", start: "top 75%" } }
    );
    gsap.from(".air__green", {
      y: 80,
      autoAlpha: 0,
      rotate: 4,
      duration: 1.6,
      ease: "expo.out",
      delay: 0.5,
      scrollTrigger: { trigger: ".air__visual", start: "top 75%" },
    });
    gsap.from(".air__icons li", {
      y: 40,
      autoAlpha: 0,
      stagger: 0.08,
      duration: 1.2,
      ease: "expo.out",
      scrollTrigger: { trigger: ".air__icons", start: "top 90%" },
    });

    /* Price table */
    gsap.fromTo(
      ".price-table__media",
      { clipPath: "inset(100% 0 0 0)" },
      { clipPath: "inset(0% 0 0 0)", duration: 1.8, ease: "expo.inOut", scrollTrigger: { trigger: ".price-table", start: "top 75%" } }
    );
    gsap.from(".price-table__row, .phase", {
      x: 40,
      autoAlpha: 0,
      stagger: 0.06,
      duration: 1.1,
      ease: "expo.out",
      scrollTrigger: { trigger: ".price-table__body", start: "top 80%" },
    });

    /* Specs */
    gsap.from(".spec", {
      y: 60,
      autoAlpha: 0,
      stagger: 0.06,
      duration: 1.2,
      ease: "expo.out",
      scrollTrigger: { trigger: ".specs__grid", start: "top 85%" },
    });

    /* Location */
    gsap.fromTo(
      ".loc-map__canvas img",
      { scale: 1.15 },
      { scale: 1, ease: "none", scrollTrigger: { trigger: ".loc-map", start: "top bottom", end: "center center", scrub: true } }
    );
    gsap.from(".growth li", {
      y: 40,
      autoAlpha: 0,
      stagger: 0.06,
      duration: 1.2,
      ease: "expo.out",
      scrollTrigger: { trigger: ".growth", start: "top 88%" },
    });

    /* Ledger */
    $$(".ledger__row").forEach((row) => {
      gsap
        .timeline({ scrollTrigger: { trigger: row, start: "top 88%" } })
        .fromTo(row, { "--line": 0 }, { "--line": 1, duration: 1.4, ease: "expo.inOut" }, 0)
        .from($$(".ledger__k, .ledger__v", row), { y: 30, autoAlpha: 0, stagger: 0.08, duration: 1.1, ease: "expo.out" }, 0.15)
        .from($(".ledger__check", row), { scale: 0, rotate: -90, duration: 0.8, ease: "back.out(2)" }, 0.45);
    });

    /* Advantage plates */
    gsap.to(".advantage__bg", {
      yPercent: 12,
      ease: "none",
      scrollTrigger: { trigger: ".advantage", start: "top bottom", end: "bottom top", scrub: true },
    });
    gsap.from(".plate", {
      y: 100,
      autoAlpha: 0,
      stagger: 0.18,
      duration: 1.5,
      ease: "expo.out",
      scrollTrigger: { trigger: ".plates", start: "top 80%" },
    });
    $$("[data-count]").forEach((el) => {
      const target = parseFloat(el.dataset.count ?? "0");
      const o = { v: 0 };
      gsap.to(o, {
        v: target,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%" },
        onUpdate: () => {
          el.textContent = `₹${o.v.toFixed(1)} Lacs`;
        },
      });
    });

    /* Legacy */
    gsap.fromTo(
      ".legacy__media",
      { clipPath: "inset(0 0 100% 0)" },
      { clipPath: "inset(0 0 0% 0)", duration: 1.8, ease: "expo.inOut", scrollTrigger: { trigger: ".legacy", start: "top 70%" } }
    );
    gsap.fromTo(
      ".legacy__media img",
      { scale: 1.3 },
      { scale: 1, duration: 2.4, ease: "expo.out", scrollTrigger: { trigger: ".legacy", start: "top 70%" } }
    );
    gsap.from(".legacy__copy > *", {
      y: 50,
      autoAlpha: 0,
      stagger: 0.12,
      duration: 1.4,
      ease: "expo.out",
      scrollTrigger: { trigger: ".legacy__copy", start: "top 80%" },
    });
    gsap.from(".legacy__stats li", {
      y: 50,
      autoAlpha: 0,
      stagger: 0.1,
      duration: 1.3,
      ease: "expo.out",
      scrollTrigger: { trigger: ".legacy__stats", start: "top 88%" },
    });

    /* Own Greater */
    gsap.fromTo(
      ".own__circle",
      { scale: 0.6, clipPath: "circle(20% at 50% 50%)" },
      {
        scale: 1,
        clipPath: "circle(50% at 50% 50%)",
        ease: "none",
        scrollTrigger: { trigger: ".own", start: "top 85%", end: "center 55%", scrub: true },
      }
    );
    gsap.from([".own__title", ".own__tag"], {
      y: 50,
      autoAlpha: 0,
      stagger: 0.12,
      duration: 1.4,
      ease: "expo.out",
      scrollTrigger: { trigger: ".own__title", start: "top 90%" },
    });

    /* Enquire */
    gsap.from("#leadForm", {
      y: 80,
      autoAlpha: 0,
      duration: 1.5,
      ease: "expo.out",
      scrollTrigger: { trigger: "#leadForm", start: "top 85%" },
    });

    /* Footer wordmark */
    gsap.from(".footer__big", {
      yPercent: 60,
      autoAlpha: 0,
      duration: 1.8,
      ease: "expo.out",
      scrollTrigger: { trigger: ".footer", start: "top 85%" },
    });

    /* Pointer niceties: cursor, tilt, spotlight, magnetic buttons */
    if (finePointer) {
      const cursor = $(".cursor")!;
      const dot = $(".cursor__dot");
      const ring = $(".cursor__ring");
      const dx = gsap.quickTo(dot, "x", { duration: 0.1 });
      const dy = gsap.quickTo(dot, "y", { duration: 0.1 });
      const rx = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3" });
      const ry = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3" });
      window.addEventListener(
        "pointermove",
        (e) => {
          cursor.classList.add("is-on");
          dx(e.clientX);
          dy(e.clientY);
          rx(e.clientX);
          ry(e.clientY);
        },
        { signal }
      );
      html.addEventListener("pointerleave", () => cursor.classList.remove("is-on"), { signal });

      // Delegated so elements rendered later (tab panels, popups) get the hover state too.
      const hoverSel = "a, button, [data-hover], .form__chips label";
      document.addEventListener(
        "pointerover",
        (e) => {
          const t = e.target as Element;
          if (t.closest(hoverSel)) cursor.classList.add("is-hover");
          if (t.closest("[data-cursor='view']")) cursor.classList.add("is-view");
        },
        { signal }
      );
      document.addEventListener(
        "pointerout",
        (e) => {
          const t = e.target as Element;
          const to = e.relatedTarget as Element | null;
          const from = t.closest(hoverSel);
          if (from && !from.contains(to)) cursor.classList.remove("is-hover");
          const view = t.closest("[data-cursor='view']");
          if (view && !view.contains(to)) cursor.classList.remove("is-view");
        },
        { signal }
      );

      $$("[data-tilt]").forEach((card) => {
        const rotX = gsap.quickTo(card, "rotationX", { duration: 0.8, ease: "power3" });
        const rotY = gsap.quickTo(card, "rotationY", { duration: 0.8, ease: "power3" });
        card.addEventListener(
          "pointermove",
          (e) => {
            const b = card.getBoundingClientRect();
            const px = (e.clientX - b.left) / b.width;
            const py = (e.clientY - b.top) / b.height;
            rotY((px - 0.5) * 8);
            rotX((0.5 - py) * 8);
            card.style.setProperty("--mx", `${px * 100}%`);
            card.style.setProperty("--my", `${py * 100}%`);
          },
          { signal }
        );
        card.addEventListener(
          "pointerleave",
          () => {
            rotX(0);
            rotY(0);
          },
          { signal }
        );
      });

      $$(".btn").forEach((btn) => {
        const mx = gsap.quickTo(btn, "x", { duration: 0.6, ease: "power3" });
        const my = gsap.quickTo(btn, "y", { duration: 0.6, ease: "power3" });
        btn.addEventListener(
          "pointermove",
          (e) => {
            const b = btn.getBoundingClientRect();
            mx((e.clientX - b.left - b.width / 2) * 0.25);
            my((e.clientY - b.top - b.height / 2) * 0.35);
          },
          { signal }
        );
        btn.addEventListener(
          "pointerleave",
          () => {
            mx(0);
            my(0);
          },
          { signal }
        );
      });
    }
  });

  if (document.readyState === "complete") ScrollTrigger.refresh();
  else window.addEventListener("load", () => ScrollTrigger.refresh(), { signal });
  document.fonts?.ready.then(() => !signal.aborted && ScrollTrigger.refresh());

  return () => {
    controller.abort();
    mm.revert();
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
    lenisRef.current = null;
    document.body.classList.remove("is-loading");
  };
}
