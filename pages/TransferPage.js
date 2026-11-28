// Page Object cho man hinh Transfer (SRS 2.5). Author: Lê Đức Quý
class TransferPage {
  constructor(page) {
    this.page = page;
    this.menu = page.getByRole("link", { name: "Transfer", exact: true });
    this.receiverBank = page.getByLabel("Receiver bank");
    this.receiverAccount = page.getByLabel("Receiver account");
    this.amount = page.getByLabel("Amount (VND)");
    this.continueButton = page.getByRole("button", { name: "Continue" });
    this.amountError = page.locator("#err-amt");
  }

  async open() {
    await this.menu.click();
  }

  async fill(account, amount, bank = "MiniBank") {
    await this.receiverBank.selectOption(bank);
    await this.receiverAccount.fill(account);
    await this.amount.fill(String(amount));
  }

  async continue() {
    await this.continueButton.click();
  }
}

module.exports = { TransferPage };
