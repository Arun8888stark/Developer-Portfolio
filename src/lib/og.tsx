import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export function renderOg() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0e0f11",
          color: "#edeae4",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#7cffb2" }}>
          run_001 · portfolio
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 80, fontWeight: 700, lineHeight: 1.05 }}>
            {site.name}
          </div>
          <div style={{ display: "flex", fontSize: 38, color: "#a3a09a", marginTop: 24 }}>
            {site.tagline}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#a3a09a" }}>
          {site.url.replace(/^https?:\/\//, "")}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}