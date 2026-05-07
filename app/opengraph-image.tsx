import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/data/site";

export const runtime = "edge";
export const alt = "An Zengping · Senior Product Architect · Quant Decision";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background:
            "radial-gradient(60% 60% at 50% 0%, rgba(99,102,241,0.45), transparent 70%), linear-gradient(135deg, #0a0a0f 0%, #0e0b1f 50%, #0a0a0f 100%)",
          color: "#f8fafc",
          fontFamily: "ui-sans-serif, system-ui"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "linear-gradient(135deg,#3b82f6,#8b5cf6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 800
            }}
          >
            AZP
          </div>
          <div style={{ fontSize: 24, color: "#94a3b8" }}>An Zengping · 安增平</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              fontSize: 88,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1,
              backgroundImage: "linear-gradient(90deg,#3b82f6,#8b5cf6)",
              backgroundClip: "text",
              color: "transparent"
            }}
          >
            Senior Product Architect
          </div>
          <div style={{ fontSize: 40, color: "#cbd5e1", fontWeight: 500 }}>
            Quant Decision · LLM Agents · Factor Engineering
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", color: "#64748b", fontSize: 22 }}>
          <span>Decision through quantification.</span>
          <span>{siteConfig.domain}</span>
        </div>
      </div>
    ),
    size
  );
}
