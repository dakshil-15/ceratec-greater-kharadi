"use client";

import { useEffect, useRef } from "react";
import { initSilk } from "@/lib/landing/silk";
import { prefersReducedMotion } from "@/lib/landing/motion";

export function SilkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => (ref.current ? initSilk(ref.current, prefersReducedMotion()) : undefined), []);
  return <canvas ref={ref} className="hero__silk" aria-hidden="true" />;
}
