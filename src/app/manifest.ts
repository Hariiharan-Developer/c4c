import type { MetadataRoute } from "next";
import { assetImages, siteConfig, themeTokens } from "@/assets";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.displayName,
    short_name: siteConfig.appName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: themeTokens.background,
    theme_color: themeTokens.primary,
    icons: [
      {
        src: assetImages.favicon,
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
