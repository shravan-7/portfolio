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

// Off the clock on About, one thing each in the order of the list: a wave at
// Mulki, a knight, a hand of cards, a bat and ball, and a road to somewhere.
export function OffClockSketch() {
  return (
    <svg className="sketch sketch-strip" viewBox="0 0 320 64" aria-hidden="true" data-ink>
      <g className="ink">
        <path className="i" d="M4 50 C12 50 16 36 24 28 C32 20 46 20 50 30 C53 38 46 44 40 40 C36 37 38 32 42 32" />
        <path className="i" d="M4 57 q8 -5 16 0 t16 0 t16 0 t10 0" />

        <path className="i" d="M84 50 C85 42 91 38 94 34 L87 34 C83 33 82 28 86 25 L95 17 L97 10 L101 15 C110 18 113 31 108 50" />
        <rect className="i" x="81" y="50" width="30" height="6" rx="1" />
        <circle className="i" cx="95" cy="23" r="0.75" />

        <g transform="rotate(-12 152 33)">
          <rect className="i f" x="140" y="16" width="24" height="34" rx="2" />
        </g>
        <g transform="rotate(10 164 33)">
          <rect className="i f" x="152" y="16" width="24" height="34" rx="2" />
          <path className="i" d="M164 26 L169 33 L164 40 L159 33 Z" />
        </g>

        <g transform="translate(214 20) rotate(-28)">
          <path className="i" d="M0 -12 V2" />
          <rect className="i" x="-6" y="2" width="12" height="32" rx="3" />
        </g>
        <circle className="i" cx="242" cy="50" r="5" />
        <path className="i" d="M238.5 46.5 Q242 50 238.5 53.5 M245.5 46.5 Q242 50 245.5 53.5" />

        <path className="i" d="M258 24 Q272 11 286 19 Q300 9 316 21" />
        <path className="i" d="M266 58 Q282 46 287.5 35 M313 58 Q297 46 291.5 35" />
        <path className="i dash" d="M289.5 57 V38" />
      </g>
    </svg>
  );
}
