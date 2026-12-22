"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

export function ThankYouTracker({ intent }: { intent: string }) {
  useEffect(() => track("thank_you_view", { intent }), [intent]);
  return null;
}
