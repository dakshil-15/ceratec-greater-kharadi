"use client";

import { useCallback, useState } from "react";
import { Lightbox } from "./Lightbox";

/** Phone-only tap target laid over an image that opens it full screen. */
export function MapZoom({ src, alt, label }: { src: string; alt: string; label: string }) {
  const [open, setOpen] = useState(false);
  const [viewed, setViewed] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        type="button"
        className="map-zoom"
        aria-label={`Open ${label.toLowerCase()} full screen`}
        onClick={() => {
          setOpen(true);
          setViewed(true);
        }}
      >
        <span>Tap to zoom</span>
      </button>
      {viewed && <Lightbox open={open} onClose={close} src={src} alt={alt} label={label} />}
    </>
  );
}
