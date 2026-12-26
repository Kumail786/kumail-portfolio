import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { pickFailures } from "@/lib/dots";
import { mark } from "@/lib/mark";

export const alt = "Kumail Raza, senior AI engineer. I build AI agents, then crash-test them before your customers do.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const archivo = await readFile(join(process.cwd(), "assets/Archivo-Condensed-ExtraBold.ttf"));
  const cols = 100;
  const rows = 9;
  const fails = new Set(pickFailures(cols * rows, 32, 32, 0).after);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffd21f",
          color: "#15171a",
          padding: "56px 64px",
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 38 }}>
          {mark(58)}
          <div style={{ display: "flex", marginLeft: 20 }}>Kumail Raza, senior AI engineer</div>
        </div>
        <div style={{ display: "flex", fontSize: 112, lineHeight: 0.96, letterSpacing: -2, maxWidth: 1060 }}>
          I build AI agents, then crash-test them before your customers do.
        </div>
        <svg width="1072" height="98" viewBox={`0 0 ${cols * 10} ${rows * 10}`}>
          {Array.from({ length: cols * rows }, (_, i) => (
            <circle
              key={i}
              cx={(i % cols) * 10 + 5}
              cy={Math.floor(i / cols) * 10 + 5}
              r={fails.has(i) ? 4.2 : 1.9}
              fill={fails.has(i) ? "#c9270a" : "#15171a"}
            />
          ))}
        </svg>
      </div>
    ),
    { ...size, fonts: [{ name: "Archivo", data: archivo, weight: 800, style: "normal" }] },
  );
}
