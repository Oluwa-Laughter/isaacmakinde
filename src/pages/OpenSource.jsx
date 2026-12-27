import Ext from "../components/Ext";
import { Icon } from "../components/Icons";
import PullLattice from "../components/PullLattice";
import { byMonth, highlights, prUrl, pulls, repoCount } from "../data/openSource";

export default function OpenSource() {
  return (
    <>
      <header className="page-head shell">
        <h1>Open source</h1>
        <p>{pulls.length} pull requests merged across {repoCount} repositories I do not own. Much of it is Soroban work through the Stellar Wave programme. The rest includes Ethereum clients such as Besu and Erigon.</p>
      </header>
      <div className="shell"><PullLattice /></div>
      <section className="section shell">
        <h2 className="small-heading">Ones worth reading</h2>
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
      </section>
      <div className="shell months">
        {[...byMonth].reverse().map(({ month, label, items }) => (
          <section key={month}>
            <h2>{label}<span>{items.length}</span></h2>
            <ul>
              {[...items].reverse().map((pr) => (
                <li key={pr.repo + pr.number}><Ext href={prUrl(pr)}><span>{pr.repo}</span>{pr.title}</Ext></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
