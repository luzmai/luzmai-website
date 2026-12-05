import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://luzmai.com",
  output: "static",
  trailingSlash: "never",
  build: {
    format: "file",
  },
  // Lossless whitespace removal. Astro 7's default ('jsx') drops the space between two inline
  // elements on separate lines, which glues words together in copy that mixes tags.
  compressHTML: true,
  // Inter Tight is downloaded at build time and served from /_astro/fonts: no font CDN at run time.
  // The generated fallback is the local sans-serif with Inter Tight's metrics, so the swap does
  // not move text.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Inter Tight",
      cssVariable: "--font-inter-tight",
      weights: [300, 400, 500],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["sans-serif"],
      display: "swap",
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
