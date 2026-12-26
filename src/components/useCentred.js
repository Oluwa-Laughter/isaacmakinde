import { useEffect, useState } from "react";

/** True while the element sits mid-screen. Only used on touch, where there is no hover. */
export default function useCentred(ref) {
  const [centred, setCentred] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;
    const io = new IntersectionObserver(([entry]) => setCentred(entry.isIntersecting), { rootMargin: "-42% 0px -42% 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
  return centred;
}
