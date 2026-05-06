import { expect, test } from "@playwright/test";

const approvedUser = {
  id: "GDP-TEST-001",
  username: "dod_user",
  name: "DoD Test User",
  email: "dod@example.com",
  phone: "+620000000",
  password: "Password1",
  idPhoto: "attached",
  referralCode: "",
  status: "approved",
  level: "PREMIUM",
  balance: 12000,
  totalInvestment: 32000,
  assets: [],
  swapHistory: [],
  date: "2026-04-27",
};

test.describe("simulation checkout flow", () => {
  test("unauthenticated checkout redirects to login on submit", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.removeItem("user_auth");
      localStorage.removeItem("username");
      localStorage.removeItem("gdp_accounts");
    });

    await page.goto("/shop/checkout?product=GDP001");
    await page.fill("#checkout-full-name", "QA User");
    await page.fill("#checkout-email", "qa@example.com");
    await page.locator('form[aria-labelledby="checkout-title"] button[type="submit"]').first().click();

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Exclusive Access|Akses Eksklusif|专属访问/);
  });

  test("authenticated user can complete simulation purchase and open profile", async ({ page }) => {
    await page.addInitScript((user) => {
      window.localStorage.setItem("user_auth", "true");
      window.localStorage.setItem("username", user.username);
      window.localStorage.setItem("gdp_accounts", JSON.stringify([user]));
    }, approvedUser);

    await page.goto("/shop/checkout?product=GDP001");

    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Secure Checkout|Checkout Aman|安全结账/);

    await page.fill("#checkout-full-name", "QA User");
    await page.fill("#checkout-email", "qa@example.com");

    await page.locator('form[aria-labelledby="checkout-title"] button[type="submit"]').first().click();

    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Asset Acquired|Aset Berhasil Diakuisisi|资产已获取/);
    await expect(page.getByRole("link", { name: /View Certificate|Lihat Sertifikat|查看证书/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /Verify Certificate|Verifikasi Sertifikat|验证证书/ })).toBeVisible();

    await page.goto("/profile");

    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Partner Profile|Profil Mitra|合作伙伴档案/);
    await expect(page.getByText(/Certificates|Sertifikat|证书/)).toBeVisible();
  });
});
