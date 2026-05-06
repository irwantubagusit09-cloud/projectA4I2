import { expect, test } from "@playwright/test";

test.describe("shop search and filter", () => {
  test("syncs query params with search, sort, and category controls", async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem("language", "EN");
      window.localStorage.removeItem("gdp_shop_products");
    });

    await page.goto("/shop");

    const searchInput = page.getByRole("textbox", {
      name: "Search pearls by name, ID, keyword...",
    });

    await searchInput.fill("necklace");
    await expect(page).toHaveURL(/\/shop\?q=necklace$/);
    await expect(page.getByText("1 results")).toBeVisible();

    await page.goto("/shop?q=pearl&sort=price_desc&cat=default");

    await expect(page.getByRole("combobox", { name: "Sort" })).toContainText("Price (High to Low)");
    await expect(page.getByRole("combobox", { name: "Category" })).toContainText("Default");

    await page.getByRole("button", { name: "All Categories" }).click();
    await expect(page).toHaveURL(/\/shop\?q=pearl&sort=price_desc$/);

    await page.getByRole("button", { name: "Default" }).first().click();
    await expect(page).toHaveURL(/\/shop\?q=pearl&sort=price_desc&cat=default$/);

    await page.getByRole("button", { name: "Clear" }).click();

    await expect(page).toHaveURL(/\/shop$/);
    await expect(page.getByText("4 results")).toBeVisible();
  });
});
