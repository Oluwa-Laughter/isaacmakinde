import CipherMark from "../components/CipherMark";
import ContactForm from "../components/ContactForm";
import Ext from "../components/Ext";
import { Icon, socialIcon } from "../components/Icons";
import ProjectIndex from "../components/ProjectIndex";
import PullLattice from "../components/PullLattice";
import { highlights, prUrl, pulls, repoCount } from "../data/openSource";
import { education, experience, person, skills, socials } from "../data/profile";
import { frontend, projects } from "../data/projects";

const [lead, ...rest] = projects;

function Hero() {
  return (
    <section className="hero shell">
      <div className="hero-content">
        <h1>
          <span className="hero-name">Isaac Makinde, software engineer</span>
          <span className="line"><span>From interface</span></span>
          <span className="line"><em>to protocol.</em></span>
        </h1>
        <p className="hero-lede">
          I started in frontend and followed the problems down: smart contracts, privacy tools, and AI agents that have to ask first.
          I still care how it feels to use.
        </p>
        <div className="hero-buttons">
          <a className="button button-primary" href="#systems">See the work <Icon.Right aria-hidden="true" /></a>
          <a className="button button-outline" href="/resume">Résumé <Icon.Right aria-hidden="true" /></a>
        </div>
        <ul className="hero-social">
          {socials.map(({ name, url }) => {
            const Mark = socialIcon[name];
            return <li key={name}><Ext href={url}><Mark aria-hidden="true" />{name}</Ext></li>;
          })}
        </ul>
      </div>
      <CipherMark />
    </section>
  );
}

function Systems() {
  return (
    <section id="systems" className="panel">
      <div className="shell">
        <header className="heading" data-reveal>
          <h2>Blockchain, privacy<br /><em>and agents.</em></h2>
          <p>Nine systems I designed or built. Each one has a page that says what works, what does not yet, and which network it runs on.</p>
        </header>
        <article className="lead" data-reveal>
          <a className="lead-image" href={`/work/${lead.slug}`} aria-label={`${lead.name} case study`}>
            <img src={lead.image.src} alt={lead.image.alt} width="1360" height="850" loading="lazy" decoding="async" />
          </a>
          <div className="lead-copy">
            <div>
              <h3><a href={`/work/${lead.slug}`}>{lead.name}</a></h3>
              <p className="lead-status">{lead.status}</p>
            </div>
            <div>
              <p>{lead.summary}</p>
              <div className="links">
                <a href={`/work/${lead.slug}`}>Case study <Icon.Right aria-hidden="true" /></a>
                <Ext href={lead.links.live}>Live app <Icon.Out aria-hidden="true" /></Ext>
                <Ext href={lead.links.source}>Source <Icon.GitHub aria-hidden="true" /></Ext>
              </div>
            </div>
          </div>
        </article>
        <ProjectIndex items={rest} />
      </div>
    </section>
  );
}

function Interfaces() {
  return (
    <section id="interfaces" className="section shell">
      <header className="heading" data-reveal>
        <h2>Interfaces<br /><em>people use.</em></h2>
        <p>The craft I came from. Responsive, accessible, and quick to answer.</p>
      </header>
      <div className="gallery">
        {frontend.map((project) => (
          <article key={project.name} className="gallery-item" data-reveal>
            <Ext href={project.live} className="gallery-shot" aria-label={`${project.name}, live site`}>
              <img src={project.image} alt={`${project.name} interface`} width="640" height={project.height} loading="lazy" decoding="async" />
            </Ext>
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
    </section>
  );
}

function OpenSource() {
  return (
    <section id="open-source" className="section shell ruled">
      <header className="heading" data-reveal>
        <h2>Merged into other<br /><em>people&apos;s code.</em></h2>
        <p>{pulls.length} pull requests merged across {repoCount} repositories, from Ethereum clients to Soroban contracts.</p>
      </header>
      <div className="oss" data-reveal>
        <PullLattice />
      </div>
      <ul className="merged">
        {highlights.map((pr) => (
          <li key={pr.repo + pr.number} data-reveal>
            <Ext href={prUrl(pr)}>
              <span className="merged-name">{pr.name}</span>
              <span className="merged-note">{pr.note}</span>
              <span className="merged-ref">#{pr.number}<Icon.Out aria-hidden="true" /></span>
            </Ext>
          </li>
        ))}
      </ul>
      <a className="text-link" href="/open-source">All {pulls.length} pull requests <Icon.Right aria-hidden="true" /></a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="tint">
      <div className="shell about">
        <h2 data-reveal>Curiosity<br />meets <em>craft.</em></h2>
        <div className="about-copy" data-reveal>
          <p>I studied Mathematics at the University of Lagos. My final-year project was the Hill cipher, which hides a message by multiplying it with a matrix. The mark at the top of this page runs one.</p>
          <p>That is still how I work. Name the thing, find what must always be true, then build so it stays true. In frontend it means states that cannot contradict each other. In contracts it means money that cannot go missing.</p>
          <p>Lately I build with AI agents, and I hold one rule: intelligence is not authority. An agent can research and suggest. A person, or a contract with hard limits, decides.</p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section shell">
      <h2 className="small-heading" data-reveal>What I work with</h2>
      <dl className="skills">
        {skills.map((group) => (
          <div key={group.title} className={group.exploring ? "skill-row is-exploring" : "skill-row"} data-reveal>
            <dt>{group.title}<span>{group.lead}</span></dt>
            <dd>{group.items.map((item) => <span key={item}>{item}</span>)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Path() {
  return (
    <section id="experience" className="section shell after-list">
      <h2 className="small-heading" data-reveal>Where I&apos;ve worked and learned</h2>
      <ul className="path">
        {experience.map((job) => (
          <li key={job.company} data-reveal>
            <span className="path-time">{job.time}</span>
            <div><h3>{job.company}</h3><p className="path-role">{job.role}</p></div>
            <div><p>{job.summary}</p><p className="stack">{job.tags.join(", ")}</p></div>
          </li>
        ))}
        {education.map((item) => (
          <li key={item.title} data-reveal>
            <span className="path-time">{item.time}</span>
            <div><h3>{item.title}</h3><p className="path-role">{item.place}</p></div>
            <div><p>{item.note}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="tint contact">
      <div className="shell">
        <h2 data-reveal>Let&apos;s build<br /><em>something great.</em></h2>
        <div className="contact-layout">
          <div data-reveal>
            <p>Hiring, planning a project, or stuck on something in frontend, contracts or agents? Write to me. I reply within a day.</p>
            <a className="text-link" href={`mailto:${person.email}`}><Icon.Mail aria-hidden="true" />{person.email}</a>
          </div>
          <div data-reveal><ContactForm /></div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return <><Hero /><Systems /><Interfaces /><OpenSource /><About /><Skills /><Path /><Contact /></>;
}
