import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const font = (file: string) => fs.readFile(path.join(process.cwd(), "assets", "fonts", file));

// The light theme's colours, as hex for the image renderer.
const PAPER = "#fcfcfb";
const PRINT = "#161616";
const PRINT_SOFT = "#6b6b6b";

// The link preview card: the page's title in one quiet column, the name
// above it, and the note and address below.
export async function ogImage({ title, note }: { title: string; note?: string }) {
  const [serif, italic, sans] = await Promise.all([
    font("Piazzolla-Medium.ttf"),
    font("Piazzolla-Italic.ttf"),
    font("SchibstedGrotesk-Regular.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "72px 96px",
          background: PAPER,
          color: PRINT,
          fontFamily: "Schibsted Grotesk",
        }}
      >
        <div style={{ display: "flex", gap: 14, fontSize: 28 }}>
          <div>{site.name}</div>
          <div style={{ color: PRINT_SOFT }}>{site.role}</div>
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: 940,
            fontFamily: "Piazzolla",
            fontSize: title.length > 60 ? 60 : title.length > 36 ? 72 : 84,
            lineHeight: 1.08,
            letterSpacing: -1,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: PRINT_SOFT }}>
          <div style={{ fontFamily: "Piazzolla Italic" }}>{note}</div>
          <div>{site.url.replace(/^https?:\/\//, "")}</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Piazzolla", data: serif, weight: 500, style: "normal" },
        { name: "Piazzolla Italic", data: italic, weight: 400, style: "normal" },
        { name: "Schibsted Grotesk", data: sans, weight: 400, style: "normal" },
      ],
    },
  );
}
