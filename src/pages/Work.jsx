import Ext from "../components/Ext";
import { Icon } from "../components/Icons";
import { morph } from "../components/morph";
import { frontend, projects } from "../data/projects";

export default function Work() {
  return (
    <>
      <header className="page-head shell">
        <h1>Work</h1>
        <p>Contracts, privacy tools, agents and interfaces. Everything here links to its source.</p>
      </header>
      <section className="shell work-grid" aria-label="Case studies">
        {projects.map((project) => (
          <article key={project.slug} data-reveal>
            <a href={`/work/${project.slug}`} onClick={(event) => morph(event.currentTarget.querySelector(".work-shot"))}>
              <span className="work-shot mono"><img src={project.image.small} srcSet={`${project.image.small} 720w, ${project.image.src} 1360w`} sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw" alt={project.image.alt} width="720" height="450" loading="lazy" decoding="async" /></span>
              <h2>{project.name}</h2>
              <p>{project.line}</p>
              <p className="stack">{project.status}</p>
            </a>
          </article>
        ))}
      </section>
      <section className="section shell ruled">
        <h2 className="small-heading">Frontend projects</h2>
        <ul className="merged">
          {frontend.map((project) => (
            <li key={project.name}>
              <Ext href={project.live}>
                <span className="merged-name">{project.name}</span>
                <span className="merged-note">{project.line}</span>
                <span className="merged-ref">Live<Icon.Out aria-hidden="true" /></span>
              </Ext>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
