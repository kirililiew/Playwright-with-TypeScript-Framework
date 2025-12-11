import { Page, Locator, expect } from "@playwright/test";
/**
 * This is the page object for the Login Page.
 * @export
 * @class LoginPage
 * @typedef {LoginPage}
 */
export class LoginPage {
  constructor(private page: Page) {}

  get linkSignIn(): Locator {
    return this.page.getByRole("link", { name: "Sign in" });
  }
  get emailField(): Locator {
    return this.page.getByRole("textbox", { name: "Email" });
  }
  get passwordField(): Locator {
    return this.page.getByRole("textbox", { name: "Password" });
  }
  get buttonSignIn(): Locator {
    return this.page.getByRole("button", { name: "Sign in" });
  }
  get linkSettings(): Locator {
    return this.page.getByRole("link", { name: "Settings" });
  }
  get buttonLogOut(): Locator {
    return this.page.getByRole("button", { name: "Or click here to logout." });
  }

  async login(email: string, password: string) {
    await this.linkSignIn.click();
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
    await this.buttonSignIn.click();
  }
  async logout() {
    await this.linkSettings.click();
    await this.buttonLogOut.click();
  }
}
