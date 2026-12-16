import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b6b47",
          color: "#f7f6f2",
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: -2,
        }}
      >
        {site.initials}
      </div>
    ),
    size,
  );
}
