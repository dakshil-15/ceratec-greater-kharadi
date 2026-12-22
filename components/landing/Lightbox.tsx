"use client";

import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { useIsClient } from "@/lib/useIsClient";
import { useLanding } from "./LandingProvider";

type Props = { open: boolean; onClose: () => void; src: string; alt: string; label: string };

/** Full-screen image viewer with tap to zoom. Mount it only once it has been opened. */
export function Lightbox({ open, onClose, src, alt, label }: Props) {
  const { lockScroll } = useLanding();
  const [zoomed, setZoomed] = useState(false);
  // Portalled to <body> so no transformed ancestor can break its fixed positioning.
  const isClient = useIsClient();

  const lastFocus = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const zoomPoint = useRef({ x: 0.5, y: 0.5 });

  const close = () => {
    setZoomed(false);
    onClose();
  };

  useEffect(() => {
    if (!open || !isClient) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setZoomed(false);
      onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
      lastFocus.current?.focus({ preventScroll: true });
    };
  }, [open, isClient, lockScroll, onClose]);

  const onImageClick = (e: MouseEvent<HTMLImageElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    zoomPoint.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    setZoomed((z) => !z);
  };

  // Centre the zoomed image on the point that was tapped.
  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    const img = imgRef.current;
    if (!zoomed || !scroller || !img) return;
    const z = img.getBoundingClientRect();
    scroller.scrollLeft = z.width * zoomPoint.current.x - scroller.clientWidth / 2;
    scroller.scrollTop = z.height * zoomPoint.current.y - scroller.clientHeight / 2;
  }, [zoomed]);

  if (!isClient) return null;

  return createPortal(
    <div
      className={`lightbox${open ? " is-open" : ""}${zoomed ? " is-zoomed" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      aria-hidden={!open}
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget || e.target === scrollerRef.current) close();
      }}
    >
      <button type="button" className="pop-close" aria-label="Close full screen view" ref={closeRef} onClick={close}>
        <i></i>
        <i></i>
      </button>
      <div className="lightbox__scroller" ref={scrollerRef}>
        <img ref={imgRef} src={src} alt={alt} onClick={onImageClick} />
      </div>
      <p className="lightbox__hint">Tap the image to zoom</p>
    </div>,
    document.body
  );
}
