import { Page, Locator, expect } from "@playwright/test";
/**
 * This is the page object for the Registration Page.
 * @export
 * @class RegistrationPage
 * @typedef {RegistrationPage}
 */
export class RegistrationPage {
  constructor(private page: Page) {}

  get linkSignUp(): Locator {
    return this.page.getByRole("link", { name: "Sign up" });
  }
  get userNameField(): Locator {
    return this.page.getByRole("textbox", { name: "Username" });
  }
  get emailField(): Locator {
    return this.page.getByRole("textbox", { name: "Email" });
  }
  get passwordField(): Locator {
    return this.page.getByRole("textbox", { name: "Password" });
  }
  get buttonSignUp(): Locator {
    return this.page.getByRole("button", { name: "Sign up" });
  }
  get buttonSettings(): Locator {
    return this.page.getByRole("link", { name: "Settings" });
  }
  get buttonLogout(): Locator {
    return this.page.getByRole("button", { name: "Or click here to logout." });
  }

  async register(username: string, email: string, password: string) {
    await this.linkSignUp.click();
    await this.userNameField.fill(username);
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
  }
  async logout() {
    await this.buttonSettings.click();
    await this.buttonLogout.click();
    await expect(
      this.page.getByRole("link", { name: "Sign in" })
    ).toBeVisible();
  }
}
