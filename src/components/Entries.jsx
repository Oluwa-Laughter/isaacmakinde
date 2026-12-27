import Ext from "./Ext";
import { Icon } from "./Icons";

/** Jobs, schools and courses, each with its detail beside it. */
export default function Entries({ items }) {
  return (
    <ul className="entries">
      {items.map((item) => (
        <li key={item.company} data-reveal>
          <div className="entry-head">
            <h3>{item.link ? <Ext href={item.link}>{item.company}<Icon.Out aria-hidden="true" /></Ext> : item.company}</h3>
            <p>{item.role}</p>
            <p className="entry-meta">{item.time}{item.place && <><br />{item.place}</>}</p>
          </div>
          <div className="entry-body">
            <p>{item.summary}</p>
            {item.points.length > 0 && <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>}
            {item.builds && (
              <div className="built">
                <h4>Built in training</h4>
                <ul>{item.builds.map(([name, url]) => <li key={name}><Ext href={url}>{name}</Ext></li>)}</ul>
              </div>
            )}
            {item.tags && <p className="stack">{item.tags.join(", ")}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
