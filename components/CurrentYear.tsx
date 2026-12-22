"use client";

import { useIsClient } from "@/lib/useIsClient";

/** The visitor's current year, so prerendered pages never show a stale copyright. */
export function CurrentYear() {
  const isClient = useIsClient();
  return <span>{isClient ? new Date().getFullYear() : null}</span>;
}
