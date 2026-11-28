// Author: Lê Đức Quý. TC-TR-01 (REQ-10, REQ-04) dung Page Object.
const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { TransferPage } = require("../pages/TransferPage");
const { ReviewPage } = require("../pages/ReviewPage");
const { OtpPage } = require("../pages/OtpPage");
const { ReceiptPage } = require("../pages/ReceiptPage");

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login("customer01", "MiniBank01");
  await expect(page.getByRole("heading", { name: "Accounts" })).toBeVisible();
});

test("TC-TR-01: C01 transfers 2,000,000 to 0123456789 -> Transfer successful, 8,000,000 VND", async ({ page }) => {
  const transfer = new TransferPage(page);
  const review = new ReviewPage(page);
  const otp = new OtpPage(page);
  const receipt = new ReceiptPage(page);

  await transfer.open();
  await transfer.fill("0123456789", 2000000);
  await transfer.continue();
  await review.submit();
  await otp.confirm("123456");

  await expect(receipt.title).toBeVisible();                    // REQ-10
  await expect(receipt.newBalance).toHaveText("8,000,000 VND"); // REQ-04
});
