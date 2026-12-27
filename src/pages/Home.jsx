import CipherMark from "../components/CipherMark";
import ContactForm from "../components/ContactForm";
import Ext from "../components/Ext";
import { Icon, socialIcon } from "../components/Icons";
import ProjectIndex from "../components/ProjectIndex";
import Gallery from "../components/Gallery";
import Portrait from "../components/Portrait";
import PullLattice from "../components/PullLattice";
import { pulls, repoCount } from "../data/openSource";
import { education, experience, person, socials } from "../data/profile";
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

function About() {
  return (
    <section id="about" className="tint">
      <div className="about about-brief shell">
        <div className="about-photo" data-reveal><Portrait /></div>
        <div className="about-story" data-reveal>
          <h2>About <em>me.</em></h2>
          <p className="about-lead">I&apos;m Isaac, though most people call me Laughter. I&apos;m a software engineer who builds the whole product, from the screen you touch to the contract underneath.</p>
          <p>
            I started with frontend and kept going: into backends, then smart contracts, then the protocols they run on. These days I also build privacy tools, and AI agents that have to ask first.
          </p>
          <a className="text-link" href="/about">More about me <Icon.Right aria-hidden="true" /></a>
        </div>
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
      <Gallery items={frontend.slice(0, 2)} />
      <p className="see-all" data-reveal><a className="button button-outline" href="/work#interfaces">See all frontend work <Icon.Right aria-hidden="true" /></a></p>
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
      <div data-reveal><PullLattice /></div>
      <p className="see-all" data-reveal><a className="button button-outline" href="/open-source">See the pull requests <Icon.Right aria-hidden="true" /></a></p>
    </section>
  );
}

/** Jobs and degree at a glance. The detail is on /experience. */
function Experience() {
  return (
    <section id="experience" className="section shell after-list">
      <h2 className="small-heading" data-reveal>Experience</h2>
      <ul className="brief">
        {[...experience, education[0]].map((item) => (
          <li key={item.company} data-reveal><b>{item.company}</b><span>{item.role}</span><span>{item.time}</span></li>
        ))}
      </ul>
      <p className="see-all" data-reveal><a className="button button-outline" href="/experience">Experience and training <Icon.Right aria-hidden="true" /></a></p>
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
  return <><Hero /><About /><Systems /><Interfaces /><OpenSource /><Experience /><Contact /></>;
}
