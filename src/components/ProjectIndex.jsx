import { useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Icon } from "./Icons";
import { morph } from "./morph";

/** A list of case studies with a preview that follows whichever one you are on. */
export default function ProjectIndex({ items }) {
  const [active, setActive] = useState(items[0].slug);
  const preview = useRef(null);
  const shown = items.find((p) => p.slug === active);

  return (
    <div className="index">
      <ul className="index-list">
        {items.map((project) => (
          <li key={project.slug} data-reveal>
            <a href={`/work/${project.slug}`} className={project.slug === active ? "index-row is-active" : "index-row"}
              onPointerEnter={() => setActive(project.slug)} onFocus={() => setActive(project.slug)}
              onClick={(event) => {
                const thumb = event.currentTarget.querySelector("img");
                morph(thumb.offsetParent ? thumb : preview.current);
              }}>
              <img className="index-thumb mono-img" src={project.image.small} alt="" width="720" height="450" loading="lazy" decoding="async" />
              <span className="index-name">{project.name}<Icon.Right aria-hidden="true" /></span>
              <span className="index-line">{project.line}</span>
              <span className="index-meta">{project.field}<i aria-hidden="true" />{project.status}</span>
            </a>
          </li>
        ))}
      </ul>
      <a className="index-preview mono" href={`/work/${shown.slug}`} ref={preview} tabIndex={-1} aria-hidden="true" onClick={() => morph(preview.current)}>
        <AnimatePresence initial={false}>
          <m.img key={shown.slug} src={shown.image.src} alt="" width="1360" height="850" loading="lazy" decoding="async"
            initial={{ opacity: 0, clipPath: "inset(100% 0% 0% 0%)", scale: 1.06 }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], opacity: { duration: 0.3 } }} />
        </AnimatePresence>
      </a>
    </div>
  );
}
