import { LAYERS } from "@/content/site";
import type { Project } from "@/lib/projects";

// The four layers of the stack, with the ones built on this project lit.
// `litAfter` plays the lighting sequence on arrival, after that many seconds.
export function LayerMarks({ project, litAfter }: { project: Project; litAfter?: number }) {
  const arrival =
    litAfter === undefined
      ? {}
      : { "data-lit": "", style: { "--lit-base": `${litAfter}s` } as React.CSSProperties };
  return (
    <ul className="marks" {...arrival}>
      {LAYERS.map((layer) => {
        const built = project.built[layer.id] !== null;
        return (
          <li key={layer.id} className={built ? "built" : undefined}>
            <span className="visually-hidden">{built ? "Built: " : "Not built: "}</span>
            {layer.label}
          </li>
        );
      })}
    </ul>
  );
}
