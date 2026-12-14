import { ImageResponse } from "next/og";
import { siteConfig, themeTokens } from "@/assets";

export const alt = `${siteConfig.displayName} — ${siteConfig.tagline}`;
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
          justifyContent: "center",
          padding: "72px",
          background: `linear-gradient(135deg, ${themeTokens.navy} 0%, ${themeTokens.navySoft} 55%, ${themeTokens.primary} 100%)`,
          color: "#FFFFFF",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "28px",
          }}
        >
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "14px",
              background: themeTokens.primary,
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            {siteConfig.appName}
          </div>
          <span style={{ fontSize: 28, opacity: 0.9, fontWeight: 600 }}>
            {siteConfig.fullName}
          </span>
        </div>

        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.1,
            maxWidth: "900px",
          }}
        >
          Car Wash At Your Doorstep.
        </div>

        <div
          style={{
            display: "flex",
            marginTop: "24px",
            fontSize: 28,
            opacity: 0.85,
            maxWidth: "820px",
          }}
        >
          {`${siteConfig.tagline} · Book via WhatsApp or Call`}
        </div>
      </div>
    ),
    { ...size }
  );
}
