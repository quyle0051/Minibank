// Author: Nguyen Huy Hoang - 24810110
class ReviewPage {
  constructor(page) {
    this.page = page;
    this.submitButton = page.getByRole("button", { name: "Submit" });
    this.cancelButton = page.getByRole("button", { name: "Cancel" });
  }

  async submit() {
    await this.submitButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}

module.exports = { ReviewPage };
