import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";

export const alt = `${site.name} · ${site.degreeShort} at ${site.school}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social card shown when the site is shared (LinkedIn, iMessage, Slack...). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#f7f6f2",
          color: "#121513",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 24, letterSpacing: 4, color: "#5b615d" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#0b6b47" }} />
          {`${site.school.toUpperCase()} · CLASS OF ${site.classOf}`}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 128, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{site.name}</div>
          <div style={{ marginTop: 28, fontSize: 46, color: "#2c312e" }}>{hero.all.tagline}</div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid #dcd9cf",
            paddingTop: 28,
            fontSize: 28,
            color: "#5b615d",
          }}
        >
          <span>{site.degreeShort}</span>
          <span style={{ color: "#0b6b47" }}>Open to full-time roles · summer 2027</span>
        </div>
      </div>
    ),
    size,
  );
}
