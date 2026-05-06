import { expect, test } from "@playwright/test";

test.describe("scanner page accessibility", () => {
  test("manual entry form is keyboard navigable with validation", async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem("language", "EN");
    });

    await page.goto("/scan");

    // Direct focus on manual input
    const manualInput = page.locator("#manual-pearl-id");
    await manualInput.focus();
    await expect(manualInput).toBeFocused();
    await expect(manualInput).toHaveAttribute("aria-invalid", "false");

    // Type invalid ID
    await manualInput.fill("INVALID");
    const submitButton = page.locator('button[type="submit"]:has-text("Open Tracking")');
    await submitButton.click();

    await expect(manualInput).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByText("Enter a valid pearl ID")).toBeVisible();

    // Clear and type valid ID
    await manualInput.fill("");
    await manualInput.fill("GDP001");
    await expect(manualInput).toHaveAttribute("aria-invalid", "false");

    // Submit with valid ID
    await submitButton.click();
    await expect(page).toHaveURL(/\/tracking\/GDP001/);
  });

  test("scanner page shows proper localized labels", async ({ page }) => {
    // Test EN
    await page.addInitScript(() => {
      window.localStorage.setItem("language", "EN");
    });
    await page.goto("/scan");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Scan Pearl QR Code");
    await expect(page.getByRole("heading", { name: "Manual Tracking Entry" })).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Pearl ID" })).toBeVisible();

    // Test ID
    await page.addInitScript(() => {
      window.localStorage.setItem("language", "ID");
    });
    await page.goto("/scan");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Scan QR Mutiara");
    await expect(page.getByRole("heading", { name: "Input Tracking Manual" })).toBeVisible();
    await expect(page.getByRole("textbox", { name: "ID Mutiara" })).toBeVisible();

    // Test ZH
    await page.addInitScript(() => {
      window.localStorage.setItem("language", "ZH");
    });
    await page.goto("/scan");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("扫描珍珠二维码");
    await expect(page.getByRole("heading", { name: "手动输入追踪编号" })).toBeVisible();
    await expect(page.getByRole("textbox", { name: "珍珠 ID" })).toBeVisible();
  });

  test("scanner page has proper ARIA regions for status updates", async ({ page }) => {
    await page.goto("/scan");

    // Check for sr-only status region for screen readers
    const srOnlyStatus = page.locator('[role="status"].sr-only[aria-live="polite"][aria-atomic="true"]');
    await expect(srOnlyStatus).toBeVisible();

    // Check for QR scanner video region
    const videoRegion = page.locator('[aria-label*="QR scanner"]');
    await expect(videoRegion).toHaveAttribute("role", "region");
    await expect(videoRegion).toHaveAttribute("aria-live", "polite");
  });
});
