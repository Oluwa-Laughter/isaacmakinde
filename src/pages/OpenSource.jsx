import Ext from "../components/Ext";
import PullLattice from "../components/PullLattice";
import { byMonth, prUrl, pulls, repoCount } from "../data/openSource";

export default function OpenSource() {
  return (
    <>
      <header className="page-head shell">
        <h1>Open source</h1>
        <p>{pulls.length} pull requests merged across {repoCount} repositories I do not own. Much of it is Soroban work through the Stellar Wave programme. The rest includes Ethereum clients such as Besu and Erigon.</p>
      </header>
      <div className="shell"><PullLattice /></div>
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
