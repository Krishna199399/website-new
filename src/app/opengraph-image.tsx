import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.brandName} — Fullstack Web, SEO & AI Automation`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f7f4ee",
          color: "#1f1b16",
          padding: "64px 72px",
          borderTop: "12px solid #b93815",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#5e554a",
          }}
        >
          <span>{siteConfig.brandName}</span>
          <span>{siteConfig.serviceAreaLabel}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 500,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              maxWidth: "960px",
            }}
          >
            Web apps engineered to rank and automate lead follow-up
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#5e554a",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            Fullstack development, local & e-commerce SEO, and WhatsApp/email automation.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "32px",
            fontSize: 20,
            color: "#7b7266",
            borderTop: "1px solid rgba(31,27,22,0.14)",
            paddingTop: "24px",
          }}
        >
          <span>01 Fullstack Web</span>
          <span>02 Local & E-Com SEO</span>
          <span>03 AI Automation</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
