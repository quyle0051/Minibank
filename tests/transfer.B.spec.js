// Author: Nguyen Huy Hoang - 24810110
const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { TransferPage } = require("../pages/TransferPage");
const { ReviewPage } = require("../pages/ReviewPage");

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login("customer01", "MiniBank01");
  await expect(page.getByRole("heading", { name: "Accounts" })).toBeVisible();
});

test("TC-TR-02: C01 cancels at Review -> cancelled message, back to Accounts", async ({ page }) => {
  const transfer = new TransferPage(page);
  const review = new ReviewPage(page);

  await transfer.open();
  await transfer.fill("0123456789", 2000000);
  await transfer.continue();
  await review.cancel();

  await expect(page.getByText("The transfer has been cancelled.")).toBeVisible(); // REQ-11
  await expect(page.getByRole("heading", { name: "Accounts" })).toBeVisible();    // REQ-11
});
