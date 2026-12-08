"use client";

import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Animation = () => {
  useEffect(() => {
    // Hydration safety: AOS mutates classNames on every [data-aos] element.
    // If init fires while React is still hydrating streamed content, the DOM
    // no longer matches the server HTML and React reports hydration errors.
    // Deferring init until after the load event (plus a paint) guarantees
    // hydration has completed before the first mutation. The matching CSS
    // rule in globals pre-hides [data-aos] elements so nothing flashes
    // visible in the meantime.
    let cancelled = false;
    const init = () => {
      if (cancelled) return;
      requestAnimationFrame(() => {
        if (cancelled) return;
        Aos.init({
          offset: 80,
          easing: "ease-out-cubic",
          once: true,
          duration: 800,
        });
        Aos.refresh();
      });
    };
    if (document.readyState === "complete") init();
    else window.addEventListener("load", init, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", init);
    };
  }, []);
  return null;
};

export default Animation;
