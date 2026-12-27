import { Icon } from "../components/Icons";
import Portrait from "../components/Portrait";
import { capabilities, skills } from "../data/profile";

export default function About() {
  return (
    <>
      <section className="tint about-page">
        <div className="about shell">
          <div className="about-photo"><Portrait /></div>
          <div className="about-story">
            <h1>About <em>me.</em></h1>
            <p className="about-lead">I&apos;m Isaac, though most people call me Laughter. I&apos;m a software engineer who builds the whole product, from the screen you touch to the contract underneath.</p>
            <p>
              I started with <a href="/work#interfaces">frontend</a>, and I still care about how a product feels to use. But I like to know how things work underneath, so I kept going: into backends, then smart contracts, then the protocols they run on.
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
      </section>

      <section id="what-i-do" className="section shell">
        <h2 className="small-heading" data-reveal>What I can do</h2>
        <ul className="can">
          {capabilities.map(({ title, text, proof: [label, href] }) => (
            <li key={title} data-reveal>
              <h3>{title}</h3>
              <p>{text}</p>
              <a href={href}>{label}<Icon.Right aria-hidden="true" /></a>
            </li>
          ))}
        </ul>
      </section>

      <section id="skills" className="section shell after-list">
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

      <p className="shell page-next"><a className="button button-primary" href="/experience">Experience and education <Icon.Right aria-hidden="true" /></a></p>
    </>
  );
}
