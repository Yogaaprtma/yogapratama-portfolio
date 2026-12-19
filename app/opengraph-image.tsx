import { ImageResponse } from "next/og";

export const alt = "Yoga Adi Pratama | Software Engineer";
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
          justifyContent: "flex-end",
          padding: 80,
          background: "#000000",
          color: "#F5F5F7",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05 }}>Yoga Adi Pratama</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#2997FF" }}>Software Engineer</div>
      </div>
    ),
    size,
  );
}
