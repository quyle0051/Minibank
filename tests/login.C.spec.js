// Author: Nguyen Phuoc Loi - 24810117
// TC-LG-04, REQ-01: username khong phan biet chu hoa, chu thuong -> vao Accounts.
const { test, expect } = require("@playwright/test");

test("TC-LG-04: CUSTOMER01 / MiniBank01 -> Accounts (username khong phan biet hoa/thuong)", async ({ page }) => {
  await page.goto("#/login");
  await page.getByLabel("Username").fill("CUSTOMER01");
  await page.getByLabel("Password").fill("MiniBank01");
  await page.getByRole("button", { name: "Log in" }).click();
  // REQ-01
  await expect(page.getByRole("heading", { name: "Accounts" })).toBeVisible();
});
