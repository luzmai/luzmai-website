import { defineConfig } from "vitest/config";

// The tests of the built site, in tests/built: `pnpm check:built` runs them after `pnpm build`.
export default defineConfig({
  test: {
    include: ["tests/built/*.test.ts"],
  },
});
