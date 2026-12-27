import Entries from "../components/Entries";
import { Icon } from "../components/Icons";
import { education, experience } from "../data/profile";

export default function Experience() {
  return (
    <>
      <header className="page-head shell">
        <h1>Experience</h1>
        <p>Where I have worked, what I was responsible for, and how I learned.</p>
      </header>
      <section id="work-history" className="shell" aria-label="Work experience"><Entries items={experience} /></section>
      <section id="education" className="section shell">
        <h2 className="small-heading" data-reveal>Education and training</h2>
        <Entries items={education} />
      </section>
      <p className="shell page-next"><a className="button button-primary" href="/resume">Résumé <Icon.Right aria-hidden="true" /></a></p>
    </>
  );
}
