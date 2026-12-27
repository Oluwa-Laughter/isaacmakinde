import ColourShot from "./ColourShot";
import Ext from "./Ext";
import { Icon } from "./Icons";

/** Frontend projects, with a picture and links to the live site and the source. */
export default function Gallery({ items }) {
  return (
    <div className="gallery">
      {items.map((project) => (
        <article key={project.name} className="gallery-item" data-reveal>
          <ColourShot project={project} />
          <div className="gallery-title">
            <h3>{project.name}</h3>
            <div className="links">
              <Ext href={project.live} aria-label={`${project.name}, live site`}>Live <Icon.Out aria-hidden="true" /></Ext>
              <Ext href={project.source} aria-label={`${project.name}, source code`}>Source <Icon.GitHub aria-hidden="true" /></Ext>
            </div>
          </div>
          <p>{project.line}</p>
          <p className="stack">{project.stack.join(", ")}</p>
        </article>
      ))}
    </div>
  );
}
