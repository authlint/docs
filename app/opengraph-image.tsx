import { ImageResponse } from "next/og";

export const alt = "AuthLint — identity security linting for local development and CI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: "#fffaf3",
        color: "#102f46",
        fontFamily: "Arial, sans-serif",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <div style={{ position: "absolute", top: -140, right: -70, width: 460, height: 460, borderRadius: 230, background: "#d8f2e9" }} />
      <div style={{ position: "absolute", bottom: -180, left: -90, width: 500, height: 500, borderRadius: 250, background: "#ffe7d2" }} />
      <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, fontWeight: 700, position: "relative" }}>
        <div style={{ width: 54, height: 54, display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid #df5b4d", color: "#df5b4d", fontSize: 22, fontWeight: 700 }}>&lt;/&gt;</div>
        <div>AuthLint</div>
        <div style={{ color: "#536b7b", fontSize: 18, fontWeight: 400, letterSpacing: 2 }}>IDENTITY SECURITY CLI</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 920, position: "relative" }}>
        <div style={{ fontSize: 70, lineHeight: 1.02, fontWeight: 700, letterSpacing: -3 }}>Make identity policy inspectable.</div>
        <div style={{ fontSize: 28, lineHeight: 1.35, color: "#536b7b" }}>Find JWT and identity security mistakes before they reach production.</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative" }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center", fontSize: 20, color: "#087f78", fontWeight: 700 }}>
          <span style={{ width: 12, height: 12, borderRadius: 6, background: "#087f78" }} />
          Local-first · Go · MIT licensed
        </div>
        <div style={{ fontSize: 20, color: "#536b7b" }}>authlint.dev</div>
      </div>
    </div>,
    { ...size }
  );
}
