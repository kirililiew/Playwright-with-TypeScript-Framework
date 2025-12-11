import { test as base } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";
import { RegistrationPage } from "../../pages/RegistrationPage";
import { ArticlePage } from "../../pages/ArticlePage";
import { UserGenerator } from "../../utils/userGenerator";

export type FrameworkFixtures = {
  loginPage: LoginPage;
  registrationPage: RegistrationPage;
  articlePage: ArticlePage;
  randomUser: { username: string; email: string; password: string };
};

export const test = base.extend<FrameworkFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  registrationPage: async ({ page }, use) => {
    await use(new RegistrationPage(page));
  },
  articlePage: async ({ page }, use) => {
    await use(new ArticlePage(page));
  },
  randomUser: async ({}, use) => {
    const newUser = UserGenerator.generateRandomUser();
    await use(newUser);
  },
});

export { expect } from "@playwright/test";
