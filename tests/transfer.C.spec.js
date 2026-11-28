// Author: Nguyen Phuoc Loi - 24810117
// C. TC-TR-03 (REQ-10, Phu luc A): OTP sai -> E107, con 2 lan.
const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { TransferPage } = require("../pages/TransferPage");
const { ReviewPage } = require("../pages/ReviewPage");
const { OtpPage } = require("../pages/OtpPage");

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login("customer01", "MiniBank01");
  await expect(page.getByRole("heading", { name: "Accounts" })).toBeVisible();
});

test("TC-TR-03: C01 enters wrong OTP 000000 -> E107, 2 attempts left", async ({ page }) => {
  const transfer = new TransferPage(page);
  const review = new ReviewPage(page);
  const otp = new OtpPage(page);

  await transfer.open();
  await transfer.fill("0123456789", 2000000);
  await transfer.continue();
  await review.submit();
  await otp.confirm("000000");

  await expect(otp.error).toHaveText("E107: Incorrect OTP. You have 2 attempt(s) left."); // REQ-10
});
