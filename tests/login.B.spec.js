// Author: Nguyen Huy Hoang - 24810110
// TC-LG-03, REQ-01 + REQ-02: tai khoan C05 dang bi khoa -> E002.
const { test, expect } = require("@playwright/test");

test("TC-LG-03: customer05 / MiniBank05 (C05 bi khoa) -> E002", async ({ page }) => {
  await page.goto("#/login");
  await page.getByLabel("Username").fill("customer05");
  await page.getByLabel("Password").fill("MiniBank05");
  await page.getByRole("button", { name: "Log in" }).click();
  // REQ-02: tai khoan bi khoa thi khong dang nhap duoc, du dung mat khau
  await expect(page.locator("#err-login")).toHaveText(
    "E002: Your account is locked. Please contact MiniBank to unlock it."
  );
});
