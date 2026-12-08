"use client";

import Aos from "aos";
import "aos/dist/aos.css";
import { useLayoutEffect } from "react";

/**
 * Hydration-safe AOS initializer.
 *
 * Must be rendered as the LAST element inside the page content (within the
 * page's own suspense boundary). Its layout effect can only fire when React
 * commits this part of the tree — which means every sibling before it has
 * already been hydrated. AOS therefore never mutates an element React is
 * still comparing against server HTML, and the hydration-mismatch class of
 * errors is eliminated structurally rather than by timing luck.
 */
export default function AosInit() {
  useLayoutEffect(() => {
    Aos.init({
      offset: 80,
      easing: "ease-out-cubic",
      once: true,
      duration: 800,
    });
    Aos.refresh();
  }, []);
  return null;
}
