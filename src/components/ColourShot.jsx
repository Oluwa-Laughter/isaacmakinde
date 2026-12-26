import { useRef } from "react";
import Ext from "./Ext";
import useCentred from "./useCentred";

/**
 * A black and white screenshot that turns to colour on hover or focus.
 * Touch screens have no hover, so there it turns as it reaches mid-screen.
 */
export default function ColourShot({ project }) {
  const link = useRef(null);
  const colour = useCentred(link);
  return (
    <span ref={link} className="shot-frame">
      <Ext href={project.live} className={colour ? "gallery-shot mono is-colour" : "gallery-shot mono"} aria-label={`${project.name}, live site`}>
        <img src={project.image} alt={`${project.name} interface`} width="640" height={project.height} loading="lazy" decoding="async" />
      </Ext>
    </span>
  );
}
