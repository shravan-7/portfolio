import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const font = (file: string) => fs.readFile(path.join(process.cwd(), "assets", "fonts", file));

// The light theme's paper, print and ink, as hex for the image renderer.
const PAPER = "#f5f7fa";
const PRINT = "#151b2b";
const PRINT_SOFT = "#4c5566";
const RULE = "#d5dae3";
const INK = "#2342a8";

// The link preview card: a notebook page with the title in print and a note
// in ink in the margin.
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
          width: "100%",
          height: "100%",
          background: PAPER,
          color: PRINT,
          fontFamily: "Schibsted Grotesk",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 860,
            padding: "64px 56px 60px 72px",
          }}
        >
          <div style={{ display: "flex", gap: 16, fontSize: 28, color: PRINT_SOFT }}>
            <div style={{ fontFamily: "Piazzolla", color: PRINT }}>{site.name}</div>
            <div>{site.role}</div>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Piazzolla",
              fontSize: title.length > 60 ? 60 : title.length > 36 ? 72 : 88,
              lineHeight: 1.04,
              letterSpacing: -1,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", fontSize: 24, color: PRINT_SOFT }}>
            {site.url.replace(/^https?:\/\//, "")}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            width: 340,
            padding: "64px 56px 60px 36px",
            borderLeft: `1px solid ${RULE}`,
            fontFamily: "Piazzolla Italic",
            fontSize: 30,
            lineHeight: 1.25,
            color: INK,
          }}
        >
          {note}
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
