import fs from "node:fs/promises";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import { site } from "@/content/site";

const SIZE = { width: 1200, height: 630 };

const font = (file: string) => fs.readFile(path.join(process.cwd(), "assets", "fonts", file));

// The light theme's colours, as hex for the image renderer.
const PAPER = "#faf9f5";
const PRINT = "#141413";
const PRINT_SOFT = "#5f5d57";

// A box for the renderer, which reads elements as { type, props } objects.
type Box = { type: "div"; props: { style: Record<string, unknown>; children?: unknown } };
const box = (style: Record<string, unknown>, children?: unknown): Box => ({ type: "div", props: { style, children } });

// The link preview card: the page's title in one quiet column, the name
// above it, and the note and address below. Answered as a PNG, for the
// opengraph-image endpoints in src/pages.
export async function ogImage({ title, note }: { title: string; note?: string }) {
  const [serif, italic, sans] = await Promise.all([
    font("Piazzolla-Medium.ttf"),
    font("Piazzolla-Italic.ttf"),
    font("SchibstedGrotesk-Regular.ttf"),
  ]);

  const card = box(
    {
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      // The padding is inside the card's size, as in a browser here.
      boxSizing: "border-box",
      width: "100%",
      height: "100%",
      padding: "72px 96px",
      background: PAPER,
      color: PRINT,
      fontFamily: "Schibsted Grotesk",
    },
    [
      box({ display: "flex", gap: 14, fontSize: 28 }, [box({}, site.name), box({ color: PRINT_SOFT }, site.role)]),
      box(
        {
          display: "flex",
          maxWidth: 940,
          fontFamily: "Piazzolla",
          // Named, or the renderer takes the italic, whose weight is nearer 400.
          fontWeight: 500,
          fontSize: title.length > 60 ? 60 : title.length > 36 ? 72 : 84,
          lineHeight: 1.08,
        },
        title,
      ),
      box({ display: "flex", justifyContent: "space-between", fontSize: 26, color: PRINT_SOFT }, [
        box({ fontFamily: "Piazzolla", fontStyle: "italic" }, note),
        box({}, site.url.replace(/^https?:\/\//, "")),
      ]),
    ],
  );

  const svg = await satori(card as Parameters<typeof satori>[0], {
    ...SIZE,
    fonts: [
      { name: "Piazzolla", data: serif, weight: 500, style: "normal" },
      { name: "Piazzolla", data: italic, weight: 400, style: "italic" },
      { name: "Schibsted Grotesk", data: sans, weight: 400, style: "normal" },
    ],
  });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: SIZE.width } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
