import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Muhammad Imran, AI engineer: AI engineering and automation that makes it to production.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "app/og-portrait.png"));
  const src = `data:image/png;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "radial-gradient(70% 90% at 70% 100%, #123a8a 0%, #0a1929 55%, #06101f 100%)",
          color: "#eef3fb",
          padding: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 700 }}>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 4, color: "#9aabc6" }}>MUHAMMAD IMRAN · AI ENGINEER</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 0.98, letterSpacing: -2 }}>
            <div style={{ display: "flex" }}>AI ENGINEERING</div>
            <div style={{ display: "flex" }}>THAT MAKES IT</div>
            <div style={{ display: "flex", color: "#66b2ff", fontFamily: "serif", fontStyle: "italic" }}>to production.</div>
          </div>
          <div style={{ display: "flex", fontSize: 20, color: "#9aabc6" }}>Islamabad · BS AI, NUTECH &apos;27</div>
        </div>
        <img src={src} width={418} height={560} alt="" style={{ position: "absolute", right: 40, bottom: 0 }} />
      </div>
    ),
    { ...size },
  );
}
