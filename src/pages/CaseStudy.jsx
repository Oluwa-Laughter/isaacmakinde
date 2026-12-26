import Ext from "../components/Ext";
import { Icon } from "../components/Icons";
import { projects } from "../data/projects";

const linkNames = { live: "Live app", source: "Source", demo: "Demo video", npm: "npm", pypi: "PyPI", explorer: "Contract" };

function Part({ title, children }) {
  return (
    <section className="case-part" data-reveal>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function CaseStudy({ project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article>
      <header className="case-head shell">
        <nav aria-label="Breadcrumb"><a href="/work">Work</a><span aria-hidden="true">/</span><span aria-current="page">{project.name}</span></nav>
        <h1>{project.name}</h1>
        <p className="case-line">{project.line}</p>
        <div className="links">
          {Object.entries(project.links).map(([kind, href]) => (
            <Ext key={kind} href={href}>{linkNames[kind]} {kind === "source" ? <Icon.GitHub aria-hidden="true" /> : <Icon.Out aria-hidden="true" />}</Ext>
          ))}
        </div>
      </header>
      <div className="shell"><img className="case-image" src={project.image.src} alt={project.image.alt} width="1360" height="850" /></div>
      <dl className="case-facts shell">
        <div><dt>My part</dt><dd>{project.role}</dd></div>
        <div><dt>Status</dt><dd>{project.status}</dd></div>
        <div><dt>Runs on</dt><dd>{project.network}</dd></div>
        <div><dt>Built with</dt><dd>{project.stack.join(", ")}</dd></div>
      </dl>

      <div className="shell case-body">
        <Part title="The problem">{project.problem.map((text) => <p key={text}>{text}</p>)}</Part>
        <Part title="What I built"><p>{project.built}</p></Part>
        <Part title="How it fits together">
          <ol className="flow">
            {project.parts.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
          </ol>
        </Part>
        {project.figure && (
          <figure className="case-figure" data-reveal>
            <img src={project.figure.src} alt={project.figure.alt} width="1360" height="850" loading="lazy" decoding="async" />
            <figcaption>{project.figureNote}</figcaption>
          </figure>
        )}
        <Part title="Decisions">
          {project.decisions.map(([name, text]) => <div className="decision" key={name}><h3>{name}</h3><p>{text}</p></div>)}
        </Part>
        <Part title="Where it stands">
          <div className="standing">
            <div><h3>Working</h3><ul>{project.works.map((item) => <li key={item}><Icon.Check aria-hidden="true" />{item}</li>)}</ul></div>
            <div className="is-open"><h3>Not yet</h3><ul>{project.notYet.map((item) => <li key={item}><Icon.Minus aria-hidden="true" />{item}</li>)}</ul></div>
          </div>
        </Part>
      </div>

      <a className="next" href={`/work/${next.slug}`}>
        <span className="shell"><span className="next-name">{next.name}<Icon.Right aria-hidden="true" /></span><span>{next.line}</span></span>
      </a>
    </article>
  );
}
