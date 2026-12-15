import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/brand/LogoMark";
import { personal } from "@/lib/data";

export const alt = `${personal.name}, ${personal.role}`;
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
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <LogoMark size={96} />
          <div style={{ fontSize: 40, color: "#f97316" }}>{personal.role}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, lineHeight: 1.1, letterSpacing: -5 }}>{personal.name}</div>
          <div style={{ marginTop: 24, fontSize: 40, lineHeight: 1.4, color: "#cbd5e1" }}>
            {personal.tagline}
          </div>
        </div>
        <div style={{ fontSize: 32, color: "#cbd5e1" }}>{personal.website}</div>
      </div>
    ),
    size
  );
}
