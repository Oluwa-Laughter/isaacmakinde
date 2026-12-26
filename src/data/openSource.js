import pulls from "./contributions.json";

export { pulls };
export const prUrl = (pr) => `https://github.com/${pr.repo}/pull/${pr.number}`;
export const repoCount = new Set(pulls.map((p) => p.repo)).size;

const find = (repo, number) => pulls.find((p) => p.repo === repo && p.number === number);

/** A few worth reading first, with what they changed in plain words. */
export const highlights = [
  [find("besu-eth/besu", 11873), "Besu", "MLOAD and MSTORE now move words straight between the stack and memory in this Ethereum client's newer EVM, with no temporary copies."],
  [find("erigontech/erigon", 26118), "Erigon", "One command rebuilds the client's segment indexes and renews their salts, and it refuses to run before the first sync is complete."],
  [find("Ay-obami/soro-mutants", 202), "soro-mutants", "New mutation operators, such as swapping an allowance's owner and spender, to show whether a Soroban test suite would notice."],
  [find("Orbit-xyz/Orbit", 154), "Orbit", "Soulbound badges, cross-asset swaps and dispute escrow for a Soroban contract."],
  [find("Zyronix-protocol/Zyronix", 88), "Zyronix", "A recovery drill for a contract run by a 2-of-3 account: losing a signer, replacing one, and the cases you cannot recover from."],
  [find("ZK-VOTE/ZK-VOTE", 845), "ZK-VOTE", "Notes on where the protocol's guarantees stop, and a guard against malformed registry indexes."],
].map(([pr, name, note]) => ({ ...pr, name, note }));

export const byMonth = Object.entries(
  pulls.reduce((all, pr) => ({ ...all, [pr.merged.slice(0, 7)]: [...(all[pr.merged.slice(0, 7)] || []), pr] }), {})
).map(([month, items]) => ({
  month,
  label: new Date(month + "-01T00:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }),
  items,
}));
