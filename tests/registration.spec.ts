import { test, expect } from "../fixtures/pom/test-options";
import { UserGenerator } from "../utils/userGenerator";
import invalidCredentials from "../test-data/invalidCredentials.json";

test.describe("Registration tests", () => {
  const url = process.env.URL!;

  test.beforeEach(async ({ page }) => {
    await page.goto(`${url}/register`);
  });
  test("Sign Up button should be disabled when form is empty", async ({
    registrationPage,
  }) => {
    await expect(registrationPage.buttonSignUp).toBeDisabled();
  });

  test(
    "User should be able to register with valid data",
    { tag: "@sanity" },
    async ({ page, registrationPage }) => {
      await test.step("Fill the data & click register button", async () => {
        const { username, email, password } =
          UserGenerator.generateRandomUser();
        await registrationPage.register(username, email, password);
        await registrationPage.buttonSignUp.click();
        await test.step("Verify the new registed user is successfully logged in", async () => {
          await expect(
            page.getByRole("link", { name: username })
          ).toBeVisible();
        });
        await test.step("Log out", async () => {
          await registrationPage.logout();
        });
      });
    }
  );

  test(
    "User should not be able to register with invalid email",
    { tag: "@regression" },
    async ({ registrationPage, page }) => {
      const possibleErrorMessages = [
        "email is invalid",
        "email can't be blank",
        "password is too short (minimum is 8 characters)",
        "username has already been taken",
      ];
      for (const email of invalidCredentials.invalidEmailsAsString) {
        await registrationPage.register("petko33", email, "55889966");

        const errorMessages = await page
          .locator(".error-messages li")
          .allTextContents();

        for (const msg of errorMessages) {
          expect(possibleErrorMessages).toContain(msg);
        }
      }
    }
  );
  test(
    "User should not be able to register with invalid password",
    { tag: "@regression" },
    async ({ registrationPage, page }) => {
      const possibleErrorMessages = [
        "password is too short (minimum is 8 characters)",
        "password can't be blank",
      ];
      for (const password of invalidCredentials.invalidPassword) {
        await registrationPage.register("petko", "mynewemail@abv.bg", password);

        const errorMessages = await page
          .locator(".error-messages li")
          .allTextContents();

        for (const msg of errorMessages) {
          expect(possibleErrorMessages).toContain(msg);
        }
      }
    }
  );
});
