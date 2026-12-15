import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Social preview used by both sites: a field of colour, one line, the K mark.
export async function ogImage(background: string, headline: string, footer: string) {
  const font = await readFile(
    join(process.cwd(), "src/assets/AnekLatin-CondensedExtraBold.ttf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background,
          color: "#fff",
          fontFamily: "Anek",
        }}
      >
        <div style={{ display: "flex", whiteSpace: "pre-wrap", fontSize: 136, lineHeight: 0.95, letterSpacing: -2 }}>
          {headline}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 48 }}>
          <svg width="80" height="80" viewBox="0 0 32 32">
            <rect width="32" height="32" fill="#fff" />
            <path
              d="M9.5 -2V34M9.5 20.5L29 -2M16.5 13L30 34"
              fill="none"
              stroke={background}
              strokeWidth="5"
            />
          </svg>
          {footer}
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Anek", data: font, weight: 800 }] }
  );
}
