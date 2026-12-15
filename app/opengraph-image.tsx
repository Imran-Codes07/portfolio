import { ImageResponse } from "next/og";

export const alt = "Muhammad Imran, AI Engineer: I build AI that survives contact with real users.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const rows: [string, string, string][] = [
  ["placefy", "beta", "#4ade80"],
  ["updater.sk", "live", "#4ade80"],
  ["autosense-pk", "building", "#fbbf24"],
  ["servemind", "archived", "#9db0d4"],
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#fafbfd",
          padding: 72,
          fontFamily: "serif",
          color: "#0a1929",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 690 }}>
          <div style={{ display: "flex", fontFamily: "monospace", fontSize: 22, letterSpacing: 3, color: "#5b6573" }}>
            MUHAMMAD IMRAN · AI ENGINEER
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 68, lineHeight: 1.06, letterSpacing: -1.5 }}>
            <div style={{ display: "flex", whiteSpace: "nowrap" }}>I build AI that</div>
            <div style={{ display: "flex", whiteSpace: "nowrap" }}>survives contact</div>
            <div style={{ display: "flex", whiteSpace: "nowrap" }}>
              with&nbsp;<span style={{ color: "#0055ff" }}>real users.</span>
            </div>
          </div>
          <div style={{ display: "flex", fontFamily: "monospace", fontSize: 22, color: "#5b6573" }}>
            Islamabad, PK · BS AI, NUTECH &apos;27
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 330,
            marginLeft: "auto",
            alignSelf: "center",
            background: "#001e5c",
            borderRadius: 10,
            padding: 28,
            fontFamily: "monospace",
            fontSize: 21,
            color: "#eaf1ff",
          }}
        >
          <div style={{ display: "flex", color: "#9db0d4", marginBottom: 14 }}>
            <span style={{ color: "#0055ff" }}>$</span>&nbsp;systems --status
          </div>
          {rows.map(([n, s, c]) => (
            <div key={n} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderTop: "1px solid rgba(234,241,255,0.12)" }}>
              <span>{n}</span>
              <span style={{ display: "flex", alignItems: "center", color: c }}>
                <span style={{ width: 10, height: 10, borderRadius: 10, background: c, marginRight: 10 }} />
                {s}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
