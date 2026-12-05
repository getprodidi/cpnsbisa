import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a1f1b",
          borderRadius: "36px",
          color: "#5EEAD4",
          fontSize: "88px",
          fontWeight: 900,
          fontFamily: "sans-serif",
        }}
      >
        C!
      </div>
    ),
    { ...size }
  );
}
