/** Rows of numbers or letters in square brackets. Decorative: label the parent. */
export default function Matrix({ rows }) {
  return (
    <span className="matrix" style={{ gridTemplateColumns: `repeat(${rows[0].length}, auto)` }}>
      {rows.flat().map((cell, i) => <span key={i}>{cell}</span>)}
    </span>
  );
}
