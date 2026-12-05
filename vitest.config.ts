import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/*.test.ts"],
    // Vitest empties CSS imports by default; src/seo/colors.ts reads the tokens as text.
    css: { include: [/tokens\.css/] },
  },
});
