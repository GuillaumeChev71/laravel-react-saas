import { test, expect } from "@playwright/test";

const SCREENS = [
    { name: "welcome", path: "/", auth: false },
    { name: "login", path: "/login", auth: false },
    { name: "register", path: "/register", auth: false },
    { name: "dashboard", path: "/dashboard", auth: true },
    { name: "feature1", path: "/feature1", auth: true },
    { name: "credits", path: "/buy-credits", auth: true },
    { name: "profile", path: "/profile", auth: true },
];

for (const s of SCREENS) {
    test(`${s.name} (${s.auth ? "auth" : "public"})`, async ({ page }) => {
        if (s.auth) {
            await page.goto("/login");
            await page
                .getByLabel("Email")
                .fill(process.env.TEST_EMAIL ?? "toto@toto.com");
            await page
                .getByLabel("Password")
                .fill(process.env.TEST_PASSWORD ?? "totototo");
            await page
                .getByRole("button", { name: /log in/i })
                .click();
            await page.waitForURL("**/dashboard");
        }
        await page.goto(s.path);
        await page.waitForLoadState("networkidle");
        await expect(page).toHaveScreenshot(`${s.name}.png`, {
            maxDiffPixelRatio: 0.01,
        });
    });
}
