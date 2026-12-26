import { useState } from "react";

/** A screenshot in the site's black and white. Click it to see its real colours. */
export default function ColourShot({ project }) {
  const [colour, setColour] = useState(false);
  return (
    <button type="button" className={colour ? "gallery-shot mono is-colour" : "gallery-shot mono"}
      aria-pressed={colour} aria-label={`${project.name} in full colour`} onClick={() => setColour(!colour)}>
      <img src={project.image} alt="" width="640" height={project.height} loading="lazy" decoding="async" />
      <span className="shot-hint" aria-hidden="true">{colour ? "Black and white" : "See it in colour"}</span>
    </button>
  );
}
