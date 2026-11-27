import type { Sketch as SketchName } from "@/lib/work";

// Small drawings in the margin beside a timeline entry, in the same ink as the
// margin notes. They decorate a note that already says it in words, so they
// are hidden from screen readers.
export function Sketch({ name }: { name: SketchName }) {
  return (
    <svg className="sketch" viewBox="0 0 200 64" aria-hidden="true" data-ink>
      {name === "chain" ? <Chain /> : <Tree />}
    </svg>
  );
}

function Chain() {
  return (
    <g className="ink">
      {[4, 50, 96].map((x) => (
        <rect key={x} className="i" x={x} y="26" width="30" height="22" rx="2" />
      ))}
      <path className="i" d="M34 37 H48 M80 37 H94 M126 37 H140" />
      <circle className="i" cx="164" cy="37" r="14" />
      <path className="i" d="M157 37 l5 5 l9 -10" />
      <path className="i dash" d="M164 23 V8" />
    </g>
  );
}

function Tree() {
  const leaves = [8, 30, 52, 74, 96, 118, 140, 162, 184];
  return (
    <g className="ink">
      {leaves.map((x, i) => {
        const parent = 30 + Math.floor(i / 3) * 66;
        return <path key={x} className="i" d={`M${x} 56 L${parent} 34`} />;
      })}
      {[30, 96, 162].map((x) => (
        <path key={x} className="i" d={`M${x} 34 L96 10`} />
      ))}
      <circle className="i f" cx="96" cy="10" r="5" />
      {[30, 96, 162].map((x) => (
        <circle key={x} className="i f" cx={x} cy="34" r="4" />
      ))}
    </g>
  );
}
