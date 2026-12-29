import { ImageResponse } from "next/og";
import { site } from "@/data/resumedata";

export const alt = `${site.name}, ${site.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Image rendering cannot read CSS variables; colours mirror globals.css.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 80,
          background: "linear-gradient(135deg, #07111f 55%, #2b2413 100%)",
          color: "#eff6ff",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#fbbf24" }}>{site.jobTitle}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, letterSpacing: -3 }}>{site.name}</div>
          <div style={{ marginTop: 20, fontSize: 40, color: "#9fb0c8" }}>
            Agentic workflows, RAG systems, full-stack platforms
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#7dd3fc" }}>{new URL(site.url).host}</div>
      </div>
    ),
    size,
  );
}
