import { ImageResponse } from "next/og";

export async function GET(
  _req: Request,
  context: { params: Promise<{ size: string }> }
) {
  const { size } = await context.params;
  const px = size === "512" ? 512 : 192;
  const radius = Math.round(px * 0.22);
  const fontSize = Math.round(px * 0.48);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#121728",
          borderRadius: `${radius}px`,
          color: "#D9FA4D",
          fontSize: `${fontSize}px`,
          fontWeight: 900,
          fontFamily: "sans-serif",
        }}
      >
        C!
      </div>
    ),
    {
      width: px,
      height: px,
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    }
  );
}
