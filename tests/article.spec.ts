import { before } from "node:test";
import { test, expect } from "../fixtures/pom/test-options";
import articleData from "../test-data/articleData.json";

test.describe("Article Page tests", () => {
  const url = process.env.URL!;
  test.beforeEach(async ({ page }) => {
    await page.goto(`${url}/editor`);
  });
  test(
    "Creation of new Article",
    { tag: "@regression" },
    async ({ articlePage, loginPage, page }) => {
      const email = process.env.EMAIL!;
      const password = process.env.PASSWORD!;
      const username = process.env.USER_NAME!;

      await loginPage.login(email, password);
      await articlePage.createArticle();
      await expect(
        page.getByRole("link", { name: username }).nth(1)
      ).toBeVisible();

      await expect(
        page.getByRole("heading", { level: 1 }).filter({
          hasText: articleData.create.article.title,
        })
      ).toBeVisible();
    }
  );
  test(
    "Edit Article",
    { tag: "@regression" },
    async ({ articlePage, loginPage, page }) => {
      const email = process.env.EMAIL!;
      const password = process.env.PASSWORD!;

      await test.step("Login", async () => {
        await loginPage.login(email, password);
      });

      await test.step("Navigate to existing article by title", async () => {
        await page
          .getByRole("link", { name: articleData.create.article.title })
          .click();
      });
      await test.step("Perform edit", async () => {
        await articlePage.editArticle();
      });
      await test.step("Validate updated title is visible", async () => {
        await expect(
          page.getByRole("heading", { level: 1 }).filter({
            hasText: articleData.update.article.description,
          })
        ).toBeVisible();
      });
    }
  );
});
