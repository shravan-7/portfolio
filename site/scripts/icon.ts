import type { IconNode } from "lucide";

// A lucide icon drawn in the browser, the same as site/components/Icon.astro
// draws it on the server.
const SVG = "http://www.w3.org/2000/svg";

export function drawIcon(node: IconNode, name: string) {
  const svg = document.createElementNS(SVG, "svg");
  const attributes = {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "1.75",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    class: `lucide lucide-${name}`,
    "aria-hidden": "true",
  };
  for (const [key, value] of Object.entries(attributes)) svg.setAttribute(key, value);
  for (const [tag, attrs] of node) {
    const child = document.createElementNS(SVG, tag);
    for (const [key, value] of Object.entries(attrs)) child.setAttribute(key, String(value));
    svg.append(child);
  }
  return svg;
}
