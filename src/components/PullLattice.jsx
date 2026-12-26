import { byMonth, prUrl } from "../data/openSource";
import { useState } from "react";
import Ext from "./Ext";

/** One square per merged pull request, in the order they landed. */
export default function PullLattice() {
  const [pr, setPr] = useState(null);
  return (
    <div className="lattice" aria-hidden="true" onPointerLeave={() => setPr(null)}>
      <div className="lattice-months">
        {byMonth.map(({ month, label, items }) => (
          <div className="lattice-month" key={month}>
            <div className="lattice-cells">
              {items.map((item) => (
                <Ext key={item.repo + item.number} href={prUrl(item)} tabIndex={-1} className="lattice-cell"
                  onPointerEnter={() => setPr(item)} />
              ))}
            </div>
            <span>{label.split(" ")[0].slice(0, 3)}</span>
          </div>
        ))}
      </div>
      <p className="lattice-note">{pr ? <><b>{pr.repo}</b> {pr.title}</> : "Each square is one merged pull request. Point at one to read it."}</p>
    </div>
  );
}
