// Bai 2 (ca nhom): TC-TR-01 theo quy trinh 5 buoc, chua dung Page Object.
// C01 chuyen noi bo 2,000,000 den 0123456789, OTP 123456.
const { test, expect } = require("@playwright/test");

test("TC-TR-01: C01 transfers 2,000,000 to 0123456789 -> Receipt, balance 8,000,000", async ({ page }) => {
  await page.goto("#/login");
  await page.getByLabel("Username").fill("customer01");
  await page.getByLabel("Password").fill("MiniBank01");
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByRole("heading", { name: "Accounts" })).toBeVisible(); // expect 1 (REQ-01)

  await page.getByRole("link", { name: "Transfer", exact: true }).click();
  await page.getByLabel("Receiver bank").selectOption("MiniBank");
  await page.getByLabel("Receiver account").fill("0123456789");
  await page.getByLabel("Amount (VND)").fill("2000000");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Submit" }).click();
  await page.getByLabel("OTP").fill("123456");
  await page.getByRole("button", { name: "Confirm" }).click();

  await expect(page.getByRole("heading", { name: "Transfer successful" })).toBeVisible(); // expect 2 (REQ-10)
  await expect(page.locator("#newbal")).toHaveText("8,000,000 VND");                      // expect 3 (REQ-04)
});
