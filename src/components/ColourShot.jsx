import { useEffect, useRef, useState } from "react";
import Ext from "./Ext";

/**
 * A black and white screenshot that turns to colour on hover or focus.
 * Touch screens have no hover, so there it turns as it reaches mid-screen.
 */
export default function ColourShot({ project }) {
  const link = useRef(null);
  const [colour, setColour] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;
    const io = new IntersectionObserver(([entry]) => setColour(entry.isIntersecting), { rootMargin: "-42% 0px -42% 0px" });
    io.observe(link.current);
    return () => io.disconnect();
  }, []);
  return (
    <span ref={link} className="shot-frame">
      <Ext href={project.live} className={colour ? "gallery-shot mono is-colour" : "gallery-shot mono"} aria-label={`${project.name}, live site`}>
        <img src={project.image} alt={`${project.name} interface`} width="640" height={project.height} loading="lazy" decoding="async" />
      </Ext>
    </span>
  );
}
