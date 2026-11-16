import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const font = (file: string) => fs.readFile(path.join(process.cwd(), "assets", "fonts", file));

type Mark = { label: string; lit: boolean };

// The link preview card: the page title on the site ground, with either a
// line of text or the four stack layers along the bottom.
export async function ogImage({
  title,
  note,
  marks,
}: {
  title: string;
  note?: string;
  marks?: Mark[];
}) {
  const [display, sans] = await Promise.all([
    font("FunnelDisplay-SemiBold.ttf"),
    font("FunnelSans-Regular.ttf"),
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
          padding: "64px 72px",
          background: "#0a0b0a",
          color: "#ecefe8",
          fontFamily: "Funnel Sans",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30 }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: "#c6ff3d" }} />
          <div style={{ fontFamily: "Funnel Display" }}>{site.name}</div>
          <div style={{ color: "#a3ab9c" }}>{site.role}</div>
        </div>

        <div
          style={{
            display: "flex",
            fontFamily: "Funnel Display",
            fontSize: title.length > 48 ? 68 : 92,
            lineHeight: 1.04,
            letterSpacing: -1,
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            gap: 40,
            paddingTop: 28,
            borderTop: "1px solid #2b3029",
            color: "#a3ab9c",
            fontSize: 28,
          }}
        >
          {marks
            ? marks.map((mark) => (
                <div
                  key={mark.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    color: mark.lit ? "#ecefe8" : "#a3ab9c",
                  }}
                >
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 7,
                      border: `2px solid ${mark.lit ? "#c6ff3d" : "#4a5246"}`,
                      background: mark.lit ? "#c6ff3d" : "transparent",
                    }}
                  />
                  {mark.label}
                </div>
              ))
            : note}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Funnel Display", data: display, weight: 600, style: "normal" },
        { name: "Funnel Sans", data: sans, weight: 400, style: "normal" },
      ],
    },
  );
}
