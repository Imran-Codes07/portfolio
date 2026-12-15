import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#16150f",
          borderRadius: 5,
          color: "#f4f1ea",
          fontSize: 24,
          fontFamily: "serif",
          fontStyle: "italic",
        }}
      >
        i
      </div>
    ),
    { ...size },
  );
}
