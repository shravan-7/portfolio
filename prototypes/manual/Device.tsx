import Link from "next/link";

// A line drawing of a small appliance in the manner of a 1960s product
// manual, with numbered callouts. Its controls are real: the three grey keys
// open the three stories, the dial opens all work, and the one green key
// writes to the owner. The legend beside it names each number.

export type Control = { n: number; href: string; label: string; mail?: boolean };

const KEYS = [
  { x: 108, y: 318 },
  { x: 178, y: 318 },
  { x: 248, y: 318 },
];

export function Device({ controls, status }: { controls: Control[]; status: string }) {
  const [one, two, three, dial, green] = controls;
  return (
    <svg className="d-device" viewBox="0 0 660 460" role="group" aria-label="A drawing of an appliance whose controls open the stories, all work, and email">
      {/* Body */}
      <rect className="d-body" x="40" y="60" width="560" height="340" rx="26" />
      <path className="d-seam" d="M40 268 H600" />

      {/* Speaker grille */}
      <g className="d-grille">
        {Array.from({ length: 7 }, (_, r) =>
          Array.from({ length: 12 }, (_, c) => <circle key={`${r}-${c}`} cx={86 + c * 18} cy={100 + r * 18} r="3.2" />),
        )}
      </g>

      {/* Display */}
      <rect className="d-display" x="350" y="92" width="214" height="58" rx="5" />
      <text className="d-display-text" x="364" y="118">
        STATUS
      </text>
      <text className="d-display-value" x="364" y="138">
        {status}
      </text>

      {/* Dial: all work */}
      {dial && (
        <Link className="d-control" href={dial.href} data-n={dial.n}>
          <title>{dial.label}</title>
          <circle className="d-dial" cx="476" cy="318" r="50" />
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} className="d-tick" d="M476 258 V250" transform={`rotate(${-120 + i * 24} 476 318)`} />
          ))}
          <path className="d-pointer" d="M476 318 L476 278" />
          <circle className="d-hub" cx="476" cy="318" r="7" />
        </Link>
      )}

      {/* Keys: the three stories, then the green one */}
      {[one, two, three].map((control, i) =>
        control ? (
          <Link key={control.n} className="d-control" href={control.href} data-n={control.n}>
            <title>{control.label}</title>
            <circle className="d-key" cx={KEYS[i].x} cy={KEYS[i].y} r="24" />
            <circle className="d-key-top" cx={KEYS[i].x} cy={KEYS[i].y} r="17" />
          </Link>
        ) : null,
      )}
      {green && (
        <a className="d-control" href={green.href} data-n={green.n}>
          <title>{green.label}</title>
          <circle className="d-key d-green" cx="318" cy="318" r="24" />
          <circle className="d-key-top d-green-top" cx="318" cy="318" r="17" />
        </a>
      )}

      {/* Callouts */}
      <Callout n={1} from={[108, 294]} to={[108, 30]} />
      <Callout n={2} from={[178, 294]} to={[178, 30]} />
      <Callout n={3} from={[248, 294]} to={[248, 30]} />
      <Callout n={4} from={[516, 290]} to={[630, 250]} />
      <Callout n={5} from={[318, 342]} to={[318, 436]} />
    </svg>
  );
}

function Callout({ n, from, to }: { n: number; from: [number, number]; to: [number, number] }) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  // The leader stops at the edge of the number's circle.
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ex = x2 - ((x2 - x1) / len) * 14;
  const ey = y2 - ((y2 - y1) / len) * 14;
  return (
    <g className="d-callout" data-n={n} aria-hidden="true">
      <path d={`M${x1} ${y1} L${ex} ${ey}`} />
      <circle cx={x2} cy={y2} r="14" />
      <text x={x2} y={y2 + 5}>
        {n}
      </text>
    </g>
  );
}
