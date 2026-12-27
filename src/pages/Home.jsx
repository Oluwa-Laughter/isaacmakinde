import CipherMark from "../components/CipherMark";
import ContactForm from "../components/ContactForm";
import Ext from "../components/Ext";
import { Icon, socialIcon } from "../components/Icons";
import ProjectIndex from "../components/ProjectIndex";
import ColourShot from "../components/ColourShot";
import Portrait from "../components/Portrait";
import PullLattice from "../components/PullLattice";
import { highlights, prUrl, pulls, repoCount } from "../data/openSource";
import { capabilities, education, experience, person, skills, socials } from "../data/profile";
import { frontend, projects } from "../data/projects";

/** The few shown on the home page. The rest are on /work. */
const featured = ["stealthbridge", "prigenfi", "zerynex", "kudex"].map((slug) => projects.find((p) => p.slug === slug));

function Hero() {
  return (
    <section className="hero shell">
      <div className="hero-content">
        <h1>
          <span className="hero-name"><b>Isaac Makinde ·</b> <b>Software Engineer ·</b> <b>Lagos and worldwide</b></span>
          <span className="line"><span>From interface</span></span>
          <span className="line"><em>to protocol.</em></span>
        </h1>
        <p className="hero-lede">
          I started in frontend engineering and followed the systems behind the interface to backends, smart contracts, privacy tools and AI agent tools. I build with clear boundaries, and still care about how the whole thing feels to use.
        </p>
        <div className="hero-buttons">
          <a className="button button-primary" href="#systems">Explore selected work <Icon.Right aria-hidden="true" /></a>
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
          <p>Selected systems I designed or built. Each one has a page that says what works, what does not yet, and which network it runs on.</p>
        </header>
        <ProjectIndex items={featured} />
        <p className="see-all" data-reveal><a className="button button-primary" href="/work">See all projects <Icon.Right aria-hidden="true" /></a></p>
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
      <div className="about shell">
        <div className="about-photo" data-reveal><Portrait /></div>
        <div className="about-story" data-reveal>
          <h2>About <em>me.</em></h2>
          <p className="about-lead">I&apos;m Isaac, though most people call me Laughter. I&apos;m a software engineer who builds the whole product, from the screen you touch to the contract underneath.</p>
          <p>
            I started with <a href="#interfaces">frontend</a>, and I still care about how a product feels to use. But I like to know how things work underneath, so I kept going: into backends, then smart contracts, then the protocols they run on.
          </p>
          <p>
            Today I build across all of it. I write contracts in Solidity and Soroban, and I spend a lot of my time on privacy, like <a href="/work/stealthbridge">StealthBridge</a> for private payments and <a href="/work/zerynex">Zerynex</a> for Zcash transactions.
          </p>
          <p>
            I also work with AI agents, and build workflows and automations around them. In <a href="/work/prigenfi">PrigenFi</a>, an agent can suggest a move, but only you can approve it. That is how I think agents should work.
          </p>
          <p>
            I studied Mathematics, which is where my interest in cryptography began. I&apos;m still figuring out zero-knowledge proofs and fully homomorphic encryption, and I learn best by building with them.
          </p>
        </div>
      </div>
      <div className="shell">
        <h3 className="small-heading can-heading" data-reveal>What I can do</h3>
        <ul className="can">
          {capabilities.map(({ title, text, proof: [label, href] }) => (
            <li key={title} data-reveal>
              <h4>{title}</h4>
              <p>{text}</p>
              <a href={href}>{label}<Icon.Right aria-hidden="true" /></a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section shell">
      <h2 className="small-heading" data-reveal>The tools I use</h2>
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

function Entries({ items }) {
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

function Experience() {
  return (
    <section id="experience" className="section shell after-list">
      <header className="heading" data-reveal>
        <h2>Experience</h2>
        <p>Where I have worked, and what I was responsible for.</p>
      </header>
      <Entries items={experience} />
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section shell after-list">
      <header className="heading" data-reveal>
        <h2>Education<br /><em>and training.</em></h2>
      </header>
      <Entries items={education} />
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
  return <><Hero /><About /><Systems /><Interfaces /><OpenSource /><Skills /><Experience /><Education /><Contact /></>;
}
