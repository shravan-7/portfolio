import Link from "next/link";
import { anchor } from "@/lib/markdown";

// The system the owner works across, sketched the way engineers sketch
// systems: rough boxes, arrows and sticky notes on a dotted board. Every box
// opens the story where that part was built. Lines are drawn twice with a
// little fixed wobble, like a marker, never random, so every render agrees.

function wobble(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return (x - Math.floor(x) - 0.5) * 2;
}

function roughRect(x: number, y: number, w: number, h: number, seed: number) {
  const j = (n: number, amount = 2) => wobble(seed + n) * amount;
  const pass = (o: number) => {
    const p = [
      [x + j(1 + o), y + j(2 + o)],
      [x + w + j(3 + o), y + j(4 + o)],
      [x + w + j(5 + o), y + h + j(6 + o)],
      [x + j(7 + o), y + h + j(8 + o)],
    ];
    const edge = (a: number[], b: number[], k: number) => {
      const mx = (a[0] + b[0]) / 2 + j(k + o, 1.6);
      const my = (a[1] + b[1]) / 2 + j(k + 1 + o, 1.6);
      return `Q${mx} ${my} ${b[0]} ${b[1]}`;
    };
    return `M${p[0][0]} ${p[0][1]} ${edge(p[0], p[1], 9)} ${edge(p[1], p[2], 11)} ${edge(p[2], p[3], 13)} ${edge(p[3], p[0], 15)}`;
  };
  return `${pass(0)} ${pass(20)}`;
}

function roughArrow(x1: number, y1: number, x2: number, y2: number, seed: number) {
  const mx = (x1 + x2) / 2 + wobble(seed) * 8;
  const my = (y1 + y2) / 2 + wobble(seed + 1) * 8;
  const angle = Math.atan2(y2 - my, x2 - mx);
  const head = (side: number) => {
    const a = angle + side * 0.45;
    return `M${x2} ${y2} L${x2 - Math.cos(a) * 14} ${y2 - Math.sin(a) * 14}`;
  };
  return `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2} ${head(1)} ${head(-1)}`;
}

type Box = {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  tone: "blue" | "green" | "violet" | "pink" | "plain";
  href?: string;
};

const GOV = "/work/agent-governance";

const BOXES: Box[] = [
  { x: 40, y: 282, w: 150, h: 80, label: "Browser", sub: "you are here", tone: "plain" },
  { x: 262, y: 282, w: 176, h: 80, label: "Web app", sub: "maps, big tables", tone: "blue", href: "/work/map-tool" },
  { x: 526, y: 282, w: 160, h: 80, label: "API", sub: "built from scratch", tone: "blue", href: "/work/vaultly" },
  { x: 780, y: 150, w: 196, h: 84, label: "Policy", sub: "which tools may it call?", tone: "violet", href: GOV },
  {
    x: 780,
    y: 418,
    w: 196,
    h: 84,
    label: "AI agent",
    sub: "on hosts we don't own",
    tone: "green",
    href: `${GOV}#${anchor("Agents on machines we don't own")}`,
  },
  {
    x: 526,
    y: 470,
    w: 172,
    h: 84,
    label: "Audit log",
    sub: "a chain of hashes",
    tone: "pink",
    href: `${GOV}#${anchor("A record nobody can quietly rewrite")}`,
  },
  {
    x: 526,
    y: 610,
    w: 172,
    h: 70,
    label: "AWS KMS",
    sub: "signs checkpoints",
    tone: "plain",
    href: `${GOV}#${anchor("A record nobody can quietly rewrite")}`,
  },
];

const ARROWS: [number, number, number, number, string?][] = [
  [194, 322, 256, 322],
  [442, 322, 520, 322],
  [690, 300, 774, 214, "may it?"],
  [878, 238, 878, 412, "allowed"],
  [608, 366, 610, 464, "every call"],
  [774, 470, 704, 500],
  [612, 606, 612, 558, "signs"],
];

const NOTES = [
  { x: 236, y: 92, w: 214, h: 118, r: -3, text: ["the most dangerous", "bugs are the ones that", "look like success."] },
  { x: 770, y: 560, w: 236, h: 112, r: 2.5, text: ["the audit trail survives", "someone who owns", "the database."] },
  { x: 1010, y: 252, w: 168, h: 118, r: 3, text: ["built from scratch,", "to understand", "every layer."] },
];

export function Board() {
  return (
    <svg className="b-board" viewBox="0 0 1200 700" role="group" aria-label="A sketch of the systems I work on. Each box opens its story.">
      {/* The hosts everything runs on. */}
      <Link className="b-frame" href="/work#demo-platform">
        <title>Getting to production: one server for every demo agent</title>
        <path className="b-dash" d={roughRect(500, 112, 500, 466, 3)} />
        <text className="b-frame-label" x="514" y="104">
          Linux hosts · TLS · Docker · CI/CD
        </text>
      </Link>

      {ARROWS.map(([x1, y1, x2, y2, label], i) => (
        <g key={i} className="b-arrow">
          <path d={roughArrow(x1, y1, x2, y2, i + 40)} />
          {label && (
            <text x={(x1 + x2) / 2 + 10} y={(y1 + y2) / 2 - 8}>
              {label}
            </text>
          )}
        </g>
      ))}

      {BOXES.map((box, i) => {
        const shape = (
          <>
            <path className={`b-fill ${box.tone}`} d={roughRect(box.x, box.y, box.w, box.h, i * 7 + 1)} />
            <text className="b-label" x={box.x + box.w / 2} y={box.y + (box.sub ? box.h / 2 - 2 : box.h / 2 + 8)}>
              {box.label}
            </text>
            {box.sub && (
              <text className="b-sub" x={box.x + box.w / 2} y={box.y + box.h / 2 + 22}>
                {box.sub}
              </text>
            )}
          </>
        );
        return box.href ? (
          <Link key={box.label} className="b-box" href={box.href}>
            <title>{`${box.label}: open its story`}</title>
            {shape}
          </Link>
        ) : (
          <g key={box.label} className="b-box static">
            {shape}
          </g>
        );
      })}

      {NOTES.map((note, i) => (
        <g key={i} className="b-note" transform={`rotate(${note.r} ${note.x + note.w / 2} ${note.y + note.h / 2})`}>
          <rect x={note.x} y={note.y} width={note.w} height={note.h} />
          {note.text.map((line, l) => (
            <text key={l} x={note.x + 16} y={note.y + 36 + l * 26}>
              {line}
            </text>
          ))}
        </g>
      ))}
    </svg>
  );
}
