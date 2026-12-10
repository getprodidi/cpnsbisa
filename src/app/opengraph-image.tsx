import { ImageResponse } from "next/og";

export const alt = "CPNSbisa! | Latihan CAT SKD & SKB CPNS Gratis";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #ECF8F4 0%, #D8EFE7 55%, #CBEAE0 100%)",
          color: "#0d1f1b",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                background: "#0C100F",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="38" height="38" viewBox="0 0 64 64" fill="none">
                <path d="M10.1 17.6L18.8 9L27.4 17.6V34.9L10.1 17.6Z" fill="#5EEAD4" />
                <path d="M4.4 34.9L13 26.2L27.4 40.6V57.9L4.4 34.9Z" fill="#17967B" />
                <path d="M31.7 57.9V32L57.6 6.1V32L31.7 57.9Z" fill="#FAF9F5" />
              </svg>
            </div>
            <div style={{ display: "flex", fontSize: "34px", fontWeight: 900, letterSpacing: "-0.02em" }}>
              <span>CPNS</span>
              <span style={{ color: "#117560" }}>bisa!</span>
            </div>
          </div>

          <div
            style={{
              background: "#5EEAD4",
              color: "#0d1f1b",
              padding: "12px 24px",
              borderRadius: "999px",
              fontSize: "22px",
              fontWeight: 800,
            }}
          >
            100% GRATIS • CAT BKN
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "960px" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: "66px", fontWeight: 900, lineHeight: 1.08, letterSpacing: "-0.03em" }}>
            <span>Latihan terukur.</span>
            <span style={{ color: "#117560" }}>Lulus CPNS lebih siap.</span>
          </div>
          <div style={{ fontSize: "26px", color: "#182723", lineHeight: 1.4 }}>
            Tryout Akbar SKD 110 Soal, Mini Drill TWK/TIU/TKP, 23 Formasi SKB, 48 Modul Rangkuman &amp; Pembahasan Resmi.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "16px" }}>
            {["TWK • TIU • TKP", "23 Formasi SKB", "48 Modul Materi"].map((pill) => (
              <div
                key={pill}
                style={{
                  background: "rgba(255,255,255,0.88)",
                  padding: "10px 20px",
                  borderRadius: "14px",
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#0a1f1b",
                }}
              >
                {pill}
              </div>
            ))}
          </div>
          <div style={{ fontSize: "24px", fontWeight: 800, color: "#0a1f1b" }}>
            cpnsbisa.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
