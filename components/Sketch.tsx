import type { Sketch as SketchName } from "@/lib/work";

// Small drawings of each story, in the same ink as the margin notes: in its
// entry on the Work page, and following the pointer along its row on the
// home page. They decorate words that already say it, so they are hidden
// from screen readers.
export function Sketch({ name }: { name: SketchName }) {
  return (
    <svg className="sketch" viewBox="0 0 200 64" aria-hidden="true" data-ink>
      {name === "chain" ? <Chain /> : name === "tree" ? <Tree /> : <Vault />}
    </svg>
  );
}

// A lock, the log it writes to, and the clock that ends access.
function Vault() {
  return (
    <g className="ink">
      <path className="i" d="M16 30 V22 a12 12 0 0 1 24 0 V30" />
      <rect className="i" x="10" y="30" width="36" height="26" rx="2" />
      <circle className="i f" cx="28" cy="40" r="3" />
      <path className="i" d="M28 43 V49" />
      <path className="i" d="M46 43 H66" />
      <rect className="i" x="70" y="14" width="78" height="42" rx="2" />
      <path className="i" d="M80 26 H138 M80 35 H128 M80 44 H134" />
      <path className="i" d="M148 35 H160" />
      <circle className="i" cx="176" cy="35" r="14" />
      <path className="i" d="M176 35 V26 M176 35 L183 39" />
    </g>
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
