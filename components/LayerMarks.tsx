import { LAYERS } from "@/content/site";
import type { Project } from "@/lib/projects";

// The four layers of the stack, with the ones built on this project lit.
export function LayerMarks({ project }: { project: Project }) {
  return (
    <ul className="marks">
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
