// Inline SVG: no extra request, sharp at any zoom, text stays selectable.
// To use an Excalidraw drawing instead: export it as SVG or PNG into this
// folder, import it in index.mdx and render it with <Figure />.

const box = "fill-black stroke-neutral-500";
const t = "fill-white font-mono";
const sub = "fill-neutral-400 font-mono";

type Slice = { y: number; pr: string; name: string; stat: string; state: string; dashed?: boolean };

const slices: Slice[] = [
  { y: 20, pr: "#5810", name: "ECR repositories", stat: "16 files · +262", state: "merged" },
  { y: 110, pr: "#6026", name: "backend changes", stat: "62 files · +2,307 −622", state: "merged" },
  { y: 200, pr: "#5844", name: "evaluation PoC", stat: "15 files · +903", state: "in review" },
  { y: 290, pr: "next", name: "deploy + Slack routing", stat: "its own PR", state: "planned", dashed: true },
];

export default function SplitDiagram() {
  return (
    <figure className="my-10">
      <svg
        viewBox="0 0 680 370"
        role="img"
        aria-label="One 217-file pull request split into four smaller pull requests: ECR repositories, backend changes, evaluation PoC, and deploy plus Slack routing."
        className="w-full h-auto"
      >
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" className="fill-neutral-500" />
          </marker>
        </defs>

        {/* the big one */}
        <rect x="10" y="110" width="220" height="150" rx="3" className={box} strokeWidth="1.5" />
        <text x="26" y="142" fontSize="13" className={t}>#5790 nestbotphase5</text>
        <text x="26" y="172" fontSize="12" className={sub}>217 files</text>
        <text x="26" y="192" fontSize="12" className={sub}>+14,220 −2,963</text>
        <text x="26" y="240" fontSize="11" className="fill-neutral-500 font-mono">&quot;Too many files!&quot;</text>

        {slices.map((s) => (
          <g key={s.pr}>
            <path
              d={`M232 185 C 300 185, 300 ${s.y + 30}, 372 ${s.y + 30}`}
              fill="none"
              className="stroke-neutral-600"
              strokeWidth="1.2"
              strokeDasharray={s.dashed ? "4 4" : undefined}
              markerEnd="url(#arrow)"
            />
            <rect
              x="380"
              y={s.y}
              width="290"
              height="60"
              rx="3"
              className={box}
              strokeDasharray={s.dashed ? "4 4" : undefined}
            />
            <text x="394" y={s.y + 24} fontSize="12" className={t}>
              {s.pr} {s.name}
            </text>
            <text x="394" y={s.y + 45} fontSize="11" className={sub}>
              {s.stat}
            </text>
            <text x="656" y={s.y + 24} fontSize="10" textAnchor="end" className="fill-neutral-500 font-mono">
              {s.state}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 text-center font-mono text-[11px] text-neutral-500">
        one PR nobody could review → four that people could
      </figcaption>
    </figure>
  );
}
