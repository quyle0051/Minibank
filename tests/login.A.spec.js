// Author: Lê Đức Quý, 24810123
// TC-LG-02, REQ-01: sai chu hoa o mat khau -> E001. Du lieu: SRS Phu luc B.
const { test, expect } = require("@playwright/test");

test("TC-LG-02: customer01 / minibank01 (sai chu hoa) -> E001", async ({ page }) => {
  await page.goto("#/login");
  await page.getByLabel("Username").fill("customer01");
  await page.getByLabel("Password").fill("minibank01");
  await page.getByRole("button", { name: "Log in" }).click();
  // REQ-01: mat khau phan biet chu hoa/thuong
  await expect(page.locator("#err-login")).toHaveText("E001: Incorrect username or password.");
});
