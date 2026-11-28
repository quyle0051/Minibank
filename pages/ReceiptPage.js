// Page Object cho man hinh Receipt (SRS 2.5). Author: Nguyen Phuoc Loi - 24810117
class ReceiptPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByRole("heading", { name: "Transfer successful" });
    this.newBalance = page.locator("#newbal");
  }
}

module.exports = { ReceiptPage };
