import Gallery from "../components/Gallery";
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
      <section id="interfaces" className="section shell ruled">
        <header className="heading" data-reveal>
          <h2>Interfaces<br /><em>people use.</em></h2>
          <p>Frontend projects. Responsive, accessible, and quick to answer.</p>
        </header>
        <Gallery items={frontend} />
      </section>
    </>
  );
}
