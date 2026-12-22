"use client";

import { useEffect } from "react";
import { initMotion } from "@/lib/landing/motion";
import { useLanding } from "./LandingProvider";

/** Starts the scroll choreography. Render it last so every section exists when it runs. */
export function LandingMotion() {
  const { lenisRef } = useLanding();
  useEffect(() => initMotion({ lenisRef }), [lenisRef]);
  return null;
}
