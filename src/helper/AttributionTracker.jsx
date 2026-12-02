"use client";

import { useEffect } from "react";
import { captureAttribution, initCallClickTracking, initPageviewTracking } from "@/lib/attribution";

// Mounted once in the root layout: persists ad attribution from the
// landing URL and wires the global tel: click tracker.
export default function AttributionTracker() {
  useEffect(() => {
    captureAttribution();
    initCallClickTracking();
    initPageviewTracking();
  }, []);
  return null;
}
