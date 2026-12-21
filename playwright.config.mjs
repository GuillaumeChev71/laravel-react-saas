import { defineConfig } from "@playwright/test";

export default defineConfig({
    testDir: "./tests/visual",
    snapshotDir: "./tests/visual/baselines",
    use: {
        baseURL: process.env.BASE_URL ?? "http://localhost:8000",
        viewport: { width: 1440, height: 900 },
        colorScheme: "dark",
    },
    reporter: [["list"]],
});
