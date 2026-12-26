import { useEffect } from "react";

/**
 * Fades elements marked [data-reveal] in as they arrive.
 * The hidden state only exists under html.js, so without JavaScript
 * (or for a crawler) everything is simply visible.
 */
export default function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
