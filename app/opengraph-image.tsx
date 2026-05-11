import { ImageResponse } from "next/og";

export const alt = "Muhammad Imran, AI/ML Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          background: "#FAFBFD",
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(0, 85, 255, 0.16), transparent 55%), radial-gradient(circle at 85% 80%, rgba(102, 178, 255, 0.18), transparent 55%)",
          padding: 80,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 80,
            right: 80,
            display: "flex",
            alignItems: "center",
            fontFamily: "monospace",
            fontSize: 18,
            color: "#5B6573",
            letterSpacing: "0.16em",
          }}
        >
          AVAILABLE Q2 2026
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: 80,
              fontWeight: 500,
              color: "#0A1929",
              lineHeight: 1,
              letterSpacing: "-0.03em",
              display: "flex",
            }}
          >
            Muhammad Imran
          </div>

          <div
            style={{
              width: 60,
              height: 3,
              background: "#0055FF",
              marginTop: 36,
              marginBottom: 24,
            }}
          />

          <div
            style={{
              fontSize: 36,
              color: "#5B6573",
              display: "flex",
              fontStyle: "italic",
            }}
          >
            AI/ML Developer
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 80,
            right: 80,
            display: "flex",
            alignItems: "center",
            fontFamily: "monospace",
            fontSize: 18,
            color: "#5B6573",
            letterSpacing: "0.16em",
          }}
        >
          MUHAMMADIMRAN.DEV
        </div>
      </div>
    ),
    { ...size },
  );
}
