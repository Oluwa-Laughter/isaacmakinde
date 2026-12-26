import { useRef } from "react";
import useCentred from "./useCentred";

/** My photo, black and white until you hover, or until it is mid-screen on touch. */
export default function Portrait() {
  const frame = useRef(null);
  const colour = useCentred(frame);
  return (
    <div ref={frame} className={colour ? "portrait is-colour" : "portrait"}>
      <img
        src="/isaac.webp" srcSet="/isaac-560.webp 560w, /isaac.webp 960w" sizes="(max-width: 960px) 90vw, 38vw"
        alt="Isaac Makinde, smiling with his arms folded" width="960" height="1200" loading="lazy" decoding="async"
      />
    </div>
  );
}
