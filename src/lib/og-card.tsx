import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

export interface FeatureOgOptions {
  badge: string;
  headlineTop: string;
  headlineAccent: string;
  description: string;
  pills: string[];
  routeLabel: string;
  highlightLabel: string;
  highlightValue: string;
  highlightSub: string;
}

export function renderFeatureOgImage(opts: FeatureOgOptions) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "52px 60px",
          background: "linear-gradient(135deg, #FAF9F5 0%, #ECF7F3 60%, #DCF0E8 100%)",
          color: "#101A17",
          fontFamily: "sans-serif",
          borderTop: "12px solid #117560",
        }}
      >
        {/* Top Brand Row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                background: "#0C100F",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="34" height="34" viewBox="0 0 64 64" fill="none">
                <path d="M10.1 17.6L18.8 9L27.4 17.6V34.9L10.1 17.6Z" fill="#5EEAD4" />
                <path d="M4.4 34.9L13 26.2L27.4 40.6V57.9L4.4 34.9Z" fill="#17967B" />
                <path d="M31.7 57.9V32L57.6 6.1V32L31.7 57.9Z" fill="#FAF9F5" />
              </svg>
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "32px",
                fontWeight: 900,
                letterSpacing: "-0.02em",
              }}
            >
              <span>CPNS</span>
              <span style={{ color: "#117560" }}>bisa!</span>
            </div>
          </div>

          <div
            style={{
              background: "#101A17",
              color: "#5EEAD4",
              padding: "10px 22px",
              borderRadius: "999px",
              fontSize: "20px",
              fontWeight: 800,
            }}
          >
            {opts.badge}
          </div>
        </div>

        {/* Center Content + Right Highlight Card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "40px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: "54px",
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
              }}
            >
              <span>{opts.headlineTop}</span>
              <span style={{ color: "#117560" }}>{opts.headlineAccent}</span>
            </div>
            <div style={{ fontSize: "23px", color: "#354540", lineHeight: 1.42 }}>
              {opts.description}
            </div>
          </div>

          <div
            style={{
              width: "310px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "12px",
              background: "#FFFFFF",
              border: "2px solid #C6E2D8",
              borderRadius: "24px",
              padding: "28px 26px",
              boxShadow: "0 14px 32px rgba(16, 26, 23, 0.08)",
            }}
          >
            <div
              style={{
                fontSize: "16px",
                fontWeight: 800,
                color: "#0F6855",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              {opts.highlightLabel}
            </div>
            <div
              style={{
                fontSize: "48px",
                fontWeight: 900,
                lineHeight: 1.05,
                color: "#101A17",
                letterSpacing: "-0.03em",
              }}
            >
              {opts.highlightValue}
            </div>
            <div style={{ fontSize: "18px", color: "#3B4A45", lineHeight: 1.38 }}>
              {opts.highlightSub}
            </div>
          </div>
        </div>

        {/* Bottom Pills + Domain */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "12px" }}>
            {opts.pills.map((pill) => (
              <div
                key={pill}
                style={{
                  background: "rgba(255,255,255,0.92)",
                  border: "1.5px solid #D9E5DF",
                  padding: "9px 18px",
                  borderRadius: "12px",
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#101A17",
                }}
              >
                {pill}
              </div>
            ))}
          </div>
          <div style={{ fontSize: "22px", fontWeight: 800, color: "#0F6855" }}>
            {opts.routeLabel}
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
