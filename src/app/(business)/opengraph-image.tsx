import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = "KuldeepCodez: apps, websites and software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#030712",
          color: "#f8fafc",
        }}
      >
        <div style={{ fontSize: 40, color: "#f97316" }}>{business.name}</div>
        <div style={{ fontSize: 84, lineHeight: 1.1, letterSpacing: -3 }}>
          Apps, websites and software, built by the person you talk to.
        </div>
        <div style={{ fontSize: 32, color: "#cbd5e1" }}>www.kuldeepcodez.com</div>
      </div>
    ),
    size
  );
}
