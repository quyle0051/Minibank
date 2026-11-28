// Author: Lê Đức Quý. Bai 4: test theo du lieu cho o Amount (REQ-07). C01 co so du 10,000,000; gioi han ngay 50,000,000.
const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { TransferPage } = require("../pages/TransferPage");

const rows = [
  { amount: "abc", cls: "khong phai so", error: "E101: Please enter a valid amount." },
  { amount: "0", cls: "bien duoi (0)", error: "E101: Please enter a valid amount." },
  { amount: "12.5", cls: "so thap phan", error: "E101: Please enter a valid amount." },
  { amount: "50000001", cls: "bien tren + 1 (> 50,000,000)", error: "E102: Amount exceeds the daily limit." },
  { amount: "99999999999", cls: "rat lon (> 8 chu so)", error: "E102: Amount exceeds the daily limit." },
  { amount: "10000001", cls: "so du + 1 (> 10,000,000)", error: "E103: Insufficient balance." },
];

for (const row of rows) {
  test(`Amount "${row.amount}" (${row.cls}) -> ${row.error.slice(0, 4)}`, async ({ page }) => {
    const login = new LoginPage(page);
    const transfer = new TransferPage(page);
    await login.open();
    await login.login("customer01", "MiniBank01");
    await transfer.open();
    await transfer.fill("0123456789", row.amount);
    await transfer.continue();
    await expect(transfer.amountError).toHaveText(row.error);
  });
}
