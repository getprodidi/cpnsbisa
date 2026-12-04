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
          background: "linear-gradient(135deg, #D4E6FD 0%, #B2D3FC 55%, #8BC0FB 100%)",
          color: "#111318",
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
                background: "#121728",
                color: "#D9FA4D",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 900,
              }}
            >
              C!
            </div>
            <div style={{ display: "flex", fontSize: "34px", fontWeight: 900, letterSpacing: "-0.02em" }}>
              <span>CPNS</span>
              <span style={{ color: "#3445C2" }}>bisa!</span>
            </div>
          </div>

          <div
            style={{
              background: "#D9FA4D",
              color: "#111318",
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
            <span style={{ color: "#3445C2" }}>Lulus CPNS lebih siap.</span>
          </div>
          <div style={{ fontSize: "26px", color: "#1E293B", lineHeight: 1.4 }}>
            Tryout Akbar SKD 110 Soal, Mini Drill TWK/TIU/TKP, 10 Formasi SKB, 31 Modul Rangkuman &amp; Pembahasan Resmi.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "16px" }}>
            {["TWK • TIU • TKP", "10 Formasi SKB", "31 Modul Materi"].map((pill) => (
              <div
                key={pill}
                style={{
                  background: "rgba(255,255,255,0.88)",
                  padding: "10px 20px",
                  borderRadius: "14px",
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#121728",
                }}
              >
                {pill}
              </div>
            ))}
          </div>
          <div style={{ fontSize: "24px", fontWeight: 800, color: "#121728" }}>
            cpnsbisa.web.id
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
