import { expect, test } from "@playwright/test";

test.describe("scan tracking flow", () => {
  test("manual valid pearl id navigates to tracking", async ({ page }) => {
    await page.goto("/scan");

    const input = page.locator("#manual-pearl-id");
    await expect(input).toBeVisible();
    await input.fill("GDP001");

    await Promise.all([
      page.waitForURL(/\/tracking\/GDP001$/, { timeout: 20_000 }),
      input.press("Enter"),
    ]);

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    await page.goto("/pearl-details/GDP001");
    await expect(page).toHaveURL(/\/pearl-details\/GDP001$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("manual invalid value stays on scan and marks input invalid", async ({ page }) => {
    await page.goto("/scan");

    const input = page.locator("#manual-pearl-id");
    await input.fill("INVALID");
    await page.locator('form[aria-labelledby="manual-tracking-title"] button[type="submit"]').click();

    await expect(page).toHaveURL(/\/scan$/);
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toBeFocused();
  });
});
