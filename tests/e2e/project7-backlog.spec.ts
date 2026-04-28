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
  assets: [
    {
      id: "GDP-ASSET-DOD",
      name: "DoD Pearl Reserve",
      category: "Digital Twin",
      value: 32000,
    },
  ],
  swapHistory: [],
  date: "2026-04-27",
};

test.beforeEach(async ({ page }) => {
  await page.addInitScript((user) => {
    window.localStorage.setItem("user_auth", "true");
    window.localStorage.setItem("username", user.username);
    window.localStorage.setItem("gdp_accounts", JSON.stringify([user]));
  }, approvedUser);
});

test("home page shows logged-in portfolio integration", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("Your Level")).toBeVisible();
  await expect(page.getByText("PREMIUM")).toBeVisible();
  await expect(page.getByText("Available Balance")).toBeVisible();
  await expect(page.getByText("$12,000")).toBeVisible();
  await expect(page.getByText("SWAP Status")).toBeVisible();
  await expect(page.getByText("Ready")).toBeVisible();
  await expect(page.getByRole("link", { name: "Open Profile" })).toHaveAttribute("href", "/profile");
});

test("profile shows level, recap, assets, and executes swap", async ({ page }) => {
  await page.goto("/profile");

  await expect(page.getByRole("heading", { name: "Partner Profile" })).toBeVisible();
  await expect(page.getByText("DoD Test User")).toBeVisible();
  await expect(page.getByText("User Level")).toBeVisible();
  await expect(page.getByRole("heading", { name: "PREMIUM" })).toBeVisible();
  await expect(page.getByText("$32,000").first()).toBeVisible();
  await expect(page.getByText("$12,000").first()).toBeVisible();
  await expect(page.getByText("DoD Pearl Reserve")).toBeVisible();
  await expect(page.getByText("$50,000").first()).toBeVisible();

  await page.getByRole("button", { name: /SWAP/i }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("heading", { name: "SWAP" })).toBeVisible();

  await page.getByLabel("Amount").fill("2000");
  await page.getByRole("button", { name: "Execute SWAP" }).click();

  await expect(page.getByText("Swap completed for $2,000.")).toBeVisible();
  await expect(page.getByText("$10,000").first()).toBeVisible();
});
