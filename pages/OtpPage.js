// Page Object cho man hinh Enter OTP (SRS 2.5). Author: Nguyen Phuoc Loi - 24810117
class OtpPage {
  constructor(page) {
    this.page = page;
    this.otp = page.getByLabel("OTP");
    this.confirmButton = page.getByRole("button", { name: "Confirm" });
    this.error = page.locator("#err-otp");
  }

  async confirm(code) {
    await this.otp.fill(code);
    await this.confirmButton.click();
  }
}

module.exports = { OtpPage };
