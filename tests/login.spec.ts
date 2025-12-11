import { test, expect } from "../fixtures/pom/test-options";
import { UserGenerator } from "../utils/userGenerator";

test.describe("Login tests", () => {
  const url = process.env.URL!;

  test.beforeEach(async ({ page }) => {
    await page.goto(`${url}/login`);
  });
  test("Successful login", { tag: "@sanity" }, async ({ loginPage, page }) => {
    const email = process.env.EMAIL!;
    const password = process.env.PASSWORD!;
    const username = process.env.USER_NAME!;

    await test.step("Login with correct data", async () => {
      await loginPage.login(email, password);
      await expect(page.getByRole("link", { name: username })).toBeVisible();
    });
    await test.step("Logout", async () => {
      await loginPage.logout();
      await expect(page.getByRole("link", { name: "Sign up" })).toBeVisible();
    });
  });

  test(
    "User can not login with leading/trailing spaces in email and password",
    { tag: "@regression" },
    async ({ loginPage, page }) => {
      const generateRandomUser = UserGenerator.generateRandomUser();

      const emailWithSpaces = `  ${generateRandomUser.email}  `;
      const passwordWithSpaces = `  ${generateRandomUser.password}  `;

      await loginPage.login(emailWithSpaces, passwordWithSpaces);
      await expect(
        page.getByText("email or password is invalid")
      ).toBeVisible();
    }
  );
  test(
    "Trying to log in with invalid password",
    { tag: "@sanity" },
    async ({ loginPage, page }) => {
      const email = process.env.EMAIL!;
      await loginPage.login(email, "12345678");
      await expect(
        page.getByText("email or password is invalid")
      ).toBeVisible();
    }
  );
  test(
    "Sign Ip button should be disabled when form is empty",
    { tag: "@" },
    async ({ loginPage }) => {
      await expect(loginPage.buttonSignIn).toBeDisabled();
    }
  );
});
