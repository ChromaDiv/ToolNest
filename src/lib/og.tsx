import { ImageResponse } from "next/og";
import { site } from "@/site.config";

export const ogSize = { width: 1200, height: 630 };

/** One template for every OG image: brand row, big title, subtitle, privacy line. */
export function ogImage(title: string, subtitle: string, eyebrow?: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#121417", padding: 72, borderBottom: "16px solid #9D8CFF", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="56" height="56" viewBox="0 0 26 26">
            <rect x="1" y="1" width="24" height="24" rx="7" fill="#22262C" />
            <path d="M8.5 5.5h6l3.5 3.5v10.5a1.5 1.5 0 0 1-1.5 1.5h-8a1.5 1.5 0 0 1-1.5-1.5V7a1.5 1.5 0 0 1 1.5-1.5Z" fill="#9D8CFF" />
            <path d="M9.5 12h6M9.5 14.5h6M9.5 17h4" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <span style={{ fontSize: 36, fontWeight: 700, color: "#ECEEF0" }}>{site.name}<span style={{ marginLeft: 12, fontSize: 26, fontWeight: 400, color: "#A4ABB4" }}>by {site.maker}</span></span>
          {eyebrow && <span style={{ marginLeft: 16, fontSize: 26, color: "#A4ABB4" }}>{eyebrow}</span>}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: title.length > 34 ? 68 : 84, fontWeight: 700, color: "#ECEEF0", lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
          <div style={{ fontSize: 34, color: "#C3C8CF", lineHeight: 1.3 }}>{subtitle}</div>
        </div>
        <div style={{ fontSize: 28, color: "#B9AEFF", fontWeight: 600 }}>Free · No sign-up · Files stay on your device</div>
      </div>
    ),
    ogSize,
  );
}
